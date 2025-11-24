"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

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

    // Animate content
    gsap.fromTo(
      contentRef.current,
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        delay: 0.3,
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
        },
      }
    );

    // Animate image
    gsap.fromTo(
      imageRef.current,
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        delay: 0.5,
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 80%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-6 md:px-12 bg-gradient-to-b from-gray-900 to-black"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={headingRef}
          className="text-4xl md:text-5xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500"
        >
          About Me
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div ref={contentRef} className="order-2 md:order-1">
            <h3 className="text-2xl font-bold mb-4 text-white">
              Full Stack Developer
            </h3>
            <p className="text-gray-300 mb-6">
              Full Stack Developer with 4+ years of hands‑on experience building
              scalable and high‑performance web applications using Angular,
              React.js, Python, and Node.js. Skilled in RESTful API development,
              UI engineering, and deploying applications on AWS (EC2, S3,
              Lambda).
            </p>
            <p className="text-gray-300 mb-6">
              Strong knowledge of distributed system design, performance
              optimization, and cloud‑based architectures. Proven track record
              collaborating with architects and product teams in Agile
              environments to deliver reliable and secure enterprise solutions.
            </p>
            <div className="mt-8">
              <h3 className="text-2xl font-bold mb-4 text-white">
                Experience & Education
              </h3>
              <div className="space-y-4">
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <h4 className="text-xl font-bold text-purple-400 mb-1">
                    Software Engineer
                  </h4>
                  <p className="text-gray-300 font-medium">Chubb</p>
                  <p className="text-gray-400 text-sm">March 2025 - Present</p>
                  <p className="text-gray-300 mt-2">
                    Developing secure and scalable full‑stack applications using
                    Angular, React.js, Python, and Node.js. Implementing RESTful
                    APIs and backend services for enterprise platforms.
                  </p>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <h4 className="text-xl font-bold text-purple-400 mb-1">
                    Software Engineer
                  </h4>
                  <p className="text-gray-300 font-medium">Accenture</p>
                  <p className="text-gray-400 text-sm">
                    October 2021 - February 2025
                  </p>
                  <p className="text-gray-300 mt-2">
                    Built scalable applications using Angular, React.js, Node.js,
                    Flask, and FastAPI. Deployed applications on AWS EC2 and S3
                    ensuring reliability and scalability.
                  </p>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <h4 className="text-xl font-bold text-purple-400 mb-1">
                    B.Tech — Computer Science Engineering
                  </h4>
                  <p className="text-gray-300 font-medium">
                    MLR Institute of Technology
                  </p>
                  <p className="text-gray-400 text-sm">2021</p>
                  <p className="text-gray-300 mt-2">
                    CGPA 7.9/10
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div
            ref={imageRef}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full opacity-20 blur-2xl animate-pulse" />
              <div className="absolute inset-4 bg-gray-900 rounded-full z-10" />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="text-8xl">👨‍💻</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
