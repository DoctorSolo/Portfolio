import { useState } from "react";
import { motion } from "framer-motion";
import { FaAward, FaGraduationCap } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { reveal } from "../utils/Animations";
import { certificates } from "../data/certificates";

const icons = {
  event: { Icon: FaAward, className: "text-amber-200" },
  course: { Icon: FaGraduationCap, className: "text-aqua" },
};

function Certificates() {
  const [showAll, setShowAll] = useState(false);
  const highlights = certificates.filter((c) => c.highlight);
  const rest = certificates.filter((c) => !c.highlight);
  const visible = showAll ? [...highlights, ...rest] : highlights;

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeader id="certificates" title="Certificates & events" />

        <motion.ul {...reveal} id="certificate-list" className="grid gap-3 md:grid-cols-2">
          {visible.map((cert) => {
            const { Icon, className } = icons[cert.kind];
            return (
              <li key={cert.name} className="glass flex items-center gap-4 rounded-2xl p-4">
                <Icon aria-hidden="true" className={`shrink-0 text-xl ${className}`} />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">{cert.name}</p>
                  <p className="text-sm text-sky/60">{cert.issuer}</p>
                </div>
                <span className="shrink-0 text-sm text-sky/50">{cert.date}</span>
              </li>
            );
          })}
        </motion.ul>

        {rest.length > 0 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              aria-controls="certificate-list"
              className="glass rounded-full px-6 py-2.5 font-semibold text-ink transition hover:bg-white/15"
            >
              {showAll ? "Show fewer" : `Show all ${certificates.length} certificates`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Certificates;
