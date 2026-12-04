'use client';

// src/components/sightseeing/ClientIslands.jsx
//
// Two below-the-fold widgets the sightseeing tour page keeps from the old
// template: the quick enquiry form in the sidebar and the compact fare
// calculator. Both were loaded with next/dynamic and ssr:false from the old
// client component; a server component cannot do that, so this thin client
// file does it on its behalf and nothing else changes about how they load.

import dynamic from 'next/dynamic';

const FareCalculator = dynamic(() => import('@/components/calculator/FareCalculator'), { ssr: false });
const QuickEnquiryForm = dynamic(() => import('@/components/ui/QuickEnquiryForm'), { ssr: false });

export function FareCalculatorIsland(props) {
  return <FareCalculator variant="compact" {...props} />;
}

export function QuickEnquiryIsland(props) {
  return <QuickEnquiryForm {...props} />;
}
