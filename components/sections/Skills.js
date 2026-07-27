import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import SkillCategory from "@/components/skills/SkillCategory";
import skillCategories from "@/data/skills";

function Skills() {
  return (
    <section id="skills" className="py-24">
      <Container>
        <SectionTitle subtitle="These are the technologies and tools I'm currently working with and continuously improving through personal projects.">
          Skills
        </SectionTitle>

        <div className="mt-20">
          {skillCategories.map((category) => (
            <SkillCategory
              key={category.id}
              title={category.title}
              skills={category.skills}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;