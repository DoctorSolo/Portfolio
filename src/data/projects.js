// featured: true destaca o card (use em no máximo 3).
// demo: null esconde o botão de demo.
// image: importe a captura de tela no topo do arquivo e passe a variável aqui.
//        Um texto como "src/assets/x.webp" funciona no `npm run dev`, mas some no build:
//        a pasta src/ não vai para o dist/. O import faz o Vite copiar e renomear o arquivo.
import ezdinPrint from "../assets/EZDIN-PRINT.webp";
import cleanBotLabPrint from "../assets/CLEAN_BOT_LAB-PRINT.webp";

export const projects = [
  {
    title: "Ezdin",
    description:
      "Frontend for ezDin, a gamified personal finance web app. Built with React on top of an integrated API, with an interactive layout that makes learning about money feel like progress.",
    tech: ["React", "Tailwind CSS", "Node.js", "PostgreSQL", "Python"],
    github: "https://github.com/DoctorSolo/ezdin-frontend",
    demo: "https://ezdin-frontend.vercel.app/login",
    image: ezdinPrint,
    featured: true,
  },
  {
    title: "Clean BOT Lab",
    description:
      "Makes modular memory for AI agents easier to see and understand, with a clean, intuitive interface.",
    tech: ["Python", "Ollama", "Node.js", "JavaScript"],
    github: "https://github.com/DoctorSolo/Clean-BOT-Lab",
    demo: null,
    image: cleanBotLabPrint,
    featured: true,
  },
  {
    title: "Portfolio",
    description:
      "This site. A React and Tailwind portfolio with GitHub stats refreshed daily by a GitHub Actions workflow.",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "GitHub Actions"],
    github: "https://github.com/DoctorSolo/Portfolio",
    demo: "https://miguel-eduardo.vercel.app/",
    image: "/og-image.jpg",
    featured: true,
  },
  {
    title: "Geocode Application with Google Cloud",
    description:
      "Desktop app that describes any geographic coordinate, using the Google Maps API for the map and Gemini or Ollama for the descriptions. One of my first Python projects.",
    tech: [
      "Python",
      "CustomTkinter",
      "Google Maps API",
      "Gemini API",
      "Ollama",
    ],
    github: "https://github.com/DoctorSolo/Geocode-Aplication-Google-Cloud",
    demo: null,
    image: null,
    featured: false,
  },
  {
    title: "Geocode Application",
    description:
      "A geographic search engine: enter coordinates and get information about the place, with an interactive map.",
    tech: ["Python", "CustomTkinter", "Geopy", "Folium"],
    github: "https://github.com/DoctorSolo/Geocode-Aplication",
    demo: null,
    image: null,
    featured: false,
  },
  {
    title: "Digital Menu",
    description: "A digital menu with built-in AI features, powered by Ollama.",
    tech: ["Python", "CustomTkinter", "Ollama"],
    github: "https://github.com/DoctorSolo/Digital-Menu-With-Python",
    demo: null,
    image: null,
    featured: false,
  },
  {
    title: "Mission Critical: Securing the Cargo",
    description: "My first game. It's not much, but it lives in my heart.",
    tech: ["GameMaker Studio", "GML"],
    github: null,
    demo: "https://dr-solo.itch.io/misso-critica-protegendo-a-carga",
    image: null,
    featured: false,
  },
];
