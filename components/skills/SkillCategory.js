import SkillItem from "./SkillItem";

function SkillCategory({ title, skills }) {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm text-center">
      <h3 className="border-b border-zinc-200 pb-4 text-2xl font-semibold">
        {title}
      </h3>

      <div className="mt-8 flex flex-wrap justify-center gap-6 max-w-xs mx-auto">
        {skills.map((skill) => (
          <SkillItem
            key={skill.name}
            skill={skill}
          />
        ))}
      </div>
    </article>
  );
}

export default SkillCategory;