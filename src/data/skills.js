import { FaReact, FaNodeJs, FaPython, FaJava, FaDocker, FaAws, FaGitAlt, FaGithub, FaLinux, FaItchIo } from "react-icons/fa";
import {
  SiTailwindcss, SiJavascript, SiTypescript, SiMongodb, SiPostgresql, SiDotnet, SiCachyos,
  SiBlender, SiGodotengine, SiArchlinux, SiDebian, SiC, SiCplusplus, SiRust, SiMariadb, SiArduino,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { GrMysql } from "react-icons/gr";
import { VscAzure, VscVscodeInsiders } from "react-icons/vsc";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";

// As cores são hex para garantir contraste sobre o fundo escuro.
export const skillGroups = [
  {
    title: "Languages",
    items: [
      { name: "C#", Icon: TbBrandCSharp, color: "#a179dc" },
      { name: "Python", Icon: FaPython, color: "#5a9fd4" },
      { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
      { name: "TypeScript", Icon: SiTypescript, color: "#4f8fd6" },
      { name: "Java", Icon: FaJava, color: "#f26b5b" },
      { name: "C", Icon: SiC, color: "#8fb3e0" },
      { name: "C++", Icon: SiCplusplus, color: "#6f9fd8" },
      { name: "Rust", Icon: SiRust, color: "#f0a27a" },
    ],
  },
  {
    title: "Frameworks & runtime",
    items: [
      { name: ".NET / ASP.NET Core", Icon: SiDotnet, color: "#9b7bea" },
      { name: "React", Icon: FaReact, color: "#61dafb" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
      { name: "Node.js", Icon: FaNodeJs, color: "#7cc36b" },
    ],
  },
  {
    title: "Data & cloud",
    items: [
      { name: "MySQL", Icon: GrMysql, color: "#5d9cc7" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#6c9ccf" },
      { name: "MariaDB", Icon: SiMariadb, color: "#c49a6c" },
      { name: "MongoDB", Icon: SiMongodb, color: "#5fb85a" },
      { name: "Docker", Icon: FaDocker, color: "#2fa4f0" },
      { name: "Azure", Icon: VscAzure, color: "#3ea5f5" },
      { name: "AWS", Icon: FaAws, color: "#ffb04a" },
    ],
  },
  {
    title: "Tools & systems",
    items: [
      { name: "Git", Icon: FaGitAlt, color: "#f1694e" },
      { name: "GitHub", Icon: FaGithub, color: "#f3f6fb" },
      { name: "VS Code", Icon: VscVscodeInsiders, color: "#3fb3a3" },
      { name: "Linux", Icon: FaLinux, color: "#f5d76e" },
      { name: "Arch Linux", Icon: SiArchlinux, color: "#4fb3e8" },
      { name: "CachyOS", Icon: SiCachyos, color: "#4cd3b5" },
      { name: "Debian", Icon: SiDebian, color: "#e5547a" },
      { name: "Excel", Icon: PiMicrosoftExcelLogoFill, color: "#4cb877" },
    ],
  },
  {
    title: "Games & 3D",
    items: [
      { name: "Blender", Icon: SiBlender, color: "#f5922e" },
      { name: "Godot", Icon: SiGodotengine, color: "#5fa6dd" },
      { name: "Arduino", Icon: SiArduino, color: "#2bb3b8" },
      { name: "Itch.io", Icon: FaItchIo, color: "#fa6d6d" },
    ],
  },
];
