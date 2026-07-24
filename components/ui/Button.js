function Button({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-6 py-3 font-medium text-white transition-all duration-300 hover:bg-zinc-800 hover:-translate-y-0.5"
    >
      {children}
    </a>
  );
}

export default Button;