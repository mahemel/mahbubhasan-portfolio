
import About from "@/components/About";
import Banner from "@/components/Banner";
import Career from "@/components/Career";
import ContactSection from "@/components/Contact";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";


export default function Home() {
  return (
    <>
      <Banner />
      <About />
      <Career />
      <Skills />
      <Projects />
      <ContactSection />
    </>
  );
}
