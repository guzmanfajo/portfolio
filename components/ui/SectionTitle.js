function SectionTitle({
  children,
  subtitle,
}) {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold tracking-tight">
        {children}
      </h2>

      {subtitle && (
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-zinc-600">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;