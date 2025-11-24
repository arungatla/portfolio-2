"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "../data/skills";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3,
  FaGithub,
  FaDocker,
  FaAws,
  FaFigma,
  FaPython,
  FaAngular,
  FaServer,
  FaSitemap,
  FaTachometerAlt,
  FaNetworkWired,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiDjango,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiGraphql,
  SiMysql,
  SiRedis,
} from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

const getIconComponent = (iconName: string) => {
  const iconMap: Record<string, React.ReactNode> = {
    react: <FaReact className="text-blue-400" size={40} />,
    angular: <FaAngular className="text-red-500" size={40} />,
    nextjs: <SiNextdotjs className="text-white" size={40} />,
    typescript: <SiTypescript className="text-blue-500" size={40} />,
    javascript: <SiJavascript className="text-yellow-400" size={40} />,
    html5: <FaHtml5 className="text-orange-500" size={40} />,
    css3: <FaCss3 className="text-blue-500" size={40} />,
    tailwindcss: <SiTailwindcss className="text-cyan-400" size={40} />,
    gsap: <div className="text-green-400 font-bold text-2xl">GSAP</div>,
    nodejs: <FaNodeJs className="text-green-500" size={40} />,
    express: <SiExpress className="text-white" size={40} />,
    python: <FaPython className="text-blue-500" size={40} />,
    django: <SiDjango className="text-green-600" size={40} />,
    mongodb: <SiMongodb className="text-green-500" size={40} />,
    postgresql: <SiPostgresql className="text-blue-400" size={40} />,
    firebase: <SiFirebase className="text-yellow-500" size={40} />,
    git: <FaGithub className="text-white" size={40} />,
    docker: <FaDocker className="text-blue-400" size={40} />,
    aws: <FaAws className="text-yellow-500" size={40} />,
    figma: <FaFigma className="text-purple-400" size={40} />,
    api: <FaNetworkWired className="text-gray-400" size={40} />,
    graphql: <SiGraphql className="text-pink-500" size={40} />,
    mysql: <SiMysql className="text-blue-500" size={40} />,
    redis: <SiRedis className="text-red-500" size={40} />,
    system: <FaServer className="text-gray-400" size={40} />,
    architecture: <FaSitemap className="text-gray-400" size={40} />,
    performance: <FaTachometerAlt className="text-yellow-500" size={40} />,
  };

  return iconMap[iconName] || <div>{iconName}</div>;
};

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({
    frontend: null,
    backend: null,
    database: null,
    tools: null,
  });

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

    // Animate each category
    Object.values(categoryRefs.current).forEach((category, index) => {
      if (category) {
        gsap.fromTo(
          category,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.2,
            scrollTrigger: {
              trigger: category,
              start: "top 85%",
            },
          }
        );

        // Animate skill items within each category
        const skillItems = category.querySelectorAll(".skill-item");
        gsap.fromTo(
          skillItems,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            delay: index * 0.2 + 0.3,
            scrollTrigger: {
              trigger: category,
              start: "top 85%",
            },
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Group skills by category
  const skillsByCategory = skills.reduce<Record<string, typeof skills>>(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    },
    {}
  );

  const categoryTitles: Record<string, string> = {
    frontend: "Frontend Development",
    backend: "Backend Development",
    database: "Database",
    tools: "Tools & Technologies",
    other: "Other Skills",
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 px-6 md:px-12 bg-gradient-to-b from-black to-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={headingRef}
          className="text-4xl md:text-5xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500"
        >
          My Skills
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {Object.entries(skillsByCategory).map(
            ([category, categorySkills]) => (
              <div
                key={category}
                ref={(el) => { categoryRefs.current[category] = el; }}
                className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 hover:border-purple-500/30 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold mb-6 text-white">
                  {categoryTitles[category]}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                  {categorySkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="skill-item flex flex-col items-center justify-center p-4 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-all duration-300 hover:transform hover:scale-105"
                    >
                      <div className="mb-3">{getIconComponent(skill.icon)}</div>
                      <p className="text-center text-gray-300">{skill.name}</p>
                      <div className="mt-2 w-full bg-gray-700 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-blue-500 h-1.5 rounded-full"
                          style={{ width: `${(skill.level / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
