import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Container from "@/components/ui/Container";

function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-7">
      <Container>
        <div className="flex flex-col items-center justify-between text-center text-sm text-zinc-600 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:flex-row md:gap-6">
            <a
              href="#home"
              className="text-lg font-bold tracking-tight text-zinc-900"
            >
              Guzmán Fajo
            </a>

            <p>
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          <div className="flex items-center mt-4 gap-5 md:mt-0">
            <a
              href="https://github.com/guzmanfajo"
              title="GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-900"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/guzmanfajo"
              title="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-900"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="mailto:guzmanfajo@gmail.com"
              title="Email"
              className="transition-colors hover:text-zinc-900"
              aria-label="Email"
            >
              <FaEnvelope size={20} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;