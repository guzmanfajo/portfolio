import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import SkillItem from "@/components/skills/SkillItem";
import skills from "@/data/skills";

function Skills() {
  return (
    <section id="skills" className="py-24">
      <Container>
        <SectionTitle subtitle="These are the technologies and tools I'm currently working with and continuously improving through personal projects.">
          Skills
        </SectionTitle>

        <div className="mt-16 mx-auto grid w-fit grid-cols-2 gap-6 sm:grid-cols-4">
          {skills.map((skill) => (
            <SkillItem
              key={skill.name}
              skill={skill}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;