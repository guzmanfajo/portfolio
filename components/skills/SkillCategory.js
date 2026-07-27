import SkillItem from "./SkillItem";

function SkillCategory({ title, skills }) {
  return (
    <article className="mx-auto max-w-xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <h3 className="border-b border-zinc-200 pb-4 text-center text-2xl font-semibold">
        {title}
      </h3>

      <div className="mt-8 mx-auto grid w-fit grid-cols-2 gap-4 sm:grid-cols-4">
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