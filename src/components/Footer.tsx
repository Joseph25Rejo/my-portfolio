import svgPaths from "../imports/svg-2hp7cd6dn5";
import { ChevronUp } from 'lucide-react';

interface FooterProps {
  scrollToTop: () => void;
}

export function Footer({ scrollToTop }: FooterProps) {
  return (
    <footer className="relative w-full h-[326px] bg-[#1a1a1a] overflow-hidden">
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute top-[69px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 group hover:opacity-80 transition-opacity"
      >
        <ChevronUp className="w-[15px] h-[15px] text-white" />
        <span className="text-[15px] font-bold font-['Montserrat'] text-white tracking-[2.7807px]">
          BACK TO TOP
        </span>
      </button>

      {/* Social Icons */}
      <div className="absolute bottom-[135px] left-1/2 -translate-x-1/2 flex gap-[58px]">
        {/* LinkedIn */}
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-[30px] h-[30px] opacity-90 hover:opacity-100 transition-opacity"
        >
          <svg className="w-full h-full" viewBox="0 0 30 30" fill="none">
            <path d={svgPaths.p212c1ec0} fill="white" fillOpacity="0.9" />
          </svg>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-[30px] h-[30px] opacity-90 hover:opacity-100 transition-opacity"
        >
          <svg className="w-full h-full" viewBox="0 0 30 30" fill="none">
            <path d={svgPaths.pc875180} fill="white" fillOpacity="0.9" />
          </svg>
        </a>

        {/* Instagram */}
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-[30px] h-[30px] opacity-90 hover:opacity-100 transition-opacity"
        >
          <svg className="w-full h-full" viewBox="0 0 30 30" fill="none">
            <path d={svgPaths.p148f00} fill="white" fillOpacity="0.9" />
          </svg>
        </a>

        {/* Email */}
        <a
          href="mailto:joseph@example.com"
          className="w-[30px] h-[28px] opacity-90 hover:opacity-100 transition-opacity"
        >
          <svg className="w-full h-full" viewBox="0 0 30 28" fill="none">
            <path d={svgPaths.p31377c00} fill="white" />
          </svg>
        </a>
      </div>
    </footer>
  );
}