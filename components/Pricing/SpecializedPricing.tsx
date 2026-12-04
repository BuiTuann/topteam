import { Button } from "@/components/ui/button";

const specializedPrograms = [
  { 
    title: "KID Class", 
    details: "BJJ & Judo Kids • 3 sessions/week", 
    price: "1,850,000", 
    duration: "1 Month" 
  },
  { 
    title: "Conditioning", 
    details: "Strength & Conditioning • 2 sessions/Week", 
    price: "1,199,000", 
    duration: "1 Month" 
  },
  { 
    title: "MMA Advance", 
    details: "Professional MMA Training • 3 sessions/week", 
    price: "3,500,000", 
    duration: "1 Month",
    extra: { duration: "3 Months", price: "5,000,000" } // Best Value option
  },
];

export default function SpecializedPricing() {
  return (
    <section className="bg-black py-24">
      <div className="max-w-[1600px] mx-auto px-6 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <h2 className="text-5xl md:text-6xl font-black text-white leading-none uppercase tracking-tighter">
            SPECIALIZED <br />
            <span className="text-zinc-500 italic">PROGRAMS</span>
          </h2>
          <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest max-w-lg mx-auto">
            Targeted training environments designed for specific growth, from youth development to professional fight prep.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specializedPrograms.map((item) => (
            <div key={item.title} className="bg-white p-10 flex flex-col justify-between space-y-8 border-t-8 border-zinc-500">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-3xl font-black text-black uppercase tracking-tighter leading-none">
                    {item.title}
                  </h3>
                  <span className="bg-black text-white text-[10px] font-black px-2 py-1 uppercase tracking-widest">
                    {item.duration}
                  </span>
                </div>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-wide">
                  {item.details}
                </p>
                <div className="pt-4 border-t border-zinc-100">
                  <p className="text-black font-black text-4xl tracking-tighter">₫{item.price}</p>
                  
                  {/* Secondary Price for Advance Class */}
                  {item.extra && (
                    <div className="mt-4 p-3 bg-zinc-50 border-l-2 border-black">
                      <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Best Value: {item.extra.duration}</p>
                      <p className="text-xl font-black text-black tracking-tight">₫{item.extra.price}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <div className="text-center opacity-30">
          <p className="text-white text-[10px] font-black uppercase tracking-[0.4em]">
            Elite Standard • Vietnam Top Team
          </p>
        </div>

      </div>
    </section>
  );
}