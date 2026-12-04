import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Home/Footer";
import Navbar from "@/components/Home/Header";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vietnam Top Team | Elite MMA & Martial Arts",
  description: "Hanoi's premier destination for MMA, Muay Thai, and BJJ.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("dark", "font-sans", geist.variable)}>
      <body className={`${inter.className} bg-black text-white antialiased`}>
        {/* The Wrapper */}
        <div className="flex flex-col min-h-screen">
          
         

          {/* Main content expands to push footer down */}
          <main className="flex-grow"> 
            <Navbar/>           
            {children}
            <Footer/>
          </main>

    
          
        </div>
      </body>
    </html>
  );
}