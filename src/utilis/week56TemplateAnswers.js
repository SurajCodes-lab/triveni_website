// src/utilis/week56TemplateAnswers.js
//
// Week 56: short answers for the shared root-page templates, derived from
// the props each template already receives.
//
// WHY THIS EXISTS
// ---------------
// 42 of the 96 root pages without an answer passage are not hand-built: they
// render one of six shared templates (vehicle rate pages, two-way comparison
// pages, destination comparisons, special transport services, seasonal
// packages and rental packages) and pass their facts in as props or a data
// record. For those, the right answer is derived from that record, the same
// way the corridor, toll and airport families derive theirs: the figure the
// page states, stated first, with the page's own rows as the facts. Nothing is
// written here that the page does not already say.
//
// Every deriver returns null unless it has a lead and at least two facts, so a
// record that cannot support an answer produces no block.

const DEFAULT_WORDS = 70;

/** Normalise whitespace and keep whole sentences up to a word budget. */
export function leadFrom(text, maxWords = DEFAULT_WORDS) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const sentences = clean.match(/[^.!?]+[.!?]+(?=\s|$)/g) || [clean];
  let out = '';
  for (const raw of sentences) {
    const sentence = raw.trim();
    const next = (out + ' ' + sentence).trim();
    if (out && next.split(/\s+/).length > maxWords) break;
    out = next;
  }
  return out;
}

function withFacts(answer) {
  const facts = (answer.facts || []).filter((f) => f && f.label && f.value !== undefined && f.value !== null && String(f.value).trim() !== '');
  if (!answer.lead || facts.length < 2) return null;
  return { ...answer, facts };
}

/** Vehicle rate pages (VehiclePricePage): intro + fareRows. */
export function deriveVehiclePriceAnswer({ vehicleName, intro, fareRows = [], seating }) {
  const first = fareRows[0];
  if (!vehicleName || !first || !first.perKm) return null;
  const opening = `${vehicleName} hire starts at ${first.perKm}${first.minKmDay ? ` with a ${first.minKmDay} minimum` : ''}.`;
  const lead = `${opening} ${leadFrom(intro, 50)}`.trim();
  const facts = fareRows.slice(0, 3).map((r) => ({ label: r.vehicle, value: r.minKmDay ? `${r.perKm}, ${r.minKmDay}` : r.perKm }));
  if (seating) facts.push({ label: 'Seating', value: seating });
  return withFacts({ heading: `What does ${vehicleName} hire cost?`, lead, facts });
}

/** Two-way comparison pages (ComparisonPage): verdict + rows. */
export function deriveComparisonAnswer({ leftName, rightName, verdict, intro, rows = [] }) {
  if (!leftName || !rightName) return null;
  const lead = leadFrom(verdict, DEFAULT_WORDS) || leadFrom(intro, DEFAULT_WORDS);
  const facts = rows.slice(0, 3).map((r) => ({ label: r.label, value: `${leftName}: ${r.left} · ${rightName}: ${r.right}` }));
  return withFacts({ heading: `${leftName} or ${rightName}: which should you choose?`, lead, facts });
}

/** Special transport services (SpecialTransportClient): the service record. */
export function deriveSpecialTransportAnswer(service) {
  if (!service || !service.serviceType) return null;
  const vehicles = Array.isArray(service.vehicles) ? service.vehicles : [];
  const names = vehicles.map((v) => v.name).filter(Boolean);
  const rate = vehicles[0] && vehicles[0].rate;
  const minimum = service.pricing && service.pricing.minimumKm;
  const opening = names.length && rate
    ? `${service.serviceType} runs on ${names.slice(0, 3).join(', ')} from ${rate}${minimum ? `, billed at a ${minimum} minimum` : ''}.`
    : '';
  const lead = `${opening} ${leadFrom(service.description, 45)}`.trim();
  const facts = vehicles.slice(0, 3).map((v) => ({ label: v.name, value: v.capacity ? `${v.rate} · ${v.capacity}` : v.rate }));
  if (minimum) facts.push({ label: 'Minimum billing', value: minimum });
  return withFacts({ heading: `What does ${service.serviceType.toLowerCase()} cost, and what is included?`, lead, facts });
}

/** Seasonal pages (SeasonalPageClient): title, description, destinations. */
export function deriveSeasonalAnswer({ title, description, destinations = [] }) {
  if (!title) return null;
  const named = destinations.filter((d) => d && d.name);
  const routes = named.slice(0, 3).map((d) => d.name).join(', ');
  const lead = `${leadFrom(description, 45)}${routes ? ` Routes include ${routes}.` : ''}`.trim();
  const facts = named.slice(0, 4).map((d) => ({ label: d.name, value: d.distance }));
  return withFacts({ heading: `What does ${title} cover?`, lead, facts });
}

/**
 * Destination comparisons (DestinationCompareClient): a written quickAnswer
 * exists on five of the ten records. For the other five, this builds the
 * quick-answer passage from the two destination records themselves —
 * distance from Delhi, drive time, the sedan round-trip fare and who each
 * suits — so the block says only what the comparison table already says.
 */
export function deriveDestinationCompareLead(data) {
  const a = data && data.dest1;
  const b = data && data.dest2;
  if (!a || !b || !a.name || !b.name || !a.distanceFromDelhi || !b.distanceFromDelhi) return '';
  const km = (d) => parseInt(String(d.distanceFromDelhi).replace(/[^\d]/g, ''), 10) || 0;
  const [near, far] = km(a) && km(b) && km(a) > km(b) ? [b, a] : [a, b];
  const suits = (d) => (Array.isArray(d.bestFor) && d.bestFor.length ? ` and suits ${d.bestFor.slice(0, 2).join(' and ').toLowerCase()}` : '');
  const fare = (d) => (d.cabFare ? `, ${d.cabFare}` : '');
  return `${near.name} is the shorter trip from Delhi at ${near.distanceFromDelhi} (${near.driveTime}${fare(near)})${suits(near)}. ${far.name} is ${far.distanceFromDelhi} (${far.driveTime}${fare(far)})${suits(far)}. The comparison below sets out cost, weather, best time and highlights for both.`;
}

/** Rental packages (RentalPackageClient): the rental record. */
export function deriveRentalPackageAnswer(rental) {
  if (!rental || !rental.fares) return null;
  const { fares, extraKm = {}, km, duration, description } = rental;
  const name = rental.headingLead || rental.title || 'This package';
  const opening = `${name} starts at ${fares.sedan} for a sedan, ${fares.suv} for an SUV and ${fares.innova} for an Innova Crysta${km ? `, with ${km}` : ''}${duration ? ` over ${duration}` : ''}.`;
  const lead = `${opening} ${leadFrom(description, 40)}`.trim();
  const facts = [
    { label: 'Sedan', value: fares.sedan },
    { label: 'SUV', value: fares.suv },
    { label: 'Innova Crysta', value: fares.innova },
    { label: 'Included', value: km },
    { label: 'Extra km (sedan)', value: extraKm.sedan },
  ];
  return withFacts({ heading: `What does ${name.toLowerCase()} cost?`, lead, facts });
}
