/**
 * tempoFleet, extracted from tempoTravellerData.js.
 *
 * WHY IT IS ITS OWN MODULE (Week 58)
 * ----------------------------------
 * tempoFleetRates.js imports tempoFleet so the tempo route pages can price a seater.
 *
 * This is 1.8 KB. tempoTravellerData.js is 346 KB, and importing any single
 * export from it pulled the WHOLE module into the browser bundle. Keeping this
 * table separate is the entire fix.
 *
 * tempoTravellerData.js re-exports it, so existing imports keep working.
 */

import { rateText } from './groupVehicleRates';

export const tempoFleet = [
  {
    id: 1,
    name: "12 Seater Tempo Traveller",
    capacity: "11-12 Passengers",
    outstationRate: rateText('deluxe', 12),
    localRate: "₹6,000-7,500/Day",
    features: ["Comfortable Pushback Seats", "AC", "Music System", "Charging Points"],
    image: "/images/tempo/12_seater.jpg",
    color: "from-blue-500 to-blue-600"
  },
  {
    id: 2,
    name: "16 Seater Tempo Traveller",
    capacity: "15-16 Passengers",
    outstationRate: rateText('deluxe', 16),
    localRate: "₹7,500-8,500/Day",
    features: ["Spacious Seating", "Air-conditioned", "Ample Luggage Space", "GPS Tracking"],
    image: "/images/tempo/16_seater.jpg",
    color: "from-green-500 to-green-600"
  },
  {
    id: 3,
    name: "17 Seater Tempo Traveller",
    capacity: "14-17 Passengers",
    outstationRate: rateText('deluxe', 17),
    localRate: "₹9,000-10,500/Day",
    features: ["Luxury Pushback Seats", "Music System", "Charging Points", "Premium Interiors"],
    image: "/images/tempo/17_seater.jpg",
    color: "from-purple-500 to-purple-600",
    popular: true
  },
  {
    id: 4,
    name: "20 Seater Luxury Tempo Traveller",
    capacity: "18-20 Passengers",
    outstationRate: rateText('deluxe', 20),
    localRate: "₹9,000-10,000/Day",
    features: ["LED TV", "Music System", "AC", "Ample Luggage Space"],
    image: "/images/tempo/20_seater.jpg",
    color: "from-orange-500 to-orange-600"
  },
  {
    id: 5,
    name: "26 Seater Maharaja Edition",
    capacity: "22-26 Passengers",
    outstationRate: rateText('deluxe', 26),
    localRate: "₹10,000-11,000/Day",
    features: ["Super Luxury Interiors", "Recliner Seats", "Premium Comfort", "Entertainment System"],
    image: "/images/tempo/26_seater.jpg",
    color: "from-yellow-500 to-yellow-600",
    premium: true
  }
];
