import { Button } from "@/components/ui/button";

const ptPackages = [
  {
    type: "1:1 Training",
    single: "800,000",
    tiers: [
      { sessions: "12 Sessions", price: "8,000,000" },
      { sessions: "24 Sessions", price: "16,000,000" },
      { sessions: "50 Sessions", price: "32,000,000" },
      { sessions: "100 Sessions", price: "60,000,000" },
    ],
    note: "Personalized focus for maximum growth."
  },
  {
    type: "1:2 Training",
    single: "900,000",
    tiers: [
      { sessions: "12 Sessions", price: "9,000,000" },
      { sessions: "24 Sessions", price: "18,000,000" },
      { sessions: "50 Sessions", price: "36,000,000" },
      { sessions: "100 Sessions", price: "67,000,000" },
    ],
    note: "Train with a partner, stay motivated."
  },
  {
    type: "1:3 Training",
    single: "1,000,000",
    tiers: [
      { sessions: "12 Sessions", price: "10,000,000" },
      { sessions: "24 Sessions", price: "20,000,000" },
      { sessions: "50 Sessions", price: "40,000,000" },
      { sessions: "100 Sessions", price: "75,000,000" },
    ],
    note: "Small group elite coaching."
  }
];

export default function PrivateSessions() {
  return (
    <section className="bg-black py-24 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/4 space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-white leading-none uppercase tracking-tighter">
              ELITE <br />
              <span className="text-zinc-500 italic">PRIVATES</span>
            </h2>
            <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest max-w-xs">
              One-on-one or small group technical refinement with our world-class coaching staff.
            </p>
          </div>

          {/* PT Cards Grid */}
          <div className="w-full lg:w-3/4 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ptPackages.map((item) => (
              <div key={item.type} className="bg-white p-10 flex flex-col justify-between space-y-8 group">
                <div>
                  <div className="flex justify-between items-start border-b border-zinc-100 pb-4 mb-6">
                    <h3 className="text-3xl font-black text-black uppercase tracking-tighter leading-none">
                      {item.type}
                    </h3>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Single</p>
                      <p className="text-xl font-black text-black">₫{item.single}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {item.tiers.map((tier) => (
                      <div key={tier.sessions} className="flex justify-between items-center group/row">
                        <span className="text-zinc-500 text-xs font-bold uppercase tracking-wide group-hover/row:text-black transition-colors">
                          {tier.sessions}
                        </span>
                        <span className="text-black font-black tracking-tight group-hover/row:scale-105 transition-transform">
                          ₫{tier.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest text-center italic">
                    {item.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="pt-12 text-center lg:text-right">
           <p className="text-zinc-600 text-[9px] font-bold uppercase tracking-[0.3em]">
             * All PT packages include 36 sessions options and specialized fight prep upon request. <br />
             * 100 session packages offer the maximum technical evolution for serious competitors.
           </p>
        </div>

      </div>
    </section>
  );
}