"use client";

import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    // Initial setup
    gsap.set([cursor, follower], {
      xPercent: -50,
      yPercent: -50,
      opacity: 0,
    });

    // Fade in cursor after a short delay
    gsap.to([cursor, follower], {
      opacity: 1,
      duration: 0.8,
      delay: 0.3,
      stagger: 0.1,
    });

    // Mouse move handler with smooth animation
    const moveHandler = (e: MouseEvent) => {
      // Main cursor follows immediately
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power1.out",
      });

      // Follower has a slight delay for trailing effect
      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    // Click animation
    const clickHandler = () => {
      setIsClicking(true);

      // Pulse animation on click
      gsap.to(cursor, {
        scale: 0.8,
        duration: 0.15,
        ease: "power2.out",
        onComplete: () => {
          gsap.to(cursor, {
            scale: isHovering ? 1.5 : 1,
            duration: 0.15,
            ease: "power2.out",
          });
        },
      });

      gsap.to(follower, {
        scale: 0.8,
        duration: 0.15,
        ease: "power2.out",
        onComplete: () => {
          gsap.to(follower, {
            scale: isHovering ? 2 : 1,
            duration: 0.15,
            ease: "power2.out",
          });
        },
      });

      setTimeout(() => setIsClicking(false), 300);
    };

    // Interactive elements hover effect
    const handleMouseEnter = () => {
      setIsHovering(true);
      gsap.to(cursor, {
        scale: 1.5,
        duration: 0.3,
        backgroundColor: "rgba(168, 85, 247, 0.2)",
        borderColor: "rgba(168, 85, 247, 0.8)",
        borderWidth: 2,
      });
      gsap.to(follower, {
        scale: 2,
        duration: 0.3,
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderColor: "rgba(59, 130, 246, 0.4)",
      });
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      gsap.to(cursor, {
        scale: 1,
        duration: 0.3,
        backgroundColor: "rgba(168, 85, 247, 0.5)",
        borderWidth: 0,
      });
      gsap.to(follower, {
        scale: 1,
        duration: 0.3,
        backgroundColor: "rgba(59, 130, 246, 0.3)",
        borderWidth: 0,
      });
    };

    // Add event listeners
    window.addEventListener("mousemove", moveHandler);
    window.addEventListener("mousedown", clickHandler);

    // Find all interactive elements
    const interactiveElements = document.querySelectorAll(
      "a, button, .interactive, input, textarea, select, [role=button]"
    );

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", moveHandler);
      window.removeEventListener("mousedown", clickHandler);

      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [isHovering]);

  return (
    <>
      <div ref={cursorRef} className="cursor"></div>
      <div ref={followerRef} className="cursor-follower"></div>
    </>
  );
};

export default CustomCursor;
