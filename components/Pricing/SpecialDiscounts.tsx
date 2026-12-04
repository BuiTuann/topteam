import { Percent, Users, GraduationCap, Venus } from "lucide-react";

const discounts = [
  {
    title: "Student Elite",
    criteria: "Age < 25",
    icon: <GraduationCap className="w-6 h-6" />,
    rates: [
      { label: "Morning Classes", value: "20% OFF" },
      { label: "Evening Classes", value: "10% OFF" }
    ],
    note: "Valid student ID required at check-in."
  },
  {
    title: "Women's Program",
    criteria: "All Female Athletes",
    icon: <Venus className="w-6 h-6" />,
    rates: [
      { label: "Morning Classes", value: "20% OFF" },
      { label: "Evening Classes", value: "10% OFF" }
    ],
    note: "Applicable to all membership tiers."
  },
  {
    title: "Battle Pairs",
    criteria: "2 Person Sign-up",
    icon: <Users className="w-6 h-6" />,
    rates: [
      { label: "Same Class Entry", value: "10% EACH" }
    ],
    note: "Applies to both same-gender or mixed pairs."
  }
];

export default function SpecialDiscounts() {
  return (
    <section className="bg-black py-24 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row items-start gap-12">
          
          {/* Label Section - Matches your existing 1/4 layout */}
          <div className="w-full lg:w-1/4 space-y-4 lg:sticky lg:top-32">
            <h2 className="text-5xl md:text-6xl font-black text-white leading-none uppercase tracking-tighter">
              SPECIAL <br />
              <span className="text-zinc-500 italic">OFFERS</span>
            </h2>
            <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest max-w-xs">
              Exclusive rates for our students, female athletes, and training partners.
            </p>
          </div>

          {/* Cards Section */}
          <div className="w-full lg:w-3/4 grid grid-cols-1 md:grid-cols-3 gap-6">
            {discounts.map((item) => (
              <div 
                key={item.title} 
                className="bg-zinc-900/50 border border-white/10 p-10 flex flex-col justify-between space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="p-3 bg-white text-black">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
                      {item.criteria}
                    </span>
                  </div>

                  <h3 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">
                    {item.title}
                  </h3>

                  <div className="space-y-3">
                    {item.rates.map((rate) => (
                      <div key={rate.label} className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="text-zinc-400 text-xs font-bold uppercase">{rate.label}</span>
                        <span className="text-white font-black italic">{rate.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-zinc-600 text-[9px] font-bold uppercase tracking-widest leading-relaxed">
                  * {item.note}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* Global Discount Policy */}
        <div className="mt-16 p-8 bg-zinc-900/30 border border-dashed border-zinc-800 text-center">
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em]">
            Discounts cannot be combined. Promotions do not apply to Drop-in or PT sessions.
          </p>
        </div>

      </div>
    </section>
  );
}