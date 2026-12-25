// Fare helpers lifted out of the city-route template so page.js can compute the
// fare-note line for the server-rendered fare chart. Logic is identical to the
// answerFares/fareNoteSentence memos still in RouteClientContent; the fare chart
// and the quick-answer box must show the same figures (verified after build).

function isCarVehicle(vehicleName) {
  if (!vehicleName) return false;
  const name = vehicleName.toLowerCase();
  return name.includes('sedan') || name.includes('suv') || name.includes('innova') || name.includes('ertiga');
}

export function buildAnswerFares(prices) {
  prices = prices || [];
  const pick = (re) => prices.find((p) => p.vehicle && re.test(p.vehicle));
  const sedan = pick(/sedan/i);
  const suv = pick(/innova/i) || pick(/suv|ertiga/i);
  const tempo = prices.find((p) => p.vehicle && /tempo|seater/i.test(p.vehicle) && !isCarVehicle(p.vehicle));
  return {
    sedanOneWay: sedan?.price || null,
    sedanRoundTrip: sedan?.roundTrip || null,
    suvName: suv?.vehicle || null,
    suvOneWay: suv?.price || null,
    tempoName: tempo?.vehicle || null,
    tempoFare: tempo?.roundTrip || tempo?.price || null,
  };
}

export function buildFareNote(answerFares, { formattedCityName, cityName, formattedDestination, destination }) {
  const where = `${formattedCityName || cityName} to ${formattedDestination || destination}`;
  const origin = formattedCityName || cityName;
  const parts = [];
  if (answerFares.sedanOneWay && answerFares.sedanRoundTrip) {
    parts.push(`A sedan on ${where} is ${answerFares.sedanOneWay} one way and ${answerFares.sedanRoundTrip} for the return journey.`);
  } else if (answerFares.sedanOneWay) {
    parts.push(`A sedan on ${where} is ${answerFares.sedanOneWay} one way.`);
  }
  if (answerFares.tempoName && answerFares.tempoFare) {
    parts.push(`The ${answerFares.tempoName} is ${answerFares.tempoFare} whichever way you book it, because a vehicle that size drives back to ${origin} empty if you do not travel back in it.`);
  } else {
    parts.push('Group vehicles cost the same one way as return, because the vehicle returns to base either way.');
  }
  return parts.join(' ');
}
