// Lead capture endpoint.
//
// The gate POSTs here with the visitor's number BEFORE opening WhatsApp, so the
// enquiry survives whether or not they go on to send the message. That is the
// whole point: a wa.me tap used to leave nothing behind.
//
// It fans out, server-side, to two places:
//
//   1. The Google Sheet the office already watches (LEAD_WEBHOOK_URL), via an
//      Apps Script web app. Setup is in LEAD_CAPTURE_SETUP.md.
//   2. The CRM at backoffice.trivenicabs.in, where the enquiry becomes a lead
//      with an owner, a stage and the page it came from.
//
// Both are called from the server and never from the browser. The Sheet's
// webhook URL and the CRM's shared key stay on this host: neither is prefixed
// NEXT_PUBLIC_, so neither is compiled into anything a visitor can read. The
// CRM key is sent as a header over HTTPS, and is never logged — a failure logs
// the status code and nothing else.
//
// Neither destination can block the handoff. A visitor who has typed their
// number is owed WhatsApp opening immediately, so both calls are time-limited
// and every failure still answers ok to the browser.

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req) {
  let data = {};
  try {
    data = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'bad_json' }, { status: 400 });
  }

  // type: 'form_lead' (has phone) | 'whatsapp_click' | 'whatsapp_sent' | 'phone_call'
  const type = String(data.type || 'form_lead').slice(0, 30);
  const phone = String(data.phone || '').replace(/\D/g, '');
  // A phone is required only for real form leads; WhatsApp/call events have none.
  if (type === 'form_lead' && phone.length < 10) {
    return Response.json({ ok: false, error: 'invalid_phone' }, { status: 422 });
  }

  const payload = {
    type,
    name: String(data.name || '').slice(0, 120),
    phone,
    email: String(data.email || '').slice(0, 160),
    date: String(data.date || '').slice(0, 40),
    passengers: String(data.passengers || '').slice(0, 40),
    fromCity: String(data.fromCity || '').slice(0, 120),
    toCity: String(data.toCity || '').slice(0, 120),
    pageType: String(data.pageType || '').slice(0, 60),
    source: String(data.source || '').slice(0, 300),
    flexibleDate: !!data.flexibleDate,
    // Distinguishes two visitors who tapped the same page in the same second.
    // The CRM de-duplicates on the payload, and without this the second of them
    // would be silently discarded as a repeat.
    nonce: String(data.nonce || '').slice(0, 40),
    // IST timestamp (Asia/Kolkata), readable in the Sheet — e.g. "13/06/2026, 09:45:30 pm".
    ts: new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
    }),
  };

  const url = process.env.LEAD_WEBHOOK_URL
    || 'https://script.google.com/macros/s/AKfycbwoR0Bq9uBOaPkias4K9ASOjd04OvOyInpfxCgBe9MRT73Z5cE8YaF6tU_b3rlVxM2Rwg/exec';
  if (!url) {
    // No webhook configured yet — don't lose the lead silently: log it so it's
    // at least in the server logs, and tell the client to proceed (UX must not break).
    console.warn('[lead] LEAD_WEBHOOK_URL not set — lead not persisted:', payload.phone, payload.source);
    return Response.json({ ok: false, error: 'no_webhook' }, { status: 200 });
  }

  // Week 60. The CRM at backoffice.trivenicabs.in has been down for several
  // days. With both forwards awaited together, every submit waited the full
  // six-second CRM timeout before the customer saw anything: 191 submissions
  // on 1 Dec, 10 of them abandoned mid-request, and 6,069 CRM timeouts in the
  // error log. The office reads the Google Sheet, so the CRM forward is now
  // opt-in: set CRM_FORWARD=on in the server environment and restart to turn
  // it back on. Nothing else about the payload or the sheet changes.
  const crmOn = process.env.CRM_FORWARD === 'on';
  const [sheet, crm] = await Promise.allSettled([
    forwardToSheet(url, payload),
    crmOn ? forwardToCrm(payload) : Promise.resolve(false),
  ]);
  const sheetOk = sheet.status === 'fulfilled' && sheet.value === true;

  // 76 sheet forwards failed in the same log window, and a lead that misses the
  // sheet used to exist nowhere. Keep it on disk so it can be put back by hand.
  if (!sheetOk) await keepLocally(payload);

  return Response.json({
    ok: sheetOk,
    crm: crm.status === 'fulfilled' ? crm.value : false,
  });
}

/**
 * Last-resort copy of a lead the sheet did not accept. One JSON object per
 * line, one file per day, under LEAD_FALLBACK_DIR (default
 * /home/ubuntu/triveni-leads). Never read by the site; it exists so a sheet
 * outage costs a manual paste rather than the enquiry. Failures here are logged
 * and swallowed - this path must never turn a slow sheet into a 500.
 */
async function keepLocally(payload) {
  try {
    const { mkdir, appendFile } = await import('node:fs/promises');
    const dir = process.env.LEAD_FALLBACK_DIR || '/home/ubuntu/triveni-leads';
    await mkdir(dir, { recursive: true });
    const day = new Date().toISOString().slice(0, 10);
    await appendFile(`${dir}/missed-${day}.jsonl`, JSON.stringify(payload) + '\n', 'utf8');
    console.error('[lead] sheet missed; kept locally:', payload.phone, payload.source);
  } catch (e) {
    console.error('[lead] local fallback failed:', e?.name || 'error');
  }
}

/** Appends the row to the Google Sheet the office watches. */
async function forwardToSheet(url, payload) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(6000),
    });
    return res.ok;
  } catch (e) {
    // Never block the WhatsApp handoff on a webhook hiccup.
    console.error('[lead] sheet forward failed:', e?.name || 'error');
    return false;
  }
}

/**
 * Hands the enquiry to the CRM, which turns it into a lead.
 *
 * Authenticated with a key shared between this host and the CRM, sent as a
 * header over HTTPS. The key is read from the server environment and is
 * deliberately not NEXT_PUBLIC_, so it exists only in this process and never in
 * anything the browser downloads.
 *
 * The CRM only opens a lead for a 'form_lead' carrying a real phone number;
 * anything else it records for attribution and nothing more. That decision is
 * the CRM's, not ours.
 */
async function forwardToCrm(payload) {
  const base = process.env.CRM_INGEST_URL || 'https://backoffice.trivenicabs.in';
  const secret = process.env.CRM_INGEST_SECRET;

  if (!secret) {
    // Said once per cold start rather than per request, and without the value.
    console.warn('[lead] CRM_INGEST_SECRET not set — enquiry not sent to the CRM');
    return false;
  }

  try {
    const res = await fetch(`${base}/api/v1/ingest/website-lead`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-ingest-secret': secret,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) {
      // Status only. The body can echo the payload, which is the visitor's
      // phone number, and that does not belong in a log file.
      console.error('[lead] crm rejected the enquiry:', res.status);
    }
    return res.ok;
  } catch (e) {
    console.error('[lead] crm forward failed:', e?.name || 'error');
    return false;
  }
}
