function ContactItem({ label, value, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between rounded-xl border border-zinc-200 p-5 transition-all duration-300 hover:bg-zinc-50"
    >
      <span className="font-medium">
        {label}
      </span>

      <span className="text-zinc-600">
        {value}
      </span>
    </a>
  );
}

export default ContactItem;