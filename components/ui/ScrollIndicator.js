import { FaArrowDown } from "react-icons/fa";

function ScrollIndicator({ href }) {
  return (
    <a
      href={href}
      aria-label="Scroll down to next section"
      className="
        hidden
        md:flex
        fixed
        bottom-8
        right-6
        md:right-10
        z-40
        group
        items-center
        gap-3
        text-xs
        font-medium
        tracking-widest
        text-zinc-400
        transition-colors
        duration-300
        hover:text-zinc-900
        before:absolute
        before:-inset-3
        before:content-['']
      "
    >
      <span>SCROLL DOWN</span>

      <FaArrowDown
        className="
          text-sm
          transition-transform
          duration-300
          group-hover:translate-y-1
        "
      />
    </a>
  );
}

export default ScrollIndicator;