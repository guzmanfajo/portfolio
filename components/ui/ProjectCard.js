import Image from "next/image";
import Button from "@/components/ui/Button";

function ProjectCard({
  title,
  description,
  technologies,
  image,
  demo,
  github,
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Image
        src={image}
        alt={title}
        width={800}
        height={450}
        className="h-56 w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-semibold">
          {title}
        </h3>

        <p className="mt-4 leading-7 text-zinc-600">
          {description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm font-medium text-zinc-700"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
          <Button 
            href={demo}
            className="w-full sm:min-w-38 sm:w-auto"
          >
            Live Demo
          </Button>

          <Button
            href={github}
            variant="secondary"
            className="w-full sm:min-w-38 sm:w-auto"
          >
            Source Code
          </Button>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;