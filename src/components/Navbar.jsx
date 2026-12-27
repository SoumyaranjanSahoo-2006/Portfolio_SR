import React, { useState } from "react";
import { GoArrowUpRight } from "react-icons/go";
import { RiMenu3Fill,  RiCloseFill } from "react-icons/ri";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "home", href: "#home" },
    { name: "about me", href: "#about" },
    { name: "skills", href: "#skills" },
    { name: "projects", href: "#projects" },
    { name: "contact", href: "#contact" },
  ];

  return (
    <>
      <header className="w-full h-20 md:h-25 flex items-center justify-between md:justify-around pt-4 md:pt-6 px-6">
        {/* Logo Section */}
        <div className="w-auto md:w-[50%] h-15 flex items-center">
          <a
            href="#home"
            className="flex items-center w-11 h-11 md:w-14 md:h-14 ml-2 md:ml-30"
          >
            <img
              src="/images/logo.png"
              alt="sr_logo"
              className="w-11 h-11 md:w-14 md:h-14 object-contain"
            />
          </a>
        </div>

        {/* Links (Desktop only) + Menu Button (Always visible) */}
        <div className="w-auto md:w-[50%] h-15 flex items-center justify-end md:justify-evenly">
          <nav className="hidden md:flex items-center gap-15 w-[70%]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[1.1rem] text-black hover:text-gray-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Hamburger Button - Pushed slightly inward (mr-3) on mobile */}
          <button onClick={() => setMenuOpen(true)}
            aria-label="Open menu" className="w-11 h-11 mr-3 md:mr-0 flex items-center justify-center text-3xl text-black cursor-pointer hover:opacity-70 transition-opacity">
            <RiMenu3Fill />
          </button>
        </div>
      </header>

      {/* Dark Backdrop Overlay */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 bg-black/40 backdrop-blur-xs z-40 transition-opacity duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Slide-out Sidebar Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-72 sm:w-80 bg-white text-black z-50 shadow-2xl p-8 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          {/* Close (X) Button */}
          <div className="flex justify-end">
            <button onClick={() => setMenuOpen(false)}
              aria-label="Close menu" className="w-10 h-10 flex items-center justify-center text-3xl text-black hover:text-gray-500 cursor-pointer transition-colors">
              <RiCloseFill />
            </button>
          </div>

          {/* Sidebar Navigation Links */}
          <nav className="mt-10 flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-xl capitalize text-black hover:text-gray-500 hover:translate-x-1 transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom Section: "Get in touch" Button + Copyright */}
        <div className="flex flex-col gap-5">
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="group w-full py-3.5 px-6 bg-black text-white rounded-full flex items-center justify-center gap-2 text-base font-medium hover:bg-gray-800 transition-colors"
          >
            <span>Get in touch</span>
            <GoArrowUpRight className="text-xl transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <p className="text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} Soumyaranjan Sahoo. All rights reserved.
          </p>
        </div>
      </aside>
      
    </>
  );
};

export default Navbar;
