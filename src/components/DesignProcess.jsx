
import React from "react";
import { GoArrowUpRight } from "react-icons/go";

const DesignProcess = () => {
  return (
    <section
      id="design"
      className="bg-white text-[#171717] px-6 md:px-12 lg:px-20 py-16 md:py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 mb-3">
              04 / Creative thinking
            </p>

            <h2 className="text-4xl md:text-6xl tracking-tight font-medium">
              Beyond the <span className="text-neutral-400">Interface.</span>
            </h2>
          </div>

          <span className="hidden md:block text-xs text-neutral-400">
            DESIGN PROCESS
          </span>
        </div>

        {/* Main project */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Logo construction */}
          <div className="bg-[#f5f5f3] min-h-[300px] flex items-center justify-center p-8">
            <img
              src="/images/logo-grid.png"
              alt="Logo grid construction"
              className="w-full max-w-[380px] object-contain"
            />
          </div>

          {/* Concept */}
          <div className="bg-[#f5f5f3] min-h-[300px] p-8 md:p-10 flex flex-col justify-between">
            <span className="text-xs text-neutral-400">01 / CONCEPT</span>

            <div>
              <h3 className="text-3xl font-medium mb-3">
                Built on geometry.
              </h3>

              <p className="text-sm text-neutral-500 leading-relaxed max-w-sm">
                Exploring simple shapes, balanced proportions and
                geometric relationships to create a distinctive
                visual identity.
              </p>
            </div>
          </div>

          {/* Logo variations */}
          <div className="bg-[#f5f5f3] min-h-[220px] p-8 flex flex-col justify-between">
            <span className="text-xs text-neutral-400">02 / VARIATIONS</span>

            <div className="flex items-center justify-around gap-5">
              <img
                src="/images/logo-black.png"
                alt="Black logo"
                className="w-20 h-20 object-contain"
              />

              <img
                src="/images/logo-white.png"
                alt="White logo"
                className="w-20 h-20 object-contain bg-[#171717] p-3"
              />

              <img
                src="/images/logo-symbol.png"
                alt="Logo symbol"
                className="w-20 h-20 object-contain"
              />
            </div>
          </div>

          {/* Design philosophy */}
          <div className="bg-[#171717] text-white min-h-[220px] p-8 flex flex-col justify-between">
            <span className="text-xs text-neutral-500">03 / PHILOSOPHY</span>

            <div>
              <h3 className="text-2xl font-medium mb-2">
                Less, but meaningful.
              </h3>

              <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
                I believe good design comes from clarity,
                intention and attention to the smallest details.
              </p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-6">
          <p className="text-xs text-neutral-400">
            Design is more than appearance.
          </p>

          <a
            href="#projects"
            className="flex items-center gap-2 text-xs uppercase tracking-widest hover:text-neutral-500 transition-colors"
          >
            View projects
            <GoArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default DesignProcess;
