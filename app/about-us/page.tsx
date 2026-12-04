import { Trophy } from "lucide-react";

export default function AboutUs() {
  return (
    <main className="min-h-[calc(100svh-73px)] bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-4xl">
        <div className="border border-white/15 bg-zinc-950/80 p-8 md:p-14 relative overflow-hidden">
          {/* Subtle background accent */}
          <div className="absolute -top-32 -right-32 w-72 h-72 bg-white/5 blur-3xl rounded-full" />

          <div className="relative z-10">
            {/* Label */}
            <div className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 mb-8">
              <Trophy className="w-4 h-4 text-white" />
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-zinc-400">
                Vietnam Top Team
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
              About
              <br />
              <span className="text-zinc-500 italic">Us.</span>
            </h1>

            {/* Divider */}
            <div className="w-16 h-1 bg-white my-8" />

            {/* Description */}
            <p className="max-w-2xl text-base md:text-lg text-zinc-400 leading-relaxed">
              Welcome to Vietnam Top Team — a home for fighters, athletes,
              and anyone looking to become stronger both inside and outside
              the gym.
            </p>

            <p className="max-w-2xl mt-4 text-base md:text-lg text-zinc-500 leading-relaxed">
              Our full story, coaching team, and gym philosophy will be
              featured here soon.
            </p>

            {/* Demo notice */}
            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-zinc-600">
                About Us
              </p>
              <p className="mt-2 text-sm text-zinc-500">
                Full gym history and coach profiles are not included in this
                demo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}