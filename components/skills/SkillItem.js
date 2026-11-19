import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

const icons = {
  html: FaHtml5,
  css: FaCss3Alt,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: FaReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  git: FaGitAlt,
  github: FaGithub,
  vscode: VscVscode,
};

const colors = {
  html: "text-[#E34F26]",
  css: "text-[#1572B6]",
  javascript: "text-[#F7DF1E]",
  typescript: "text-[#3178C6]",
  react: "text-[#61DAFB]",
  nextjs: "text-black",
  tailwind: "text-[#06B6D4]",
  git: "text-[#F05032]",
  github: "text-black",
  vscode: "text-[#007ACC]",
};

function SkillItem({ skill }) {
  const Icon = icons[skill.icon];

  return (
    <div className="group flex h-21 w-21 flex-col items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-900 hover:bg-white hover:shadow-lg">
        <Icon
          className={`${skill.icon === "vscode" ? "h-7 w-7" : "h-8 w-8"} ${colors[skill.icon]} transition-transform duration-300 group-hover:scale-110`}
        />

        <span className="mt-2 text-center text-xs font-medium text-zinc-700">
        {skill.name}
        </span>
    </div>
    );
}

export default SkillItem;