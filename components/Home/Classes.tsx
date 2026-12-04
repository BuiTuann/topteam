import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const classes = [
  { title: "MMA", image: "/mma.jpg", href: "/schedule" },
  { title: "Muay Thai", image: "/muay-thai.jpg", href: "/schedule" },
  { title: "Boxing", image: "/boxing.jpg", href: "/schedule" },
  { title: "BJJ", image: "/bjj.jpg", href: "/schedule" },
  { title: "Wrestling", image: "/wrestling.jpg", href: "/schedule" },
  { title: "S&C", image: "/strength.jpg", href: "/schedule" },
  { title: "Judo & BJJ Kid", image: "/judo.jpg", href: "/schedule" }
];

export default function ClassesGrid() {
  return (
    <section className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
            DISCOVER OUR <span className="text-zinc-500 italic">CLASSES</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed uppercase tracking-wide font-medium">
            At Vietnam Top Team, there are no limits to what you can accomplish. 
            From beginners to professionals, we have the elite environment for every level.
          </p>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {classes.map((item) => (
            <Link 
              key={item.title} 
              href={item.href}
              className="group relative aspect-[4/5] overflow-hidden bg-zinc-900 border border-white/5"
            >
              {/* Image with Grayscale to Color Transition */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 opacity-60 group-hover:opacity-100"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

              {/* Text Label */}
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter group-hover:italic transition-all">
                  {item.title}
                </h3>
                <div className="h-1 w-0 group-hover:w-full bg-white transition-all duration-300" />
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-16 text-center">
        <Link href="/schedule">
          <Button 
            variant="link" 
            className="text-white font-black uppercase tracking-[0.3em] text-xs hover:text-zinc-400 transition-colors underline underline-offset-8 decoration-2"
          >
            Explore All Programs
          </Button>
        </Link>
        </div>

      </div>
    </section>
  );
}