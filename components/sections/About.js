import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import InfoCard from "@/components/ui/InfoCard";

function About() {
  return (
    <section id="about" className="py-24">
      <Container>
        <SectionTitle>About Me</SectionTitle>

        <p className="mx-auto mt-6 max-w-2xl text-center leading-8 text-zinc-600">
          I'm a Frontend Developer passionate about building modern, responsive
          and accessible web applications. I enjoy learning new technologies
          and continuously improving my skills through personal projects.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <InfoCard title="Who I Am">
            I'm a self-taught developer focused on writing clean, maintainable
            code and creating intuitive user experiences.
          </InfoCard>

          <InfoCard title="What I Do">
            I build responsive web applications using HTML, CSS, JavaScript,
            React, Next.js and Tailwind CSS.
          </InfoCard>

          <InfoCard title="My Goal">
            I'm looking for my first opportunity as a Frontend Developer where
            I can continue learning while contributing to real-world projects.
          </InfoCard>
        </div>
      </Container>
    </section>
  );
}

export default About;