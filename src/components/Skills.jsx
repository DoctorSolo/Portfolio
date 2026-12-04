import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { reveal } from "../utils/Animations";
import { skillGroups } from "../data/skills";

function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="px-4 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="skills" title="Skills" />

        <motion.div
          {...reveal}
          className="glass-panel divide-y divide-white/10 rounded-4xl px-6 sm:px-10"
        >
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="grid gap-4 py-7 md:grid-cols-[13rem_1fr] md:items-start"
            >
              <h3 className="font-semibold text-sky md:pt-2">{group.title}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {group.items.map(({ name, Icon, color }) => (
                  <li
                    key={name}
                    className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-ink"
                  >
                    <Icon
                      aria-hidden="true"
                      className="text-lg"
                      style={{ color }}
                    />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
