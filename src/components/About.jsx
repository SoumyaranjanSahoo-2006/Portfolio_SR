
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

        {/* Left Column */}
        <div className="w-full lg:w-[60%] flex flex-col gap-8">

          <h2 className="font-['Montserrat',sans-serif] font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
            Building digital experiences through code, creativity & thoughtful design.
          </h2>

          {/* Introduction */}
          <p className="indent-12 md:indent-16 text-base sm:text-lg text-gray-700 leading-relaxed text-justify">
            I’m Soumyaranjan, a Computer Science Engineering student
            with an interest in web development and design. I enjoy
            exploring technology, experimenting with creative ideas,
            and turning concepts into functional digital experiences.
            With a foundation in HTML, CSS, JavaScript, React, and Java,
            I’m continuously learning and developing my skills through
            hands-on projects.
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-4">

            <a
              href="#projects"
              className="group py-3.5 px-7 bg-black text-white  flex items-center gap-2 text-sm sm:text-base font-medium hover:bg-gray-800 transition-colors"
            >
              <span>Explore Projects</span>
              <GoArrowUpRight className="text-xl transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

          </div>
        </div>

        {/* Right Column */}
        <div className="w-full lg:w-[35%] flex flex-col gap-6 border-t lg:border-t-0 lg:border-l border-gray-200 pt-8 lg:pt-2 lg:pl-12">

          {/* Education & Focus */}
          <div className="grid grid-cols-2 gap-6 pb-6 border-b border-gray-200">

            <div>
              <h3 className="font-['Montserrat',sans-serif] font-bold text-2xl sm:text-3xl text-black">
                B.Tech
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Computer Science & Engineering
              </p>
            </div>

            <div>
              <h3 className="font-['Montserrat',sans-serif] font-bold text-2xl sm:text-3xl text-black">
                Dev + Design
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                My Creative Focus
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
                <span>Frontend Development</span>
                <span className="text-gray-400 text-xs">01</span>
              </li>

              <li className="flex items-center justify-between py-2 border-b border-gray-100">
                <span>UI Design & Web Experiences</span>
                <span className="text-gray-400 text-xs">02</span>
              </li>

              <li className="flex items-center justify-between py-2 border-b border-gray-100">
                <span>Java Programming</span>
                <span className="text-gray-400 text-xs">03</span>
              </li>

            </ul>
          </div>

          {/* Current Focus */}
          <div className="pt-3">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold mb-3">
              Currently Focused On
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Learning, building practical projects, improving my
              problem-solving skills, and growing as a developer
              and designer.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
