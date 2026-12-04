import { motion } from "framer-motion";
import { FaGithub, FaCodeBranch, FaCertificate, FaCoffee } from "react-icons/fa";
import { useGitHubStats } from "../hooks/useGitHubStats";
import AnimatedCounter from "../utils/AnimatedCounter";
import { certificates } from "../data/certificates";
import { site } from "../data/site";

// Sequência única de entrada do hero: título, subtítulo, números, botões.
const step = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

function Home() {
  const { commits, repos } = useGitHubStats();

  const stats = [
    { Icon: FaGithub, value: commits, suffix: "+", label: "Contributions", color: "text-aqua" },
    { Icon: FaCodeBranch, value: repos.total, label: "Repositories", color: "text-ring" },
    { Icon: FaCertificate, value: certificates.length, label: "Certificates", color: "text-sky" },
    { Icon: FaCoffee, value: "∞", label: "Coffee", color: "text-amber-200" },
  ];

  return (
    <section id="home" aria-label="Introduction" className="flex min-h-svh items-center justify-center px-4 pb-16 pt-28">
      <div className="mx-auto w-full max-w-5xl text-center">
        <motion.h1 {...step(0)} className="font-display text-aero font-bold leading-none tracking-wide text-[clamp(3.2rem,13vw,8.5rem)] drop-shadow-[0_6px_30px_rgba(125,211,252,0.25)]">
          {site.alias}
        </motion.h1>

        <motion.p {...step(0.25)} className="mt-5 text-lg text-sky sm:text-2xl">
          {site.name} <span aria-hidden="true" className="mx-2 text-aqua/70">/</span> {site.role}
        </motion.p>

        <motion.ul {...step(0.45)} className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map(({ Icon, value, suffix, label, color }) => (
            <li key={label} className="glass rounded-2xl px-4 py-5">
              <Icon aria-hidden="true" className={`mx-auto text-2xl ${color}`} />
              <p className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
                {value === "∞" ? "∞" : <AnimatedCounter target={value} suffix={suffix} />}
              </p>
              <p className="mt-1 text-sm text-sky/70">{label}</p>
            </li>
          ))}
        </motion.ul>

        <motion.div {...step(0.65)} className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="rounded-full bg-linear-to-b from-white to-sky px-7 py-3 font-semibold text-night shadow-[inset_0_1px_0_white,0_8px_24px_rgba(125,211,252,0.3)] transition hover:brightness-105">
            See my projects
          </a>
          <a href="#contact" className="glass rounded-full px-7 py-3 font-semibold text-ink transition hover:bg-white/15">
            Get in touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
