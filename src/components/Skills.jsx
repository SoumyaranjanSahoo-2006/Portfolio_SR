
import React from "react";
import { GoArrowUpRight } from "react-icons/go";

const skillGroups = [
  {
    number: "01",
    title: "Languages",
    skills: ["HTML5", "CSS3", "JavaScript", "Java", "SQL"],
  },
  {
    number: "02",
    title: "Development",
    skills: ["React.js", "Tailwind CSS", "Bootstrap", "Responsive Design"],
  },
  {
    number: "03",
    title: "Backend & Database",
    skills: ["MySQL", "Java Servlets", "JSP", "Hibernate"],
  },
  {
    number: "04",
    title: "Tools & Design",
    skills: ["Git", "GitHub", "VS Code", "Eclipse", "Figma","Canva"],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-white text-black px-6 md:px-12 lg:px-20 py-10 md:py-12 mt-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">

          <div>
            {/* <p className="text-[10px] tracking-[0.25em] uppercase text-neutral-500 mb-2">
              What I work with / 03
            </p> */}

            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[0.95]">
              Skills &{" "}
              <span className="text-neutral-400 font-medium">
                Technologies.
              </span>
            </h2>
          </div>

          <p className="text-xs text-neutral-500 max-w-[250px] leading-relaxed">
            My toolkit for exploring ideas and building
            thoughtful digital experiences.
          </p>
        </div>

        {/* Skills */}
        <div className="border-t border-neutral-200">

          {skillGroups.map((group) => (
            <div
              key={group.number}
              className="grid grid-cols-1 md:grid-cols-[70px_1fr_1.5fr] gap-2 md:gap-8 py-3.5 border-b border-neutral-200"
            >
              <span className="text-[10px] tracking-widest text-neutral-400">
                / {group.number}
              </span>

              <h3 className="text-sm md:text-base font-medium text-neutral-800">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs md:text-sm text-neutral-500 hover:text-black transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4">

          <p className="text-[10px] tracking-wide text-neutral-400">
            Always learning. Always building.
          </p>

          <a
            href="#projects"
            className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-neutral-500 hover:text-black transition-colors"
          >
            Explore my work
            <GoArrowUpRight size={14} />
          </a>

        </div>

      </div>
    </section>
  );
};

export default Skills;
