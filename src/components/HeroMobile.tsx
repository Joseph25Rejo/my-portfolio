import imgImage22 from "figma:asset/d3461c39e0fb0a272ab5995b4db0b61f472aa4a4.png";
import imgUntitledDesign2RemovebgPreview1 from "figma:asset/517117a36c598b261da9cba9ebde0952f500d329.png";
import svgPaths from "../imports/svg-frpgf4qltt";
import { useState } from "react";

interface HeroMobileProps {
  scrollToSection: (section: string) => void;
}

export function HeroMobile({ scrollToSection }: HeroMobileProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="relative w-full h-screen bg-black overflow-hidden">
      {/* Profile Image - Positioned to extend to bottom */}
      <div className="absolute left-0 right-0 top-[218px] bottom-0">
        <img 
          alt="Profile" 
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none" 
          src={imgImage22} 
        />
      </div>

      {/* Rotated Gray Rectangle Background - Semi-transparent overlay */}
      <div className="absolute inset-[66.15%_-88.4%_-99.53%_-74.93%] flex items-center justify-center">
        <div className="flex-none h-[822px] w-[875.287px] rotate-[257.877deg]">
          <div className="w-full h-full bg-[#D7D7D7] opacity-80" />
        </div>
      </div>

      {/* Rotated Dark Overlay */}
      <div className="absolute inset-[65.5%_-88.79%_-81.63%_-14.93%] flex items-center justify-center">
        <div className="flex-none h-[613.012px] w-[784.109px] rotate-[257.88deg]">
          <div className="w-full h-full bg-[rgba(0,0,0,0.56)]" />
        </div>
      </div>

      {/* Text Content */}
      <div className="absolute inset-[84.05%_71.2%_13.23%_9.87%] flex flex-col justify-end leading-[1.2] text-[20px] text-center text-white font-bold font-['Raleway']">
        <p className="leading-[1.2]">Hi, I</p>
        <p className="leading-[1.2]">am</p>
      </div>

      <p className="absolute inset-[86.77%_27.73%_8.17%_9.87%] leading-normal text-[35px] text-center text-white font-bold font-['Raleway']">
        Joseph R M
      </p>

      <p className="absolute inset-[92.35%_27.73%_5.45%_6.4%] leading-normal text-[12px] text-center text-white font-extrabold font-['Raleway']">
        Full Stack Developer and 3rdYear Student
      </p>

      {/* Social Icons - Right Side Vertical Stack with proper aspect ratio */}
      <a 
        href="https://github.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="absolute inset-[83.79%_8.62%_12.97%_84.53%] flex items-center justify-center cursor-pointer"
        style={{ aspectRatio: '25.6799 / 25' }}
      >
        <svg className="block h-full w-auto" fill="none" viewBox="0 0 25.6799 25" preserveAspectRatio="xMidYMid meet">
          <path d={svgPaths.p24d50200} fill="white" />
        </svg>
      </a>

      <a 
        href="https://linkedin.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="absolute inset-[90.79%_8.53%_5.97%_84.8%] flex items-center justify-center cursor-pointer"
        style={{ aspectRatio: '24.9999 / 25' }}
      >
        <svg className="block h-full w-auto" fill="none" viewBox="0 0 24.9999 25" preserveAspectRatio="xMidYMid meet">
          <path d={svgPaths.p29aab500} fill="white" />
        </svg>
      </a>

      <a 
        href="mailto:joseph@example.com"
        className="absolute inset-[76.78%_8.25%_19.97%_84.8%] flex items-center justify-center cursor-pointer"
        style={{ aspectRatio: '26.0593 / 25' }}
      >
        <svg className="block h-full w-auto" fill="none" viewBox="0 0 26.0593 25" preserveAspectRatio="xMidYMid meet">
          <path d={svgPaths.p2e8bc100} fill="white" />
        </svg>
      </a>

      {/* Top Black Bar */}
      <div className="absolute inset-[0_-1.07%_92.22%_-0.8%]">
        <div className="w-full h-full bg-black" />
      </div>

      {/* Hamburger Menu Icon */}
      <button 
        onClick={() => setMenuOpen(!menuOpen)}
        className="absolute inset-[2.98%_10.13%_93.51%_81.6%] z-50 cursor-pointer"
        aria-label="Menu"
      >
        <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 27">
          <g>
            <path d={svgPaths.p3af4a200} fill="white" />
            <path d={svgPaths.p27ced580} fill="white" />
            <path d={svgPaths.p18725300} fill="white" />
          </g>
        </svg>
      </button>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="absolute top-[80px] right-0 bg-black border-l-2 border-white w-[200px] z-50 py-4">
          <button
            onClick={() => {
              scrollToSection("about");
              setMenuOpen(false);
            }}
            className="block w-full text-left px-6 py-3 text-[16px] font-bold font-['Montserrat'] text-white hover:bg-gray-800 transition-colors"
          >
            About me
          </button>
          <button
            onClick={() => {
              scrollToSection("skills");
              setMenuOpen(false);
            }}
            className="block w-full text-left px-6 py-3 text-[16px] font-bold font-['Montserrat'] text-white hover:bg-gray-800 transition-colors"
          >
            Skills
          </button>
          <button
            onClick={() => {
              scrollToSection("portfolio");
              setMenuOpen(false);
            }}
            className="block w-full text-left px-6 py-3 text-[16px] font-bold font-['Montserrat'] text-white hover:bg-gray-800 transition-colors"
          >
            Portfolio
          </button>
          <button
            onClick={() => {
              scrollToSection("contact");
              setMenuOpen(false);
            }}
            className="block w-full text-left px-6 py-3 text-[16px] font-bold font-['Montserrat'] text-white hover:bg-gray-800 transition-colors"
          >
            Contact
          </button>
        </div>
      )}

      {/* Logo */}
      <div className="absolute inset-[2.59%_78.46%_92.87%_10.4%] overflow-clip z-50">
        <img
          alt="Logo"
          className="w-full h-full object-contain"
          src={imgUntitledDesign2RemovebgPreview1}
        />
      </div>
    </section>
  );
}