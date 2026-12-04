import { motion } from "framer-motion";
import { FaFileDownload } from "react-icons/fa";
import ProfilePhoto from "../assets/profile.webp";
import PixelArt from "../assets/DrSolo_PixelArt.webp";
import SectionHeader from "./SectionHeader";
import SocialLinks from "./SocialLinks";
import { reveal } from "../utils/Animations";
import { site } from "../data/site";

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-4 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="about" title="About me" />

        <motion.div
          {...reveal}
          className="glass-panel grid items-center gap-10 rounded-4xl p-6 sm:p-10 md:grid-cols-[auto_1fr] md:gap-14 md:p-12"
        >
          {/* Passe o mouse (ou foque) na foto para ver a versão pixel art */}
          <div
            className="group relative mx-auto size-48 sm:size-60 lg:size-72"
            tabIndex={0}
            aria-label="Profile photo. Hover to see the pixel art version."
          >
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full bg-linear-to-br from-aqua/40 via-ring/30 to-transparent blur-2xl"
            />
            <img
              src={ProfilePhoto}
              alt="Miguel Eduardo"
              width="320"
              height="320"
              className="relative size-full rounded-full border border-white/30 object-cover shadow-2xl"
            />
            <img
              src={PixelArt}
              alt=""
              aria-hidden="true"
              className="pixelated absolute inset-0 size-full rounded-full border border-white/30 object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          </div>

          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl font-semibold text-aero sm:text-3xl">
              {site.name}
            </h3>
            <p className="mt-1 text-lg text-aqua">{site.role}</p>

            <div className="mt-6 max-w-[62ch] space-y-4 text-base leading-relaxed text-sky/85 md:text-lg">
              <p>
                Hello, traveler, what an honor to have you here! You might be
                wondering who I am. I'm a programmer who loves solving problems,
                finding my way through code to learn and build things that
                matter.
              </p>
              <p>
                I study Computer Engineering at UEMG and work as a development
                intern there. My toolkit includes{" "}
                <strong className="text-ink">ASP.NET Core</strong>,{" "}
                <strong className="text-ink">Python</strong>,{" "}
                <strong className="text-ink">JavaScript</strong>,{" "}
                <strong className="text-ink">React</strong> and{" "}
                <strong className="text-ink">Tailwind CSS</strong>, and I care
                about writing clean, maintainable code.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <SocialLinks variant="pill" />
              {site.cvUrl && (
                <a
                  href={site.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-linear-to-b from-white to-sky px-5 py-2.5 font-semibold text-night transition hover:brightness-105"
                >
                  <FaFileDownload aria-hidden="true" /> Download CV
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
