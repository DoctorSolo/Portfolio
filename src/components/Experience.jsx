import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { reveal } from "../utils/Animations";
import { experience } from "../data/experience";

const icons = { work: FaBriefcase, education: FaGraduationCap };

function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="px-4 py-20 md:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeader id="experience" title="Experience & education" />

        {/* Linha do tempo: um anel brilhante marca cada etapa */}
        <ol className="relative space-y-6 border-l border-white/15 pl-8 sm:pl-10">
          {experience.map((item) => {
            const Icon = icons[item.kind];
            return (
              <motion.li {...reveal} key={item.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute left-[2.85rem] top-6 grid size-9 place-items-center rounded-full border border-aqua/50 bg-night text-aqua shadow-[0_0_18px_rgba(125,211,252,0.45)] sm:left-[3.35rem]"
                >
                  <Icon className="text-sm" />
                </span>
                <article className="glass-panel rounded-3xl p-6 sm:p-7">
                  <p className="text-sm text-aqua">{item.period}</p>
                  <h3 className="mt-1 text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sky/70">{item.place}</p>
                  {item.description && (
                    <p className="mt-4 max-w-[62ch] leading-relaxed text-sky/85">
                      {item.description}
                    </p>
                  )}
                  {item.tags.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-sky/80"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
