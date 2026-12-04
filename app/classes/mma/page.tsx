import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export default function MMAPage() {
  return (
    <main className="bg-black text-white min-h-screen pt-20">
      
      {/* 1. CLASS HERO SECTION */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <div className="flex justify-center mb-4">
            <Image src="/VTTlogo.png" alt="VTT" width={80} height={30} className="brightness-0 invert opacity-50" />
          </div>
          <h1 className="text-7xl md:text-9xl font-black uppercase tracking-[ -0.05em] leading-none">
            MMA
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl leading-relaxed font-medium uppercase tracking-wide">
            Our MMA program is designed to cater to athletes at all levels, from complete beginners to seasoned professionals. Led by Vietnam's best champions, we provide the perfect environment to sharpen your skills.
          </p>
          <Link href="/schedule" className="inline-block group">
            <span className="text-xs font-black uppercase tracking-[0.4em] border-b-2 border-white pb-2 group-hover:text-zinc-400 group-hover:border-zinc-400 transition-all">
              See Schedule
            </span>
          </Link>
        </div>
      </section>

      {/* 2. ALTERNATING CONTENT SECTIONS */}
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        
        {/* Section: Beginners (Image Left) */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-video lg:aspect-square overflow-hidden border border-white/10">
            <Image src="/Topteam1.jpg" alt="MMA Beginners" fill className="object-cover contrast-125" />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic">
              MMA for <span className="text-zinc-500">Beginners</span>
            </h2>
            <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs">Tuesdays & Thursdays • 8:30 AM - 9:30 AM</p>
            <p className="text-zinc-300 leading-relaxed text-lg">
              Perfect for newcomers, this class focuses on the fundamentals of striking, wrestling, and the ground game specifically for MMA. It’s a safe, supportive, and high-intensity introduction to the sport.
            </p>
          </div>
        </div>

        {/* Section: Advanced (Image Right) */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic text-right lg:text-left">
              Advanced <span className="text-zinc-500">MMA</span>
            </h2>
            <div className="space-y-4">
              {[
                { label: "MMA Grappling", desc: "Techniques, submissions, and ground control." },
                { label: "MMA Sparring", desc: "Live-action drills focusing on timing and strategy." },
                { label: "Wall Work", desc: "Clinch, takedown defense, and cage control." },
                { label: "Wrestling for MMA", desc: "Adapting classical wrestling for the octagon." }
              ].map((item) => (
                <div key={item.label} className="border-l-2 border-white/20 pl-6 hover:border-white transition-colors">
                  <h4 className="font-black uppercase tracking-tight text-white">{item.label}</h4>
                  <p className="text-zinc-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-video lg:aspect-square overflow-hidden border border-white/10 order-1 lg:order-2">
            <Image src="/Topteam2.jpg" alt="Advanced MMA" fill className="object-cover contrast-125" />
          </div>
        </div>

        {/* Section: Coaches (Image Left) */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-video lg:aspect-square overflow-hidden border border-white/10">
            <Image src="/Topteam3.jpg" alt="VTT Coaches" fill className="object-cover contrast-125" />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic">
              Meet Our <span className="text-zinc-500">Champions</span>
            </h2>
            <p className="text-zinc-300 leading-relaxed">
              Our classes are led by National Champions and SEA Games medalists. With decades of experience in high-level competition, our coaching staff brings a technical and scientific approach to every session.
            </p>
            <Button className="rounded-none bg-white text-black font-black uppercase tracking-widest px-8">
              Full Coach Roster
            </Button>
          </div>
        </div>

        {/* Section: Privates (Image Right) */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic text-right lg:text-left">
              Private <span className="text-zinc-500">Training</span>
            </h2>
            <p className="text-zinc-300 leading-relaxed text-right lg:text-left">
              Looking for a specialized edge or preparing for a fight? Our one-on-one sessions provide personalized feedback and intensive drill work tailored specifically to your goals and skill level.
            </p>
            <div className="flex justify-end lg:justify-start">
               <Link href="mailto:info@vietnamtopteam.com" className="text-white font-black uppercase tracking-widest text-sm flex items-center gap-2 group">
                 Book a Session <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </Link>
            </div>
          </div>
          <div className="relative aspect-video lg:aspect-square overflow-hidden border border-white/10 order-1 lg:order-2">
            <Image src="/Topteam4.jpg" alt="Private MMA Training" fill className="object-cover contrast-125" />
          </div>
        </div>

      </div>

      {/* 3. FINAL CALL TO ACTION */}
      <section className="py-32 bg-zinc-900/50 border-t border-white/5 text-center">
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8">READY TO <span className="italic text-zinc-600">TRAIN?</span></h2>
        <Button size="lg" className="rounded-none bg-white text-black hover:bg-zinc-200 font-black uppercase tracking-[0.2em] px-12 py-8 text-xl">
           Start Your Free Trial
        </Button>
      </section>

    </main>
  );
}