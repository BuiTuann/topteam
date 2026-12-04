const tuesdayClasses = [
  { time: "07:00", classes: [
    { name: "Boxing 6", type: "Striking", color: "bg-red-900/20 text-red-400 border-red-900" }
  ]},
  { time: "09:00", classes: [
    { name: "Jiu-Jitsu 4 (Nogi)", type: "Grappling", color: "bg-purple-900/20 text-purple-400 border-purple-900" }
  ]},
  { time: "09:30", classes: [
    { name: "Boxing 4", type: "Striking", color: "bg-red-900/20 text-red-400 border-red-900" }
  ]},
  { time: "12:00", classes: [
    { name: "Muaythai/KickBoxing 4", type: "Striking", color: "bg-orange-900/20 text-orange-400 border-orange-900" },
    { name: "Jiu-Jitsu 2 (Nogi)", type: "Grappling", color: "bg-purple-900/20 text-purple-400 border-purple-900" }
  ]},
  { time: "15:00", classes: [
    { name: "Strength & Conditioning 2", type: "S&C", color: "bg-zinc-800 text-zinc-100 border-zinc-700" }
  ]},
  { time: "16:30", classes: [
    { name: "Strength & Conditioning 1", type: "S&C", color: "bg-zinc-800 text-zinc-100 border-zinc-700" }
  ]},
  { time: "18:00", classes: [
    { name: "BJJ & Judo (Kids)", type: "Kids", color: "bg-pink-900/20 text-pink-400 border-pink-900" }
  ]},
  { time: "18:30", classes: [
    { name: "Boxing 2", type: "Striking", color: "bg-red-900/20 text-red-400 border-red-900" },
    { name: "MMA 6", type: "MMA", color: "bg-blue-900/20 text-blue-400 border-blue-900" }
  ]},
  { time: "20:00", classes: [
    { name: "Jiu-Jitsu 6 (Nogi)", type: "Grappling", color: "bg-purple-900/20 text-purple-400 border-purple-900" },
    { name: "Muaythai/KickBoxing 6", type: "Striking", color: "bg-orange-900/20 text-orange-400 border-orange-900" }
  ]}
];

export default function TuesdaySchedule() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {tuesdayClasses.map((slot) => (
        <div key={slot.time} className="grid grid-cols-1 md:grid-cols-[100px_1fr] gap-8 group">
          
          {/* Time Column */}
          <div className="flex items-center md:items-start pt-1">
            <span className="text-2xl font-black text-white group-hover:text-white transition-colors duration-300">
              {slot.time}
            </span>
          </div>

          {/* Classes Column */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {slot.classes.map((item, idx) => (
              <div 
                key={idx}
                className={`p-5 border ${item.color} rounded-none transition-all hover:scale-[1.02] cursor-default`}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 opacity-70">
                  {item.type}
                </p>
                <h3 className="text-lg font-black uppercase tracking-tight leading-none">
                  {item.name}
                </h3>
              </div>
            ))}
          </div>

        </div>
      ))}
    </div>
  );
}