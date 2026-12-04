"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
// Import your individual day components
import MondaySchedule from "@/components/Schedule/Monday"; 
import TuesdaySchedule from "@/components/Schedule/Tuesday";
import WednesdaySchedule from "@/components/Schedule/Wednesday";
import FridaySchedule from "@/components/Schedule/Friday";
import SaturdaySchedule from "@/components/Schedule/Saturday";
// import TuesdaySchedule from "./TuesdaySchedule"; etc.

const DAYS = [
  { id: "MON", label: "MONDAY" },
  { id: "TUE", label: "TUESDAY" },
  { id: "WED", label: "WEDNESDAY" },
  { id: "THU", label: "THURSDAY" },
  { id: "FRI", label: "FRIDAY" },
  { id: "SAT", label: "SATURDAY" },
];

export default function SchedulePage() {
  const [activeDay, setActiveDay] = useState("MON");

  // Function to render the correct component based on state
  const renderSchedule = () => {
    switch (activeDay) {
      case "MON":
        return <MondaySchedule />;
      case "TUE":
        return <TuesdaySchedule/>;
      case "WED":
        return <WednesdaySchedule/>;
      case "THU":
        return <TuesdaySchedule/>;
      case "FRI":
        return <FridaySchedule/>;
      case "SAT":
        return <SaturdaySchedule/>;
      default:
        return <MondaySchedule />;
    }
  };

  return (
    <section className="bg-black min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Persistent Header & Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-2">
            <h1 className="text-7xl font-black text-white uppercase tracking-tighter">
              {activeDay} <span className="text-zinc-700 italic">TRAINING</span>
            </h1>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
              <MapPin className="w-3 h-3" /> Vietnam Top Team HQ
            </p>
          </div>

          {/* The Switcher */}
          <div className="flex flex-wrap gap-2 bg-zinc-900 p-1 border border-white/5">
             {DAYS.map((day) => (
               <button 
                 key={day.id}
                 onClick={() => setActiveDay(day.id)}
                 className={`px-6 py-3 text-[10px] font-black tracking-widest transition-all duration-300 ${
                   activeDay === day.id 
                   ? 'bg-white text-black' 
                   : 'text-zinc-500 hover:text-white hover:bg-zinc-800'
                 }`}
               >
                 {day.id}
               </button>
             ))}
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="transition-all duration-500 ease-in-out">
          {renderSchedule()}
        </div>

      </div>
    </section>
  );
}