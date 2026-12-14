import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Approach } from "@/components/approach";
import { NotesCta } from "@/components/notes-cta";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Approach />
      <NotesCta />
      <Contact />
    </main>
  );
}
