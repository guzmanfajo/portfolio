import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import SkillItem from "@/components/skills/SkillItem";
import skills from "@/data/skills";

function About() {
  return (
    <section id="about" className="py-24">
      <Container>
        <SectionTitle>
          About Me
        </SectionTitle>

        <div className="mx-auto mt-6 max-w-2xl text-center">
          <p className="leading-8 text-zinc-600">
            I'm a Frontend Developer focused on building modern, responsive, and
            accessible web experiences. I enjoy turning ideas into clean and intuitive
            interfaces while paying close attention to design, performance, and code quality.
          </p>

          <p className="mt-6 leading-8 text-zinc-600">
            I'm continuously expanding my knowledge through personal projects and
            hands-on learning, exploring new technologies and improving my development
            skills along the way.
          </p>
        </div>

        <div className="mt-12">
          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="hidden h-px w-12 bg-zinc-300 sm:block" />

            <h3 className="text-center text-xl font-semibold">
              Technologies & Tools
            </h3>

            <span className="hidden h-px w-12 bg-zinc-300 sm:block" />
          </div>

          <div className="mx-auto grid w-fit grid-cols-2 gap-5 sm:grid-cols-5">
            {skills.map((skill) => (
              <SkillItem
                key={skill.name}
                skill={skill}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;