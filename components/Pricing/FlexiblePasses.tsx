import { Button } from "@/components/ui/button";

const flexibleOptions = [
  { 
    title: "Drop-in", 
    duration: "1 Session", 
    price: "350,000",
    details: "Single class access" 
  },
  { 
    title: "Drop-in Pack", 
    duration: "10 Sessions", 
    price: "2,500,000",
    details: "30% Savings • Flexible check-in",
    highlight: "Best for Traveling"
  },
  { 
    title: "Day Pass", 
    duration: "1 Day", 
    price: "500,000",
    details: "Unlimited access to all classes" 
  },
];

export default function FlexiblePasses() {
  return (
    <section className="bg-black py-24 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Label Section - Left Aligned to match the "All Access" row */}
          <div className="w-full lg:w-1/4 space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-white leading-none uppercase tracking-tighter">
              FLEXIBLE <br />
              <span className="text-zinc-500 italic">PASSES</span>
            </h2>
            <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest max-w-xs">
              No commitment. No contracts. Just elite training on your own terms.
            </p>
          </div>

          {/* Cards Section */}
          <div className="w-full lg:w-3/4 grid grid-cols-1 md:grid-cols-3 gap-6">
            {flexibleOptions.map((item) => (
              <div 
                key={item.duration} 
                className="relative bg-white p-10 flex flex-col items-center justify-center text-center space-y-6 group"
              >
                {/* Save Badge for the 10 Session pack */}
                {item.highlight && (
                  <div className="absolute top-0 left-0 bg-zinc-900 text-white px-4 py-1 text-[10px] font-black uppercase tracking-widest">
                    {item.highlight}
                  </div>
                )}

                <div className="space-y-1">
                  <p className="text-zinc-400 font-bold uppercase tracking-widest text-[10px]">{item.title}</p>
                  <p className="text-black font-black uppercase tracking-widest text-sm">{item.duration}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-black font-black text-4xl tracking-tighter transition-transform duration-300 group-hover:scale-110">
                    ₫{item.price}
                  </p>
                  <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-tight">{item.details}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Small Legal/Info Note */}
        <div className="mt-12 text-center lg:text-left lg:pl-[25%]">
            <p className="text-zinc-600 text-[9px] font-bold uppercase tracking-[0.2em] max-w-2xl">
                Note: Flexible class schedules apply to all classes. No further promotions apply to Drop-in or Day Pass options. 10 session packages are valid for 3 months from date of purchase.
            </p>
        </div>

      </div>
    </section>
  );
}