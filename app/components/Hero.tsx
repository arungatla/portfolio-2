"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub, FaLinkedin, FaTwitter, FaArrowDown } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  // State for parallax effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // State for random elements to prevent hydration mismatch
  const [backgroundElements, setBackgroundElements] = useState<Array<{
    id: number;
    size: number;
    xPos: number;
    yPos: number;
    duration: number;
    delay: number;
    hue: number;
    scale: number;
  }>>([]);

  const [particles, setParticles] = useState<Array<{
    id: number;
    size: number;
    xPos: number;
    yPos: number;
    duration: number;
    opacity: number;
  }>>([]);

  useEffect(() => {
    // Generate random elements on client side only
    setBackgroundElements(
      [...Array(15)].map((_, i) => ({
        id: i,
        size: Math.random() * 300 + 100,
        xPos: Math.random() * 100,
        yPos: Math.random() * 100,
        duration: Math.random() * 20 + 20,
        delay: Math.random() * 5,
        hue: Math.floor(Math.random() * 60) + 240,
        scale: Math.random() * 1.5 + 0.8,
      }))
    );

    setParticles(
      [...Array(30)].map((_, i) => ({
        id: i,
        size: Math.random() * 4 + 1,
        xPos: Math.random() * 100,
        yPos: Math.random() * 100,
        duration: Math.random() * 30 + 10,
        opacity: Math.random() * 0.5 + 0.3,
      }))
    );

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Main animation sequence
    tl.fromTo(
      headingRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 }
    )
      .fromTo(
        subheadingRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.4"
      )
      .fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        "-=0.2"
      )
      .fromTo(
        socialRef.current ? Array.from(socialRef.current.children) : [],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.1 },
        "-=0.3"
      )
      .fromTo(
        avatarRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "elastic.out(1, 0.5)" },
        "-=1.5"
      )
      .fromTo(
        scrollIndicatorRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.5 }
      );

    // Scroll indicator bounce animation
    gsap.to(scrollIndicatorRef.current, {
      y: 10,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    // Mouse move event for parallax effect
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      // Calculate mouse position as percentage of window
      const xPos = (clientX / windowWidth - 0.5) * 2; // -1 to 1
      const yPos = (clientY / windowHeight - 0.5) * 2; // -1 to 1

      setMousePosition({ x: xPos, y: yPos });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      tl.kill();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden py-20"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black to-blue-900/30 z-0">
        {/* Mesh grid overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.15) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {backgroundElements.map((el) => (
          <div
            key={el.id}
            className="absolute rounded-full"
            style={{
              width: `${el.size}px`,
              height: `${el.size}px`,
              left: `${el.xPos}%`,
              top: `${el.yPos}%`,
              background: `radial-gradient(circle at center, hsla(${el.hue}, 100%, 70%, 0.1), hsla(${el.hue - 30
                }, 100%, 50%, 0.03))`,
              filter: "blur(50px)",
              transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20
                }px) scale(${el.scale})`,
              animation: `float ${el.duration}s ${el.delay}s infinite ease-in-out`,
              transition: "transform 0.2s ease-out",
            }}
          />
        ))}
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 z-0 opacity-30">
        {particles.map((p) => (
          <div
            key={`particle-${p.id}`}
            className="absolute rounded-full bg-white"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: `${p.xPos}%`,
              top: `${p.yPos}%`,
              opacity: p.opacity,
              animation: `float ${p.duration}s infinite linear, pulse 3s infinite ease-in-out`,
            }}
          />
        ))}
      </div>

      <div
        ref={heroRef}
        className="container mx-auto px-6 md:px-12 z-10 text-center md:text-left"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl mx-auto md:mx-0">
            <h1
              ref={headingRef}
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-500"
            >
              Hi, I'm Arun Gatla
            </h1>
            <p
              ref={subheadingRef}
              className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed"
            >
              Full Stack Developer with strong expertise in Python backend
              development using Flask and FastAPI
            </p>
            <div
              ref={ctaRef}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-10"
            >
              <a
                href="/resume.pdf"
                download
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-white font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_15px_rgba(124,58,237,0.5)] shadow-lg"
              >
                Download Resume
              </a>
              <Link
                href="/projects"
                className="px-8 py-3 border border-purple-500 rounded-full text-white font-medium hover:bg-purple-500/10 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_15px_rgba(124,58,237,0.3)]"
              >
                View My Work
              </Link>
            </div>
            <div
              ref={socialRef}
              className="flex gap-6 justify-center md:justify-start"
            >
              <a
                href="https://github.com/arungatla"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110 hover:shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                aria-label="GitHub Profile"
              >
                <FaGithub size={24} />
              </a>
              <a
                href="https://linkedin.com/in/arungatla"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110 hover:shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={24} />
              </a>
              <a
                href="https://twitter.com/arungatla"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110 hover:shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                aria-label="Twitter Profile"
              >
                <FaTwitter size={24} />
              </a>
            </div>
          </div>

          {/* 3D Avatar Section - Visible on all screens but styled differently */}
          <div className="block relative mt-8 md:mt-0" ref={avatarRef}>
            <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 mx-auto relative">
              {/* Outer glow */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full opacity-20 blur-2xl animate-pulse"
                style={{
                  transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10
                    }px)`,
                  transition: "transform 0.1s ease-out",
                }}
              />

              {/* Inner circle */}
              <div
                className="absolute inset-4 bg-gray-900 rounded-full z-10"
                style={{
                  boxShadow: "inset 0 0 30px rgba(124, 58, 237, 0.3)",
                  transform: `translate(${mousePosition.x * 5}px, ${mousePosition.y * 5
                    }px)`,
                  transition: "transform 0.15s ease-out",
                }}
              />

              {/* 3D Developer Avatar */}
              <div
                className="absolute inset-0 flex items-center justify-center z-20"
                style={{
                  transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * 15
                    }px)`,
                  transition: "transform 0.2s ease-out",
                }}
              >
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56">
                  {/* 3D Developer Model */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      width="100%"
                      height="100%"
                      viewBox="0 0 200 200"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Head */}
                      <circle
                        cx="100"
                        cy="70"
                        r="40"
                        fill="url(#headGradient)"
                      />

                      {/* Body */}
                      <path
                        d="M60 120C60 109 80 100 100 100C120 100 140 109 140 120V160C140 171 120 180 100 180C80 180 60 171 60 160V120Z"
                        fill="url(#bodyGradient)"
                      />

                      {/* Laptop */}
                      <rect
                        x="70"
                        y="130"
                        width="60"
                        height="40"
                        rx="5"
                        fill="#333"
                      />
                      <rect
                        x="75"
                        y="135"
                        width="50"
                        height="30"
                        rx="2"
                        fill="#8B5CF6"
                        opacity="0.7"
                      />

                      {/* Code on Screen */}
                      <path
                        d="M80 145H95M80 150H90M80 155H93"
                        stroke="white"
                        strokeWidth="1"
                      />

                      {/* Glasses */}
                      <rect
                        x="75"
                        y="65"
                        width="50"
                        height="10"
                        rx="5"
                        fill="#333"
                      />

                      {/* Gradients */}
                      <defs>
                        <linearGradient
                          id="headGradient"
                          x1="60"
                          y1="30"
                          x2="140"
                          y2="110"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#EC4899" />
                          <stop offset="1" stopColor="#8B5CF6" />
                        </linearGradient>
                        <linearGradient
                          id="bodyGradient"
                          x1="60"
                          y1="100"
                          x2="140"
                          y2="180"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#8B5CF6" />
                          <stop offset="1" stopColor="#3B82F6" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>

                  {/* Floating code elements */}
                  <div className="absolute -top-4 -left-4 text-purple-400 opacity-70 animate-float-slow text-xs md:text-sm font-mono">
                    {"<React />"}
                  </div>
                  <div className="absolute top-1/4 -right-8 text-blue-400 opacity-70 animate-float-medium text-xs md:text-sm font-mono">
                    {"def python():"}
                  </div>
                  <div className="absolute -bottom-2 left-1/4 text-green-400 opacity-70 animate-float-fast text-xs md:text-sm font-mono">
                    {"async/await"}
                  </div>
                </div>
              </div>

              {/* Orbiting elements */}
              <div className="absolute inset-0 z-10">
                <div
                  className="absolute w-6 h-6 rounded-full bg-purple-500/30 blur-sm"
                  style={{
                    top: "15%",
                    left: "10%",
                    animation: "orbit 8s linear infinite",
                    boxShadow: "0 0 10px rgba(124, 58, 237, 0.5)",
                  }}
                />
                <div
                  className="absolute w-4 h-4 rounded-full bg-blue-500/30 blur-sm"
                  style={{
                    bottom: "20%",
                    right: "15%",
                    animation: "orbit 12s linear infinite reverse",
                    boxShadow: "0 0 10px rgba(59, 130, 246, 0.5)",
                  }}
                />
                <div
                  className="absolute w-3 h-3 rounded-full bg-pink-500/30 blur-sm"
                  style={{
                    top: "30%",
                    right: "10%",
                    animation: "orbit 10s linear infinite",
                    boxShadow: "0 0 10px rgba(236, 72, 153, 0.5)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-gray-400 text-sm mb-2">Scroll Down</span>
          <FaArrowDown className="text-gray-400 animate-bounce" />
        </div>
      </div>
    </div>
  );
};

// Add global animations
const globalStyles = `
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

@keyframes pulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.8; }
}

@keyframes orbit {
  0% { transform: rotate(0deg) translateX(100px) rotate(0deg); }
  100% { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
}

@keyframes float-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes float-medium {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

@keyframes float-fast {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
`;

// Add the global styles to the component
const HeroWithStyles = () => (
  <>
    <style jsx global>
      {globalStyles}
    </style>
    <Hero />
  </>
);

export default HeroWithStyles;
