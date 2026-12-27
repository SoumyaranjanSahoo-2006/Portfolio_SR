import React from "react";
import { FaLinkedinIn, FaGithub, FaInstagram, FaBehance } from "react-icons/fa";
import { IoIosArrowRoundForward } from "react-icons/io";

const Hero = () => {
  return (
    <div
      id="home"
      className="min-h-[calc(95vh-64px)] lg:h-[calc(95vh-64px)] w-full  flex flex-col lg:flex-row items-center px-6 md:px-16 lg:pl-20 lg:pr-10 py-8 lg:py-0 gap-6 lg:gap-0"
    >
      {/* Hero Text Section (Exact same on lg/desktop, stacked & full-width on mobile/tablet) */}
      <div
        id="hero-text"
        className="w-full lg:w-[40%] lg:h-full  relative z-10 flex flex-col lg:block gap-4 p-4 lg:p-0"
      >
        <div className="w-full min-h-32.5 lg:h-[35%] lg:w-[80%] relative lg:top-25 lg:left-70 ">
          <h1 className="font-['Montserrat',sans-serif] font-extrabold tracking-[-2.5px] leading-[0.92] text-[clamp(38px,5.2vw,66px)] text-black text-right">
            <span className="block">Soumyaranjan</span>
            <span className="block">Sahoo</span>
            <span className="block">Developer</span>
          </h1>
        </div>

        <div className="w-full min-h-32.5 lg:w-[60%] lg:h-[35%] relative lg:top-37 lg:left-20 flex  flex-col items-center justify-center ">
          <p className="font-['League_Spartan',sans-serif] font-normal text-[17px] leading-none tracking-[0.2px] text-center">
           Hello! I'm passionate about technology, creativity, and thoughtful design. I enjoy building for the web, exploring new ideas, and turning concepts into meaningful digital experiences through code and design.
          </p>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center gap-3 font-['League_Spartan'] font-medium text-[16px] tracking-[0.5px] text-black group">
            RESUME
            
            <IoIosArrowRoundForward size={18} strokeWidth={1} className="transition-transform duration-300 group-hover:translate-x-1"/>
          </a>
         
        </div>
      </div>

      {/* Image Box (Exact same on lg/desktop, sized nicely on mobile/tablet) */}
      <div
        id="img-box"
        className="w-full lg:w-[50%] h-90 sm:h-105 lg:h-full  flex items-center justify-center"
      >
        <img
          src="/images/Soumya_pic.png"
          alt="Soumya_pic"
          className="h-[90%] object-contain"
        />
      </div>

      {/* Social Icons (Horizontal row on mobile/tablet, exact same vertical bar on lg/desktop) */}
      <div
        id="social-icon"
        className="w-full lg:w-[10%] lg:h-full flex justify-center lg:justify-center items-center  py-3 lg:py-0"
      >
        <div
          id="icon"
          className=" w-full sm:w-[70%] lg:w-25 h-14 lg:h-[40%] flex items-center flex-row lg:flex-col justify-evenly"
        >
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-2xl lg:text-3xl text-black hover:text-gray-600 hover:-translate-y-0.5 transition-all"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-2xl lg:text-3xl text-black hover:text-gray-600 hover:-translate-y-0.5 transition-all"
          >
            <FaInstagram />
          </a>

          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-2xl lg:text-3xl text-black hover:text-gray-600 hover:-translate-y-0.5 transition-all"
          >
            <FaGithub />
          </a>

          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Behance"
            className="text-2xl lg:text-3xl text-black hover:text-gray-600 hover:-translate-y-0.5 transition-all"
          >
            <FaBehance />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
