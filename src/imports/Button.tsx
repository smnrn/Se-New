import svgPaths from "./svg-s130yy8fr2";

interface ButtonProps {
  onClick?: () => void;
}

export default function Button({ onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-[#d2a63c] text-[#1d1912] hover:bg-[#bb9325] transition-colors shadow-lg w-full h-full"
    >
      <svg className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g>
          <path d={svgPaths.p275d2400} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1db6d780} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
      <span className="text-sm sm:text-base font-semibold">Home</span>
    </button>
  );
}