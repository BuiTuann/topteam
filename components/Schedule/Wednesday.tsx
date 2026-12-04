const wednesdayClasses = [
  { time: "06:30", classes: [
    { name: "Jiu-Jitsu 1 (Nogi)", type: "Grappling", color: "bg-purple-900/20 text-purple-400 border-purple-900" },
    { name: "Muaythai/KickBoxing 1", type: "Striking", color: "bg-orange-900/20 text-orange-400 border-orange-900" }
  ]},
  { time: "09:00", classes: [
    { name: "MMA 1", type: "MMA", color: "bg-blue-900/20 text-blue-400 border-blue-900" }
  ]},
  { time: "09:30", classes: [
    { name: "Boxing 1", type: "Striking", color: "bg-red-900/20 text-red-400 border-red-900" }
  ]},
  { time: "12:00", classes: [
    { name: "Muaythai/KickBoxing 2", type: "Striking", color: "bg-orange-900/20 text-orange-400 border-orange-900" },
    { name: "Wrestling 1", type: "Grappling", color: "bg-green-900/20 text-green-400 border-green-900" }
  ]},
  { time: "14:30", classes: [
    { name: "MMA ADVANCE", type: "MMA", color: "bg-slate-900 text-white border-white font-black italic" },
    { name: "Boxing 7", type: "Striking", color: "bg-red-900/20 text-red-400 border-red-900" }
  ]},
  { time: "18:30", classes: [
    { name: "Jiu-Jitsu (Nogi) (MMA 3 + BJJ 3)", type: "Grappling", color: "bg-purple-900/20 text-purple-400 border-purple-900" },
    { name: "Muaythai/KickBoxing 3", type: "Striking", color: "bg-orange-900/20 text-orange-400 border-orange-900" }
  ]},
  { time: "20:00", classes: [
    { name: "MMA 3", type: "MMA", color: "bg-blue-900/20 text-blue-400 border-blue-900" },
    { name: "Boxing 5", type: "Striking", color: "bg-red-900/20 text-red-400 border-red-900" }
  ]}
];

export default function WednesdaySchedule() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {wednesdayClasses.map((slot) => (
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