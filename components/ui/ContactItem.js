import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function ContactItem({ icon, label, value, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between rounded-xl border border-zinc-200 p-5 transition-all duration-300 hover:bg-zinc-50"
    >
      <div className="flex items-center gap-3">
        {icon}

        <span className="font-medium">
          {label}
        </span>
      </div>

      <span className="text-zinc-600">
        {value}
      </span>
    </a>
  );
}

export default ContactItem;