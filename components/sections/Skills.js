import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import SkillCard from "@/components/ui/SkillCard";
import skills from "@/data/skills";

function Skills() {
  return (
    <section id="skills" className="py-24">
      <Container>
        <SectionTitle>Skills</SectionTitle>

        <p className="mx-auto mt-6 max-w-2xl text-center leading-8 text-zinc-600">
          These are the technologies I'm currently working with and continuously
          improving through personal projects.
        </p>

        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {skills.map((skill) => (
            <SkillCard
              key={skill}
              skill={skill}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;