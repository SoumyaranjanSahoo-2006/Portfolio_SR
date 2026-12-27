import React from "react";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaFigma,
  FaPenNib,
  FaImage,
} from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";

const Skills = () => {
  const skillCategories = [
    {
      number: "01",
      title: "Frontend Development",
      description:
        "Building responsive, fast, and interactive web interfaces with modern component architecture.",
      skills: [
        { name: "React", icon: <FaReact /> },
        { name: "Tailwind CSS", icon: <RiTailwindCssFill /> },
        { name: "JavaScript (ES6+)", icon: <FaJs /> },
        { name: "HTML5", icon: <FaHtml5 /> },
        { name: "CSS3", icon: <FaCss3Alt /> },
      ],
    },
    {
      number: "02",
      title: "Brand & Graphic Design",
      description:
        "Crafting geometric monograms, construction grids, typography systems, and visual identities.",
      skills: [
        { name: "Adobe Illustrator", icon: <FaPenNib /> },
        { name: "Adobe Photoshop", icon: <FaImage /> },
        { name: "Figma", icon: <FaFigma /> },
        { name: "Logo & Grid Systems", icon: null },
        { name: "Typography", icon: null },
      ],
    },
    {
      number: "03",
      title: "Tools & Workflow",
      description:
        "Version control, clean code organization, and collaborative design-to-code handoff.",
      skills: [
        { name: "Git & GitHub", icon: <FaGitAlt /> },
        { name: "Responsive Design", icon: null },
        { name: "UI/UX Prototyping", icon: null },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="w-full min-h-screen bg-white text-black px-6 md:px-16 lg:px-24 py-20 lg:py-28 flex flex-col justify-center border-t border-gray-200"
    >
      {/* Top Section Label */}
      <div className="mb-10 lg:mb-14 flex items-center gap-4">
        <span className="w-10 h-0.5 bg-black" />
        <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-gray-500 font-medium">
          Skills & Tools
        </p>
      </div>

      {/* Section Heading */}
      <div className="max-w-3xl mb-14 lg:mb-20">
        <h2 className="font-['Montserrat',sans-serif] font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
          A blend of visual design craft and modern frontend engineering.
        </h2>
      </div>

      {/* Categories List */}
      <div className="w-full flex flex-col divide-y divide-gray-200 border-y border-gray-200">
        {skillCategories.map((category) => (
          <div
            key={category.number}
            className="py-10 lg:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            {/* Left: Number + Category Title & Description */}
            <div className="w-full lg:w-[45%] flex items-start gap-6">
              <span className="font-['Montserrat',sans-serif] font-bold text-sm text-gray-400 mt-1.5">
                {category.number}
              </span>
              <div>
                <h3 className="font-['Montserrat',sans-serif] font-bold text-xl sm:text-2xl text-black">
                  {category.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
                  {category.description}
                </p>
              </div>
            </div>

            {/* Right: Skill Pills */}
            <div className="w-full lg:w-[50%] flex flex-wrap lg:justify-end gap-3">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="group px-5 py-2.5 rounded-full border border-black/20 bg-white text-black text-sm sm:text-base font-medium flex items-center gap-2.5 hover:bg-black hover:text-white hover:border-black transition-all duration-200"
                >
                  {skill.icon && (
                    <span className="text-lg text-black group-hover:text-white transition-colors">
                      {skill.icon}
                    </span>
                  )}
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
