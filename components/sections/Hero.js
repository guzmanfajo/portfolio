import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Image from "next/image";

function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:translate-x-8">
          <div className="text-center md:text-left">
            <h1 className="mt-5 text-4xl font-bold sm:mt-0 sm:text-5xl">
              Guzmán Fajo
            </h1>

            <p className="mt-4 text-lg text-zinc-600 sm:text-xl">
              Frontend Developer
            </p>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-zinc-600 md:mx-0">
              I build modern, responsive and user-friendly web applications
              using React, Next.js and JavaScript. I'm continuously expanding
              my skills through personal projects and enjoy creating clean,
              user-focused interfaces.
            </p>

            <div className="mt-8">
              <Button href="#projects">
                View Projects
              </Button>

              <div className="mt-8 flex justify-center gap-6 md:justify-start">
                <a
                  href="https://github.com/guzmanfajo"
                  title="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-2xl text-zinc-600 transition-colors hover:text-zinc-900"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/guzmanfajo"
                  title="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-2xl text-zinc-600 transition-colors hover:text-zinc-900"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="mailto:guzmanfajo@gmail.com"
                  title="Email"
                  aria-label="Email"
                  className="text-2xl text-zinc-600 transition-colors hover:text-zinc-900"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <div className="flex flex-col items-end">
              <Image
                src="/profile.png"
                alt="Portrait of Guzmán Fajo"
                width={280}
                height={280}
                className="
                  rounded-full
                  object-cover
                  shadow-lg
                  transition-transform
                  duration-300
                  hover:scale-105
                "
                priority
              />

              <a
                href="/resume.pdf"
                title="Resume"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Resume"
                className="text-[23px] text-zinc-600 transition-colors hover:text-zinc-900"
              >
                <FaFileAlt />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;