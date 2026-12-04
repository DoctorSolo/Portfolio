import { socials } from "../data/site";

const styles = {
  pill: "glass rounded-full p-3 text-ink transition hover:bg-white/15 hover:text-aqua",
  plain: "p-1 text-sky/60 transition-colors hover:text-aqua",
};

function SocialLinks({ variant = "pill", size = 20 }) {
  return (
    <ul className="flex flex-wrap items-center gap-3">
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={`block ${styles[variant]}`}>
            <Icon size={size} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
