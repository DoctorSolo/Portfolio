import { MotionConfig } from "framer-motion";
import background from "./assets/Terra5.webp";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Fundo fixo: a arte do Blender, escurecida mais embaixo para o texto ler bem */}
      <div aria-hidden="true" className="fixed inset-0 -z-10">
        <img src={background} alt="" className="h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-linear-to-b from-night/25 via-night/55 to-night/85" />
      </div>

      <Header />
      <main>
        <Home />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
