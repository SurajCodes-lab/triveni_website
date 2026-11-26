"use client";

import React, { useState } from "react";
// Centralized icon imports for better bundle optimization
import { ChevronDown } from "@/components/ui/icons";

const ItinerarySection = ({ itinerary }) => {
  const [activeDay, setActiveDay] = useState(null);
  
  return (
    <section 
 className="space-y-6 reveal-up">
      <h2 className="text-2xl tracking-[0.06rem] font-semibold mb-8">
        Itinerary
      </h2>
      {itinerary.map((day, index) => (
        <div
 key={index}
 className="bg-gradient-to-r from-yellow-50 to-bg-white py-3 px-5 rounded-xl shadow-md hover:shadow-xl transition-shadow"
 onClick={() => setActiveDay(activeDay === index ? null : index)}>
          <div className="flex justify-between items-center cursor-pointer">
            <div>
              <h3 className="font-semibold w-fit text-xl text-yellow-900">
                {day.day}: {day.title}
              </h3>
              <div
 className="text-gray-600 mt-2 reveal-up">
                {day.details}
              </div>
            </div>
            <ChevronDown
              className={`w-6 h-6 transition-transform ${
                activeDay === index ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>
      ))}
    </section>
  );
};

export default ItinerarySection;