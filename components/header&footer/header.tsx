"use client"

import { useEffect } from "react";
import Link from 'next/link';
import { Button } from '../ui/button';
import { Clapperboard, ScanLine, Sun, Moon } from "lucide-react";

export const Header = () => {
  useEffect(() => {
    if (window.localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const setTheme = (theme: "light" | "dark") => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("theme", theme);
  };

  return (
    <header className="flex h-16 w-full items-center justify-between px-4 sm:px-8 lg:px-28 dark:bg-[#0A0A0A]">
        <div className="flex h-fit w-fit items-center">
          <Link href="/">
            <Button aria-label="Box Office home" className="mr-2 h-9.5 w-9.5 bg-[#9F0712] text-white">
              <Clapperboard className="h-5.5! w-5.5!" />
            </Button>
          </Link>
          <div className="flex items-center text-xl font-black tracking-[-0.6px] text-[#0A0A0A] sm:text-2xl dark:text-[#E7E5E4]">
            Box
            <span className="ml-1.25 text-[#171717] dark:text-[#E7E5E4]">Office</span>
          </div>
        </div>

        <div className="flex h-fit w-fit items-center gap-1 sm:gap-4">
          <p className="hidden items-center text-sm leading-4.5 text-[#171717] sm:flex dark:text-[#E7E5E4]">
            Now showing
          </p>
          
          <Link href="/scan">
            <Button aria-label="Scan ticket" variant="ghost" className="h-8 w-8 p-2 text-[#171717] dark:text-white">
              <ScanLine />
            </Button>
          </Link>
          
          <Button
            aria-label="Switch to dark mode"
            onClick={() => setTheme("dark")}
            variant="ghost"
            className="h-8 w-8 p-2 text-[#171717] hover:bg-[#F5F5F4] dark:hidden"
          >
            <Moon />
          </Button>
        
          <Button
            aria-label="Switch to light mode"
            onClick={() => setTheme("light")}
            variant="ghost"
            className="hidden h-8 w-8 p-2 text-[#E7E5E4] hover:bg-[#262626] dark:flex"
          >
            <Sun />
          </Button>
          
        </div>
        
      </header>
  )
}

