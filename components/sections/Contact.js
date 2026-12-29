import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaArrowUp,
} from "react-icons/fa";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import ContactItem from "@/components/ui/ContactItem";

function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <Container>
        <SectionTitle>Contact</SectionTitle>

        <p className="mx-auto mt-6 max-w-2xl text-center leading-8 text-zinc-600">
          I'm currently looking for my first opportunity as a Frontend Developer.
          If you'd like to work together or just say hello, I'd love to hear from you.
        </p>

        <div className="mx-auto mt-16 max-w-3xl space-y-4">
          <ContactItem
            icon={<FaGithub />}
            label="GitHub"
            value="github.com/guzmanfajo"
            href="https://github.com/guzmanfajo"
          />

          <ContactItem
            icon={<FaLinkedin />}
            label="LinkedIn"
            value="linkedin.com/guzmanfajo"
            href="https://linkedin.com/in/guzmanfajo"
          />

          <ContactItem
            icon={<FaEnvelope />}
            label="Email"
            value="guzmanfajo@gmail.com"
            href="mailto:guzmanfajo@gmail.com"
          />
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="mailto:guzmanfajo@gmail.com">
            Send Email
          </Button>
        </div>
      </Container>

      {/* Back to Top */}

      <a
        href="#home"
        aria-label="Back to top"
        className="
          hidden
          md:flex
          absolute
          bottom-8
          right-6
          md:right-10
          group
          items-center
          gap-3
          text-xs
          font-medium
          tracking-widest
          text-zinc-400
          transition-colors
          duration-300
          hover:text-zinc-900
          before:absolute
          before:-inset-3
          before:content-['']
        "
      >
        BACK TO TOP

        <FaArrowUp className="text-sm transition-transform duration-300 group-hover:-translate-y-1" />
      </a>
    </section>
  );
}

export default Contact;