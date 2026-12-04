import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
export default function VisionSection() {
  const highlights = [
    "World-Class Coaching Staff",
    "Professional & Scientific Environment",
    "All Ages & Skill Levels Welcome",
    "Self-Defense & Personal Growth",
  ];

  return (
    <section className="bg-black py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT SIDE: Image with Decorative Elements (Moved from Right) */}
          <div className="relative group order-2 lg:order-1">
            {/* Background Decorative "VTT" Text - Moved to top-left */}
            <div className="absolute -top-10 -left-10 text-[180px] font-black text-white/[0.03] select-none leading-none z-0">
              VTT
            </div>
            
            {/* Main Image Container */}
            <div className="relative z-10 p-2 border border-white/10 bg-zinc-900 shadow-2xl skew-x-[2deg] transition-transform duration-500 group-hover:skew-x-0">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image 
                  src="/vtt4.jpg" 
                  alt="Vietnam Top Team Coaching"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Content (Moved from Left) */}
          <div className="space-y-10 order-1 lg:order-2 animate-in fade-in slide-in-from-right duration-1000">
            
            {/* The Quote */}
            <div className="space-y-4">
              <blockquote className="border-l-4 border-white pl-6">
                <p className="text-2xl md:text-3xl font-black italic text-white leading-tight uppercase tracking-tighter">
                  "I am just a boy who had a dream and I ran for it!"
                </p>
                <cite className="block mt-4 text-zinc-400 text-sm font-bold uppercase tracking-widest not-italic">
                  — Lyoto "The Dragon" Machida
                </cite>
              </blockquote>
            </div>

            {/* The Mission */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
                OUR MISSION IS <br />
                <span className="text-zinc-500 italic">LIMITLESS GROWTH.</span>
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">
                At Vietnam Top Team, we dream of a thriving martial arts community in Vietnam. 
                Led by national, SEA Games, and World Champions, we provide a scientific 
                and modern environment to sharpen your skills.
              </p>
            </div>

            {/* Bullet Points */}
            <ul className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                  <span className="text-sm font-bold uppercase tracking-wide">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Link href="/about-us" className="group">
              <Button className="rounded-none bg-white text-black hover:bg-zinc-200 font-black uppercase tracking-widest px-10 h-14">
              
                LEARN MORE ABOUT US
             
              </Button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}