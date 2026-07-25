function InfoCard({ title, children }) {
  return (
    <article className="rounded-2xl border border-zinc-200 p-6 transition-shadow duration-300 hover:shadow-lg">
      <h3 className="mb-4 text-xl font-semibold">
        {title}
      </h3>

      <p className="leading-7 text-zinc-600">
        {children}
      </p>
    </article>
  );
}

export default InfoCard;