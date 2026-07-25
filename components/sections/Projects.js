import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "@/components/ui/ProjectCard";
import projects from "@/data/projects";

function Projects() {
  return (
    <section id="projects" className="py-24">
      <Container>
        <SectionTitle>Projects</SectionTitle>

        <p className="mx-auto mt-6 max-w-2xl text-center leading-8 text-zinc-600">
          Here are some of the projects I've built to improve my skills and
          apply modern frontend development practices.
        </p>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Projects;