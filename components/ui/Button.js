function Button({
  href,
  children,
  variant = "primary",
  className = "",
  target,
  rel,
}) {
  const isDisabled = !href;

  const isExternal =
    href?.startsWith("http") || href?.startsWith("mailto:");

  const baseClasses =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 font-medium transition-all duration-300";

  const variants = {
    primary:
      "bg-zinc-900 text-white hover:bg-zinc-800 hover:-translate-y-0.5",

    secondary:
      "border border-zinc-300 bg-white text-zinc-900 hover:-translate-y-0.5 hover:bg-zinc-100",
  };

  if (isDisabled) {
    return (
      <button
        disabled
        className={`${baseClasses} ${variants[variant]} ${className} cursor-not-allowed opacity-60`}
      >
        {children}
      </button>
    );
  }

  return (
    <a
      href={href}
      target={target || (isExternal ? "_blank" : undefined)}
      rel={rel || (isExternal ? "noopener noreferrer" : undefined)}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export default Button;