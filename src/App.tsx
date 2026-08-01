import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Resume from "./components/sections/Resume";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import Music from "./components/sections/Music";
import { Analytics } from "@vercel/analytics/react";
import { useLenis } from "./hooks/useLenis";

/**
 * The main component of the application.
 * Renders all the sections of the page.
 */
function App() {
  useLenis();

  return (
    <>
      <Analytics />
      <Header />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Resume />
      <Contact />
      <Footer />
      <Music />
    </>
  );
}

export default App;
