'use client';

// Week 62 — page-speed Part B. The city route template was one ~1,570-line
// "use client" component, so the whole page hydrated (measured ~4.2 s of
// main-thread work, the dominant cost of a 5.2 s mobile LCP). The only genuinely
// interactive state on the page is the one-way / round-trip toggle, and the only
// values that depend on it are three price readouts (the hero price card, the
// prose fare line, the sticky CTA price) plus the WhatsApp message text.
//
// This context isolates that state so everything else can render on the server
// with no hydration: a tiny TripTypeProvider holds the toggle state, and the
// handful of pieces that actually read it become small client leaves. The price
// figures themselves are computed on the server (both one-way and round-trip)
// and handed to the leaves as props, so the leaves only *select* by tripType —
// no fare logic ships to the client, and the one-way/round-trip business model
// (round trip = two one-way fares, the value the client guards) is unchanged.
//
// Design is byte-identical: same markup, same classes, same default (one-way).

import { createContext, useContext, useState } from 'react';

const TripTypeContext = createContext(null);

export function TripTypeProvider({ children, initial = 'oneWay' }) {
  const [tripType, setTripType] = useState(initial);
  return (
    <TripTypeContext.Provider value={{ tripType, setTripType }}>
      {children}
    </TripTypeContext.Provider>
  );
}

// Safe default when read outside a provider (e.g. during an isolated server
// render of a leaf): behaves as one-way, the page's default, and a no-op setter.
export function useTripType() {
  const ctx = useContext(TripTypeContext);
  if (!ctx) return { tripType: 'oneWay', setTripType: () => {} };
  return ctx;
}

export default TripTypeContext;
