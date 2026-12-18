import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Impact } from "@/components/sections/impact";
import { Contact } from "@/components/sections/contact";

import { Reveal } from "@/components/animations/reveal";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <Reveal distance={24}>
          <About />
        </Reveal>

        <Reveal distance={24}>
          <Projects />
        </Reveal>

        <Reveal distance={24}>
          <Skills />
        </Reveal>

        <Reveal distance={24}>
          <Experience />
        </Reveal>

        <Reveal distance={24}>
          <Impact />
        </Reveal>

        <Reveal distance={24}>
          <Contact />
        </Reveal>
      </main>

      <Footer />
    </>
  );
}