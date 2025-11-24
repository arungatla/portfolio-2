"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { usePathname } from "next/navigation";
import Image from "next/image";

const Navbar = () => {
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );

    // Animate nav items
    const navItems = document.querySelectorAll(".nav-item");
    tl.fromTo(
      navItems,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
      "-=0.4"
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed w-full top-0 z-50 bg-gradient-to-r from-black/70 via-purple-950/40 to-black/70 backdrop-blur-lg border-b border-white/5 py-4 px-6 md:px-12 shadow-lg shadow-purple-900/10"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center relative">
        <Link href="/" className="group flex items-center gap-2 relative">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg overflow-hidden relative">
            <span className="relative z-10">A</span>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white hover:from-purple-400 hover:to-blue-400 transition-all duration-300">
            Arun Gatla
          </span>
          <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
        </Link>

        <div className="hidden md:flex space-x-8 items-center">
          {["hero", "about", "projects", "skills", "contact"].map((section) => {
            const label =
              section === "hero"
                ? "Home"
                : section.charAt(0).toUpperCase() + section.slice(1);
            return (
              <Link
                key={section}
                href={`#${section}`}
                className={`nav-item relative text-lg text-white/90 hover:text-white transition-all duration-300 px-2 py-1 group`}
              >
                {label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
            );
          })}
        </div>

        <button className="md:hidden text-white hover:text-purple-400 transition-all duration-300 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full"></div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6 relative z-10"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
