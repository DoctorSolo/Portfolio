import { motion } from "framer-motion";
import { reveal } from "../utils/Animations";

function SectionHeader({ id, title, intro }) {
  return (
    <motion.header {...reveal} className="mb-10 md:mb-14">
      <h2 id={`${id}-title`} className="font-display text-3xl font-semibold tracking-wide text-ink md:text-4xl">
        {title}
      </h2>
      <div aria-hidden="true" className="mt-4 h-px w-40 bg-linear-to-r from-aqua via-ring/70 to-transparent" />
      {intro && <p className="mt-4 max-w-2xl text-base text-sky/75 md:text-lg">{intro}</p>}
    </motion.header>
  );
}

export default SectionHeader;
