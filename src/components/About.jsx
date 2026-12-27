import React from "react";
import { GoArrowUpRight } from "react-icons/go";

const About = () => {
  return (
    <section
      id="about"
      className="w-full min-h-screen bg-white text-black px-6 md:px-16 lg:px-24 py-20 lg:py-28 flex flex-col justify-center"
    >
      {/* Top Section Label */}
      <div className="mb-10 lg:mb-14 flex items-center gap-4">
        <span className="w-10 h-0.5 bg-black" />
        <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-gray-500 font-medium">
          About Me
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="w-full flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-16">
        {/* Left Column: Bold Editorial Statement + Bio */}
        <div className="w-full lg:w-[60%] flex flex-col gap-8">
          <h2 className="font-['Montserrat',sans-serif] font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
            Designing bold brand identities & crafting clean, interactive web experiences.
          </h2>

          {/* Indented Editorial Paragraph matching your Hero style */}
          <p className="indent-12 md:indent-16 text-base sm:text-lg text-gray-700 leading-relaxed text-justify">
            I’m Soumyaranjan, a multidisciplinary designer and frontend developer focused on bridging visual brand storytelling with modern web engineering. From geometric logo systems and typography to responsive React interfaces, I build digital products that feel intentional, minimal, and memorable.
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group py-3.5 px-7 bg-black text-white rounded-full flex items-center gap-2 text-sm sm:text-base font-medium hover:bg-gray-800 transition-colors"
            >
              <span>Explore Projects</span>
              <GoArrowUpRight className="text-xl transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-7 border border-black text-black rounded-full text-sm sm:text-base font-medium hover:bg-black hover:text-white transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Right Column: Key Highlights / Stats & Focus Areas */}
        <div className="w-full lg:w-[35%] flex flex-col gap-6 border-t lg:border-t-0 lg:border-l border-gray-200 pt-8 lg:pt-2 lg:pl-12">
          {/* Stat Cards */}
          <div className="grid grid-cols-2 gap-6 pb-6 border-b border-gray-200">
            <div>
              <h3 className="font-['Montserrat',sans-serif] font-bold text-3xl sm:text-4xl text-black">
                02+
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Years of Creative & Dev Experience
              </p>
            </div>

            <div>
              <h3 className="font-['Montserrat',sans-serif] font-bold text-3xl sm:text-4xl text-black">
                20+
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Brand & Web Projects Delivered
              </p>
            </div>
          </div>

          {/* Core Disciplines */}
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold">
              What I Do
            </p>
            <ul className="flex flex-col gap-2.5 text-sm sm:text-base font-medium text-black">
              <li className="flex items-center justify-between py-2 border-b border-gray-100">
                <span>Brand Identity & Monogram Design</span>
                <span className="text-gray-400 text-xs">01</span>
              </li>
              <li className="flex items-center justify-between py-2 border-b border-gray-100">
                <span>UI/UX & Interactive Web Design</span>
                <span className="text-gray-400 text-xs">02</span>
              </li>
              <li className="flex items-center justify-between py-2 border-b border-gray-100">
                <span>Frontend Development (React & Tailwind)</span>
                <span className="text-gray-400 text-xs">03</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
