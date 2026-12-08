import PixelArt from "../assets/DrSolo_PixelArt.webp";
import SocialLinks from "./SocialLinks";
import { site } from "../data/site";

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="glass-bar border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-8 sm:flex-row">
        <div className="flex items-center gap-3">
          <img src={PixelArt} alt="" aria-hidden="true" width="40" height="40" className="pixelated size-10 rounded-xl border border-white/20" />
          <p className="text-sm text-sky/60">
            © {currentYear} <span className="text-ink/80">{site.name}</span>. Made with lots of coffee.
          </p>
        </div>
        <SocialLinks variant="plain" />
      </div>
    </footer>
  );
}

export default Footer;
