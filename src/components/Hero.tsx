import imgImage22 from "figma:asset/d3461c39e0fb0a272ab5995b4db0b61f472aa4a4.png";
import imgUntitledDesign2RemovebgPreview1 from "figma:asset/517117a36c598b261da9cba9ebde0952f500d329.png";
import { Github, Linkedin, Mail } from "lucide-react";
import { HeroMobile } from "./HeroMobile";

interface HeroProps {
  activeSection: string;
  scrollToSection: (section: string) => void;
}

export function Hero({
  activeSection,
  scrollToSection,
}: HeroProps) {
  return (
    <>
      {/* Mobile View - Show only on mobile aspect ratios */}
      <div className="block md:hidden">
        <HeroMobile scrollToSection={scrollToSection} />
      </div>

      {/* Desktop View - Show only on desktop */}
      <section
        id="home"
        className="hidden md:block relative w-full min-h-screen overflow-hidden bg-[#d7d7d7]"
      >
        {/* Background trapezoid shape - diagonal left edge, straight right edge */}
        <div
          className="absolute top-0 right-0 h-full bg-black z-10"
          style={{
            width: "58%",
            clipPath:
              "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
          }}
        />

        {/* Logo */}
        <div className="absolute left-[180px] top-[30px] w-[90px] h-[90px] z-40">
          <img
            alt="Logo"
            className="w-full h-full object-contain"
            src={imgUntitledDesign2RemovebgPreview1}
          />
        </div>

        {/* Navigation */}
        <nav className="absolute top-[30px] right-[100px] z-50 flex items-center gap-10">
          <button
            onClick={() => scrollToSection("about")}
            className="text-[40px] font-bold font-['Inter'] text-white hover:text-gray-900 transition-colors"
          >
            About me
          </button>
          <button
            onClick={() => scrollToSection("skills")}
            className="text-[40px] font-bold font-['Inter'] text-white hover:text-gray-300 transition-colors"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection("portfolio")}
            className="text-[40px] font-bold font-['Inter'] text-white hover:text-gray-300 transition-colors"
          >
            Portfolio
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="bg-white border-4 border-white rounded-[30px] h-[42px] px-6 text-[40px] font-bold font-['Inter'] text-black hover:bg-gray-100 transition-colors"
          >
            CONTACT ME
          </button>
        </nav>

        {/* Main Content Container */}
        <div
          className="relative w-full h-screen flex items-center justify-between px-[80px]"
          style={{ paddingTop: "80px" }}
        >
          {/* Left side - Text Content */}
          <div className="z-30 max-w-[550px]">
            <p className="text-[32px] font-bold font-['Raleway'] text-black mb-2">
              Hi, I am
            </p>

            <h1 className="text-[56px] font-bold font-['Raleway'] text-black leading-[1.1] mb-6">
              Joseph Rejo Mathew
            </h1>

            <div className="text-[22px] font-['Raleway'] text-[#9a9a9a] leading-relaxed mb-12">
              <p className="mb-0">
                <span className="font-normal">A </span>
                <span className="font-bold">
                  3rd year Student
                </span>
                <span className="font-normal">
                  {" "}
                  who specializes in
                </span>
              </p>
              <p className="font-bold">Full Stack Development</p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#c4c4c4] w-[58px] h-[54px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] flex items-center justify-center hover:bg-[#b4b4b4] transition-colors"
              >
                <Linkedin className="w-[32px] h-[32px] text-black" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#c4c4c4] w-[58px] h-[54px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] flex items-center justify-center hover:bg-[#b4b4b4] transition-colors"
              >
                <Github className="w-[32px] h-[32px] text-black" />
              </a>
              <a
                href="mailto:joseph@example.com"
                className="bg-[#c4c4c4] w-[58px] h-[54px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] flex items-center justify-center hover:bg-[#b4b4b4] transition-colors"
              >
                <Mail className="w-[32px] h-[32px] text-black" />
              </a>
            </div>
          </div>

          {/* Right side - Hero Image */}
          <div
            className="z-20 flex items-end justify-center"
            style={{ width: "45%", height: "100vh" }}
          >
            <img
              alt="Profile"
              className="w-full h-auto max-w-[600px] object-contain"
              style={{ maxHeight: "85vh" }}
              src={imgImage22}
            />
          </div>
        </div>
      </section>
    </>
  );
}

// Demo wrapper component
export default function App() {
  const scrollToSection = (section: string) => {
    console.log("Scrolling to:", section);
  };

  return (
    <Hero
      activeSection="home"
      scrollToSection={scrollToSection}
    />
  );
}