function SkillCard({ skill }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white px-6 py-4 text-center font-medium shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {skill}
    </div>
  );
}

export default SkillCard;