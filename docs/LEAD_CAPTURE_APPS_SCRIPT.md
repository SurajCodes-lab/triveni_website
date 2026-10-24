# The lead-capture Apps Script

The Sheet side of `src/app/api/lead/route.js`. Kept in the repo because the
script and the route have to agree on a payload, and when they drift the symptom
is silent: the endpoint answers 200, the route reports `ok`, and no row appears.

## What the route sends

`POST` with `Content-Type: application/json`, body:

```json
{
  "type":         "form_lead",
  "name":         "Rahul",
  "phone":        "9876543210",
  "email":        "rahul@example.com",
  "date":         "2026-11-03",
  "passengers":   "4",
  "fromCity":     "Delhi",
  "toCity":       "Manali",
  "pageType":     "travel-by-car",
  "source":       "/travel-by-car/delhi-to-manali",
  "flexibleDate": false,
  "ts":           "19/10/2026, 11:45:30 pm"
}
```

Twelve fields. Two things about them matter more than the rest:

**`type` is one of four values**, and only one of them carries a phone:

| type | phone present? |
|---|---|
| `form_lead` | yes — the route rejects it below 10 digits |
| `whatsapp_click` | **no** |
| `whatsapp_sent` | **no** |
| `phone_call` | **no** |

**The body is JSON, so it arrives in `e.postData.contents`** — not in
`e.parameter`. A script reading `e.parameter.phone` gets `undefined` on every
request.

## Why it stopped

Three candidates, in the order worth checking:

**1. The script was edited but not re-deployed.** Editing the code does not
change what `/exec` serves. The live URL keeps serving the last *version*.
Deploy → Manage deployments → the pencil icon → Version: **New version** →
Deploy. This is the most common cause by a distance, and the endpoint still
answers 200 the whole time, so nothing looks wrong.

**2. The script requires a phone.** The route now posts `whatsapp_click`,
`whatsapp_sent` and `phone_call` with no phone at all. A script that returns
early, throws, or writes a blank row on a missing phone will drop or corrupt
every one of those.

**3. The column order changed.** A script that appends a fixed array has to
match the header row. Adding `type` at the front of the payload does not move
anything by itself, but a script written as
`[d.name, d.phone, ...]` will silently write the wrong value under the wrong
heading once the header row is edited by hand.

The endpoint was checked while writing this and answers `200` with no redirect,
so the deployment exists and is reachable. The fault is inside `doPost`.

## The script

Replace the whole file with this. It is written to be forgiving of a payload that
gains a field later: columns are keyed by name, not position, and an unknown
field is appended rather than dropped.

```javascript
/**
 * Triveni Cabs — website lead capture.
 *
 * Paired with src/app/api/lead/route.js in the website repo. That route POSTs
 * JSON here server-side, so there is no CORS to think about and this URL is
 * never exposed to a browser.
 *
 * AFTER EDITING THIS FILE YOU MUST RE-DEPLOY:
 *   Deploy > Manage deployments > pencil > Version: New version > Deploy
 * The /exec URL keeps serving the previous version until you do. The endpoint
 * answers 200 either way, which is why a missed re-deploy looks like nothing.
 */

// Column order in the Sheet. Add to the END of this list when the payload
// gains a field — never insert in the middle, or historical rows shift.
var COLUMNS = [
  'ts',
  'type',
  'name',
  'phone',
  'email',
  'fromCity',
  'toCity',
  'date',
  'flexibleDate',
  'passengers',
  'pageType',
  'source',
];

var SHEET_NAME = 'Leads';

function doPost(e) {
  // One writer at a time. Two leads landing in the same second can otherwise
  // both read the same last row and one overwrites the other.
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return reply(false, 'busy');
  }

  try {
    var data = parseBody(e);
    if (!data) return reply(false, 'bad_json');

    // A phone is required ONLY for a form lead. whatsapp_click, whatsapp_sent
    // and phone_call are attribution events and legitimately have none —
    // rejecting them here is what loses them.
    var type = String(data.type || 'form_lead');
    if (type === 'form_lead') {
      var digits = String(data.phone || '').replace(/\D/g, '');
      if (digits.length < 10) return reply(false, 'invalid_phone');
    }

    var sheet = getSheet();
    var headers = ensureHeaders(sheet, data);

    // Keyed by header name, so a column added or reordered by hand in the Sheet
    // cannot put a value under the wrong heading.
    var row = headers.map(function (key) {
      return format(key, data[key]);
    });

    sheet.appendRow(row);
    return reply(true, 'ok');
  } catch (err) {
    // Logged for the Executions view; the response stays generic.
    console.error('lead append failed: ' + err);
    return reply(false, 'error');
  } finally {
    lock.releaseLock();
  }
}

/** A GET is only ever a health check — never append a row from one. */
function doGet() {
  return reply(true, 'alive');
}

function parseBody(e) {
  // The route sends Content-Type: application/json, so the body is here and
  // NOT in e.parameter.
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (err) {
      return null;
    }
  }
  // Fallback for a form-encoded post, in case anything else ever calls this.
  if (e && e.parameter && Object.keys(e.parameter).length) return e.parameter;
  return null;
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  return sheet;
}

/**
 * Returns the header row, creating it on a blank sheet and appending any
 * payload key the Sheet does not have a column for yet. That last part is what
 * stops the next payload change from silently dropping data.
 */
function ensureHeaders(sheet, data) {
  var lastCol = sheet.getLastColumn();
  var headers = lastCol > 0 && sheet.getLastRow() > 0
    ? sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String)
    : [];

  if (!headers.length || headers.join('') === '') {
    headers = COLUMNS.slice();
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  var added = [];
  Object.keys(data).forEach(function (key) {
    if (headers.indexOf(key) === -1) added.push(key);
  });
  if (added.length) {
    sheet.getRange(1, headers.length + 1, 1, added.length).setValues([added]);
    sheet.getRange(1, headers.length + 1, 1, added.length).setFontWeight('bold');
    headers = headers.concat(added);
  }

  // Keep the phone column as plain text. Sheets will otherwise read a long
  // number as a number and show 9.87654e+9, and a leading zero disappears.
  var phoneCol = headers.indexOf('phone') + 1;
  var rowsBelowHeader = sheet.getMaxRows() - 1;
  if (phoneCol > 0 && rowsBelowHeader > 0) {
    // Guarded: on a sheet trimmed to a single row, getRange(2, ...) is out of
    // bounds and throws, which would lose the lead the script was called for.
    sheet.getRange(2, phoneCol, rowsBelowHeader, 1).setNumberFormat('@STRING@');
  }

  return headers;
}

function format(key, value) {
  if (value === undefined || value === null) return '';
  if (key === 'flexibleDate') return value ? 'yes' : 'no';
  // Leading apostrophe is not needed once the column is @STRING@, and it would
  // show up in exports.
  return String(value);
}

function reply(ok, message) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: ok, message: message }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## Deploying it

1. Paste over the whole script.
2. **Deploy → Manage deployments → pencil → Version: New version → Deploy.**
3. Execute as: **Me**. Who has access: **Anyone**. (Not "Anyone with a Google
   account" — the website's server has no Google identity.)
4. The `/exec` URL does not change when you deploy a new version of an existing
   deployment. If you create a *new* deployment instead, the URL changes and
   `LEAD_WEBHOOK_URL` has to be updated on the server.

## Checking it worked

In the Apps Script editor, **Executions** shows every call with its status. A
real lead appears there within a second of the form being submitted. If
Executions shows nothing at all, the request is not arriving and the problem is
the URL or the deployment's access setting, not this code.

To test without waiting for a real enquiry, use **node, not curl**:

```bash
node -e "
const U='PASTE_YOUR_EXEC_URL';
fetch(U,{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({type:'form_lead',name:'TEST delete me',phone:'9999999999',
    fromCity:'Delhi',toCity:'Agra',source:'/manual-test',ts:'manual test'})})
  .then(r=>r.text().then(t=>console.log(r.status,t)));
"
```

Expect `200 {"ok":true,"message":"ok"}` and one row in the Sheet. Delete it after.

### Why curl does not work here

Apps Script answers a POST with a 302 to `googleusercontent.com`, and curl
mishandles it two different ways:

| command | what happens |
|---|---|
| `curl -X POST ... URL` | `411 Length Required` — curl drops `Content-Length` on the redirect |
| `curl -L --post302 ... URL` | Drive's "Sorry, unable to open the file at present" page |

Neither is a fault in the script. `fetch` follows the redirect correctly, which
is what the website uses, so node is the test that matches production. Verified
on 20 October 2026: all three payload shapes returned the right answer through
`fetch` while curl failed on every one.

## One thing the route does that is worth knowing

```js
return Response.json({
  ok: sheet.status === 'fulfilled' && sheet.value,
  crm: crm.status === 'fulfilled' ? crm.value : false,
});
```

`ok` reflects **the Sheet only**. The CRM result is reported separately and
neither can block the WhatsApp handoff — both calls are capped at 6 seconds and
a failure still answers the browser so the visitor is not left waiting.

That means a Sheet failure is invisible to the visitor by design, which is right
for them and a trap for us: nothing on the site degrades when the Sheet stops
accepting rows. The server log line is `[lead] sheet forward failed:` and the
Executions view is the other place to look.
