import About from "@/components/About";
import CodeShowcase from "@/components/CodeShowcase";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Problems from "@/components/Problems";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Stats from "@/components/Stats";

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[200] rounded-md bg-neon px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Problems />
        <Experience />
        <CodeShowcase />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
