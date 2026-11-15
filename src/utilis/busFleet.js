/**
 * The bus fleet table, extracted from busRoutesData.js.
 *
 * WHY IT IS ITS OWN MODULE (Week 58)
 * ----------------------------------
 * busFleetRates.js imports busFleet so a client component can price a coach.
 * busRoutesData.js is a single 1,512 KB module, and importing any one export
 * from it pulled the WHOLE thing into the browser bundle: the route page for
 * /bus-routes/[route] was shipping 1,159 KB of JavaScript, almost all of it
 * route prose no visitor's browser ever needed.
 *
 * This is 4 KB. Keeping it separate is the entire fix.
 *
 * busRoutesData.js re-exports it, so every existing import keeps working.
 */

export const busFleet = [
  {
    id: 1,
    name: "22 Seater Mini Bus",
    capacity: "22 Passengers",
    seaterType: "22 Seater",
    ratePerKm: "₹30 - ₹35/km",
    driverAllowance: "₹800/day",
    minimumCharge: "₹6,000 (8 hrs / 100 km)",
    idealFor: "Small groups, family trips, airport pick-ups",
    features: ["AC", "Pushback seats", "Music system"],
    image: "/images/bus/22_SEATER_BUS.jpg",
    color: "from-blue-500 to-blue-700",
    gradient: "bg-gradient-to-br from-blue-500/10 to-blue-700/10"
  },
  {
    id: 2,
    name: "25 Seater Mini Bus",
    capacity: "25 Passengers",
    seaterType: "25 Seater",
    ratePerKm: "₹32 - ₹36/km",
    driverAllowance: "₹900/day",
    minimumCharge: "₹6,500 (8 hrs / 100 km)",
    idealFor: "Pilgrimage tours, family outings",
    features: ["AC", "Pushback seats", "Luggage space"],
    image: "/images/bus/25_SEATER_BUS.jpg",
    color: "from-green-500 to-green-700",
    gradient: "bg-gradient-to-br from-green-500/10 to-green-700/10"
  },
  {
    id: 3,
    name: "27 Seater Coach",
    capacity: "27 Passengers",
    seaterType: "27 Seater",
    ratePerKm: "₹34 - ₹38/km",
    driverAllowance: "₹900/day",
    minimumCharge: "₹6,800 (8 hrs / 100 km)",
    idealFor: "Corporate events, school trips",
    features: ["AC", "Mic system", "Curtains"],
    image: "/images/bus/27_SEATER_BUS.jpg",
    color: "from-purple-500 to-purple-700",
    gradient: "bg-gradient-to-br from-purple-500/10 to-purple-700/10",
    popular: true
  },
  {
    id: 4,
    name: "35 Seater Luxury Coach",
    capacity: "35 Passengers",
    seaterType: "35 Seater",
    ratePerKm: "₹36 - ₹40/km",
    driverAllowance: "₹1,000/day",
    minimumCharge: "₹7,500 (8 hrs / 100 km)",
    idealFor: "Wedding guest transfers, group tours",
    features: ["AC", "Music system", "Comfortable recliners"],
    image: "/images/bus/35_SEATER_BUS.jpg",
    color: "from-orange-500 to-orange-700",
    gradient: "bg-gradient-to-br from-orange-500/10 to-orange-700/10"
  },
  {
    id: 5,
    name: "41 Seater Coach",
    capacity: "41 Passengers",
    seaterType: "41 Seater",
    ratePerKm: "₹40 - ₹45/km",
    driverAllowance: "₹1,000/day",
    minimumCharge: "₹8,000 (8 hrs / 100 km)",
    idealFor: "Large group travel & pilgrimage",
    features: ["AC", "Pushback seats", "PA system"],
    image: "/images/bus/41_SEATER_BUS.jpg",
    color: "from-red-500 to-red-700",
    gradient: "bg-gradient-to-br from-red-500/10 to-red-700/10"
  },
  {
    id: 6,
    name: "45 Seater Volvo Coach",
    capacity: "45 Passengers",
    seaterType: "45 Seater Volvo",
    ratePerKm: "₹45 - ₹50/km",
    driverAllowance: "₹1,200/day",
    minimumCharge: "₹9,000 (8 hrs / 100 km)",
    idealFor: "Long routes & corporate tours",
    features: ["Volvo 2×2 pushback seats", "AC", "Luggage rack"],
    image: "/images/bus/45_SEATER_BUS.jpg",
    color: "from-indigo-500 to-indigo-700",
    gradient: "bg-gradient-to-br from-indigo-500/10 to-indigo-700/10",
    premium: true
  },
  {
    id: 7,
    name: "49 Seater Volvo Bus",
    capacity: "49 Passengers",
    seaterType: "49 Seater Volvo",
    ratePerKm: "₹48 - ₹55/km",
    driverAllowance: "₹1,200/day",
    minimumCharge: "₹9,500 (8 hrs / 100 km)",
    idealFor: "School trips, large events, group tours",
    features: ["AC", "Music system", "Comfortable seating"],
    image: "/images/bus/49_SEATER_BUS.jpg",
    color: "from-teal-500 to-teal-700",
    gradient: "bg-gradient-to-br from-teal-500/10 to-teal-700/10",
    premium: true
  },
  {
    id: 8,
    name: "56 Seater Volvo / BharatBenz Coach",
    capacity: "56 Passengers",
    seaterType: "56 Seater Luxury",
    ratePerKm: "₹55 - ₹65/km",
    driverAllowance: "₹1,500/day",
    minimumCharge: "₹10,000 (8 hrs / 100 km)",
    idealFor: "Corporate or Pilgrimage tours, destination weddings",
    features: ["AC", "LED TV", "Luxury recliners", "Wi-Fi (optional)"],
    image: "/images/bus/56_SEATER_BUS.jpg",
    color: "from-yellow-500 to-yellow-700",
    gradient: "bg-gradient-to-br from-yellow-500/10 to-yellow-700/10",
    premium: true,
    luxury: true
  }
];
