import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Mail } from "lucide-react"

export default function Footer() {
  const currentYear = 2027

  return (
    <footer className="w-full bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Hanoi's premier destination for mixed martial arts, Brazilian Jiu-Jitsu, and Muay Thai
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white text-xs font-black uppercase tracking-[0.2em]">Navigation</h4>
            <nav className="flex flex-col space-y-4">
              {["Home", "Pricing", "Schedule", "About Us"].map((item) => (
                <Link 
                  key={item} 
                  href={item === "Home" ? "/" : `/${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-zinc-400 hover:text-white text-sm font-bold uppercase tracking-wider transition-colors w-fit"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact & Location */}
          <div className="space-y-6">
            <h4 className="text-white text-xs font-black uppercase tracking-[0.2em]">Headquarters</h4>
            <div className="flex flex-col space-y-4 text-zinc-400 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-zinc-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  153 P. Đội Cấn, Ngọc Hồ, Ba Đình<br />
                  Hanoi, Vietnam
                </p>
              </div>
              <div className="flex items-center gap-3 hover:text-white transition-colors w-fit cursor-pointer">
                <Phone className="w-5 h-5 text-zinc-600 shrink-0" />
                <p>+84 96 810 4009</p>
              </div>
              <div className="flex items-center gap-3 hover:text-white transition-colors w-fit cursor-pointer">
                <Mail className="w-5 h-5 text-zinc-600 shrink-0" />
                <p>vietnamtopteam.vtt@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Column 4: Location Map & Socials */}
          <div className="space-y-6">
            <h4 className="text-white text-xs font-black uppercase tracking-[0.2em]">Find Us</h4>
            
            {/* Embedded Google Map with Dark Aesthetic Styling */}
            <div className="relative w-full h-36 border border-white/10 overflow-hidden group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14895.770879792897!2d105.80743288715819!3d21.034977799999993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135abdab53a70f1%3A0x81bf7ae755eb47e8!2sVietnam%20Top%20Team%20MMA%20Academy!5e0!3m2!1sen!2s!4v1787639267932!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="invert opacity-70 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              <Link href="https://www.instagram.com/vietnamtopteamhq/" className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-black hover:bg-white transition-all">
                <InstagramIcon className="w-5 h-5" />
              </Link>
              <Link href="https://www.facebook.com/vietnamtopteam.mma.academy" className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-black hover:bg-white transition-all">
                <FacebookIcon className="w-5 h-5" />
              </Link>
              <Link href="https://www.youtube.com/@VietnamTopTeam" className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-black hover:bg-white transition-all">
                <YoutubeIcon className="w-5 h-5" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest">
            &copy; {currentYear} Vietnam Top Team. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-zinc-600 text-xs font-bold uppercase tracking-widest">
            <Link href="/privacy" className="hover:text-zinc-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-zinc-400 transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  )
}

// --- Custom Minimal SVG Icons ---

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  )
}