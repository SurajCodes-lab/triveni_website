import { OUTSTATION_MIN_KM } from './pricing';

// Small utility data extracted from busRoutesData.js to reduce bundle size
// This file contains only static info used by client components

export const whyChooseUs = [
  {
    title: "Modern Fleet",
    description: "Well-maintained buses with latest safety features and comfortable seating",
    icon: "bus"
  },
  {
    title: "Professional Drivers",
    description: "Experienced and licensed drivers with excellent knowledge of routes",
    icon: "driver"
  },
  {
    title: "Transparent Pricing",
    description: "No hidden charges, clear breakdown of all costs upfront",
    icon: "price"
  },
  {
    title: "24/7 Support",
    description: "Round-the-clock customer support for your peace of mind",
    icon: "support"
  },
  {
    title: "Safety First",
    description: "GPS tracking, first aid kits, and regular vehicle maintenance",
    icon: "safety"
  },
  {
    title: "Flexible Booking",
    description: "Easy online booking with flexible cancellation policy",
    icon: "booking"
  }
];

// Additional Information - Pricing & Terms
export const additionalInfo = {
  outstationTrips: {
    label: "Outstation Trips",
    value: `Minimum billing ${OUTSTATION_MIN_KM} km per day`
  },
  driverNightCharge: {
    label: "Driver Night Charge",
    value: "₹300 – ₹500 per night (if night halt)"
  },
  extraCharges: {
    label: "Toll, Parking & State Tax",
    value: "Extra (as per actual)"
  },
  localUsage: {
    label: "Local Usage (8 hrs / 100 km)",
    value: "Extra hour ₹400 | Extra km ₹30–60 depending on bus size"
  },
  billing: {
    label: "Billing Terms",
    value: "Includes fuel & driver; excludes GST (5%)"
  }
};
