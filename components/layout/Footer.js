import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Container from "@/components/ui/Container";

function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-8">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-zinc-600 md:flex-row">
          <p>
            © {new Date().getFullYear()} Guzmán Fajo. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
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