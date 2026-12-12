// Informações centrais do site. Edite aqui, e não nos componentes.
import { FaGithub, FaLinkedin, FaDiscord, FaItchIo } from "react-icons/fa";
import { SiBluesky } from "react-icons/si";

export const site = {
  name: "Miguel Eduardo",
  alias: "Dr. Solo",
  role: "Full Stack Developer",
  // Coloque o PDF em /public (ex.: public/Miguel-Eduardo-CV.pdf) e preencha
  // o caminho abaixo. Enquanto for null, o botão de currículo não aparece.
  cvUrl: null,
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/drsolodev", Icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/migueleduardodev/",
    Icon: FaLinkedin,
  },
  {
    label: "Bluesky",
    href: "https://bsky.app/profile/drsolodev.bsky.social",
    Icon: SiBluesky,
  },
  {
    label: "Discord",
    href: "https://discord.com/users/534808726570270731/",
    Icon: FaDiscord,
  },
  { label: "Itch.io", href: "https://drsolodev.itch.io/", Icon: FaItchIo },
];
