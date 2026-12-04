import { Button } from "@/components/ui/button";

const allAccess = [
  { duration: "1 Day", price: "500,000" },
  { duration: "1 Week", price: "1,500,000" },
  { duration: "1 Month", price: "5,250,000" },
];

const monthlyMembership = [
  { duration: "1 Month", price: "1,750,000" },
  { duration: "3 Months", price: "3,500,000" },
  { duration: "12 Months", price: "10,900,000" },
];

export default function PricingCards() {
  return (
    <section className="bg-black py-24">
      <div className="max-w-[1600px] mx-auto px-6 space-y-32">
        
        {/* ROW 1: ALL ACCESS TRAINING */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Label Left */}
          <div className="w-full lg:w-1/4 space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-white leading-none uppercase tracking-tighter">
              ALL ACCESS <br />
              <span className="text-zinc-500 italic">TRAINING</span>
            </h2>
            <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest max-w-xs">
              Access to ALL classes offered at Vietnam Top Team including Fighter Class.
            </p>
          </div>

          {/* Cards Right */}
          <div className="w-full lg:w-3/4 grid grid-cols-1 md:grid-cols-3 gap-6">
            {allAccess.map((item) => (
              <div key={item.duration} className="bg-white p-10 flex flex-col items-center justify-center text-center space-y-6">
                <p className="text-black font-black uppercase tracking-widest text-sm">{item.duration}</p>
                <p className="text-black font-black text-4xl tracking-tighter">₫{item.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2: MONTHLY MEMBERSHIP */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Cards Left */}
          <div className="w-full lg:w-3/4 grid grid-cols-1 md:grid-cols-3 gap-6 order-2 lg:order-1">
            {monthlyMembership.map((item) => (
              <div key={item.duration} className="bg-white p-10 flex flex-col items-center justify-center text-center space-y-6">
                <p className="text-black font-black uppercase tracking-widest text-sm">{item.duration}</p>
                <p className="text-black font-black text-4xl tracking-tighter">₫{item.price}</p>
              </div>
            ))}
          </div>

          {/* Label Right */}
          <div className="w-full lg:w-1/4 space-y-4 order-1 lg:order-2 lg:text-right">
            <h2 className="text-5xl md:text-6xl font-black text-white leading-none uppercase tracking-tighter">
              MONTHLY <br />
              <span className="text-zinc-500 italic">MEMBERS</span>
            </h2>
            <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest max-w-xs lg:ml-auto">
              3 sessions per week. Perfect for consistent growth and mastering the fundamentals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}