import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
export default function Hero() {
  return (
    // Height adjusted for mobile address bars (svh)
    <section className="relative min-h-[calc(100svh-73px)] w-full flex items-center justify-center overflow-hidden bg-black">
      
      {/* 1. Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/vtt3.jpg"
          alt="Vietnam Top Team MMA"
          fill
          className="object-cover opacity-50 md:opacity-40"
          priority
        />
        {/* Mobile: Bottom-up gradient | Desktop: Left-to-right gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent md:bg-gradient-to-r md:from-black md:via-black/80 md:to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-6 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6 md:space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start">

            {/* Typography scaled for mobile (4xl -> 8xl) */}
            <div className="space-y-2 md:space-y-4">
              <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-8xl font-black text-white leading-[0.95] md:leading-[0.9] uppercase tracking-tighter">
                VIETNAM <br />
                <span className="text-zinc-400 italic">TOP TEAM</span>
              </h1>
              <p className="text-zinc-400 text-base md:text-xl max-w-lg leading-relaxed mx-auto lg:mx-0">
                Experience Vietnam's best MMA, BJJ, and Muay Thai training. From beginners 
                to pro fighters, we provide the elite environment you need to excel.
              </p>
            </div>

            {/* Responsive Buttons: Stack on small phones, side-by-side on larger */}
            <div className="flex flex-col xs:flex-row gap-4 w-full sm:w-auto">
              <Link href="/demo">
                <Button size="lg" className="bg-white hover:bg-zinc-200 text-black font-bold h-14 px-8 rounded-none md:skew-x-[-12deg] w-full xs:w-auto">
                  <span className="md:skew-x-[12deg] flex items-center justify-center gap-2 text-base md:text-lg">
                    Free Trial <ChevronRight className="w-5 h-5" />
                  </span>
                </Button>
              </Link>
            
              
              <Button size="lg" variant="outline" className="border-white text-black hover:bg-zinc-200 hover:text-black font-bold h-14 px-8 rounded-none md:skew-x-[-12deg] w-full xs:w-auto">
                <span className="md:skew-x-[12deg] text-base md:text-lg">VIEW SCHEDULE</span>
              </Button>
            </div>
            
            {/* Quick Stats - Wrapped for mobile responsiveness */}
            <div className="pt-8 border-t border-white/20 grid grid-cols-3 gap-4 md:flex md:gap-8 w-full">
              <div className="text-center lg:text-left">
                <p className="text-xl md:text-2xl font-bold text-white leading-none">500+</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1 font-bold">Members</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-xl md:text-2xl font-bold text-white leading-none">10+</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1 font-bold">Coaches</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-xl md:text-2xl font-bold text-white leading-none">24/7</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1 font-bold">Access</p>
              </div>
            </div>
          </div>

          {/* Desktop Visual Element - Stays hidden on mobile to keep focus on the text/CTA */}
          <div className="hidden lg:block relative group">
             <div className="absolute -inset-1 bg-white rounded-none blur-md opacity-10 group-hover:opacity-20 transition duration-1000"></div>
          </div>
        </div>
      </div>
    </section>
  );
}