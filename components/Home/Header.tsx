"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ChevronRight, Code2 } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  // Handle scroll state for background changes
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Pricing", href: "/pricing" },
    { name: "Schedule", href: "/schedule" },
    { name: "About Us", href: "/about-us" },
  ]

  return (
    <>
      <header 
        className={`fixed top-0 z-[100] w-full transition-all duration-300 ${
          isScrolled || isOpen 
            ? "bg-black/95 backdrop-blur-md border-b border-white/10" 
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          
          {/* Logo & Prominent Credit Badge Stack */}
          <div className="flex items-center gap-4">
            <Link href="/" className="relative z-[110] group flex items-center gap-3 transition-transform duration-200 active:scale-95">
              {/* Emblem Icon */}
              <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-white/10 bg-zinc-900 flex items-center justify-center shrink-0 group-hover:border-white/30 transition-colors">
                <Image
                  src="/logo.jpg"
                  alt="Vietnam Top Team Logo"
                  fill
                  sizes="40px"
                  className="object-cover p-1 group-hover:scale-105 transition-transform duration-300"
                  priority
                />
              </div>

              {/* Typography */}
              <div className="flex flex-col justify-center leading-none select-none">
                <span className="text-white font-black text-base tracking-[0.2em] uppercase">
                  VIETNAM
                </span>
                <span className="text-zinc-500 font-bold text-[10px] tracking-[0.35em] uppercase group-hover:text-zinc-300 transition-colors">
                  TOP TEAM
                </span>
              </div>
            </Link>

            {/* HIGH-VISIBILITY DEV CREDIT BADGE */}
           
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                href={link.href} 
                className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/demo">
              <Button className="rounded-none bg-white text-black hover:bg-zinc-200 font-bold uppercase tracking-tighter text-[11px] px-6 h-9">
                Free Trial
              </Button>
            </Link>
          </nav>

          {/* Mobile Toggle Button */}
          <button 
            className="relative z-[110] md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </header>

      {/* Refined Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[90] bg-black transition-all duration-500 ease-in-out md:hidden ${
          isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <div className="flex flex-col h-full pt-32 pb-12 px-10">


          {/* Minimalist Link List */}
          <nav className="flex flex-col space-y-6">
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mb-2">Navigation</p>
            {navLinks.map((link, i) => (
              <Link 
                key={link.name}
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className={`group flex items-center justify-between border-b border-white/5 pb-5 transition-all duration-500 ${
                  isOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                }`}
                style={{ transitionDelay: `${i * 75}ms` }}
              >
                <span className="text-2xl font-black uppercase tracking-tighter text-white">
                  {link.name}
                </span>
                <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-white transition-colors" />
              </Link>
            ))}
          </nav>

          {/* Bottom Section - Pushed to the bottom */}
          <div className={`mt-auto space-y-8 transition-all duration-500 delay-300 ${
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}>
            <Link href="/demo">
            <Button 
              className="rounded-none bg-white text-black hover:bg-zinc-200 font-black uppercase tracking-tighter w-full py-7 text-lg"
            >
              Start Training
            </Button>
            </Link>
            <div className="grid grid-cols-2 gap-8 text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
            </div>
            
            <p className="text-zinc-700 text-center text-[9px] uppercase tracking-widest font-bold">
              Vietnam Top Team — Elite Combat Sports
            </p>
          </div>
        </div>
      </div>
    </>
  )
}