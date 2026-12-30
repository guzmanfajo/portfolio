import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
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
    </section>
  );
}

export default Contact;