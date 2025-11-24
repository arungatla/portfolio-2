"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, Project } from "../data/projects";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  useEffect(() => {
    // Animate heading
    gsap.fromTo(
      headingRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
        },
      }
    );

    // Animate each project card
    projectRefs.current.forEach((project, index) => {
      gsap.fromTo(
        project,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: index * 0.2,
          scrollTrigger: {
            trigger: project,
            start: "top 85%",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 px-6 md:px-12 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={headingRef}
          className="text-4xl md:text-5xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500"
        >
          Featured Projects
        </h2>

        <div className="flex justify-center items-center py-20">
          <div
            ref={(el) => (projectRefs.current[0] = el)}
            className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800 p-10 text-center max-w-2xl w-full"
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Coming Soon...
            </h3>
            <p className="text-gray-300 text-lg mb-8">
              I'm currently working on showcasing my latest projects. Check back
              soon to see my work in Angular, React, Python (Flask, FastAPI),
              and more.
            </p>
            <div className="flex justify-center">
              <a
                href="https://github.com/arungatla"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-white font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
              >
                <FaGithub size={18} />
                <span>View GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
