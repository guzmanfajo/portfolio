function Button({
  href,
  children,
  variant = "primary",
  className = "",
}) {
  const isExternal =
    href.startsWith("http") || href.startsWith("mailto:");

  const baseClasses =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 font-medium transition-all duration-300";

  const variants = {
    primary:
      "bg-zinc-900 text-white hover:bg-zinc-800 hover:-translate-y-0.5",

    secondary:
      "border border-zinc-300 text-zinc-900 hover:bg-zinc-100",
  };

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export default Button;