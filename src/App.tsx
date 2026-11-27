import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { Timeline } from "./components/Timeline";
import { CtaBand } from "./components/CtaBand";
import { SchemesTable } from "./components/SchemesTable";
import { Reveal } from "./components/Reveal";

export default function App() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <Reveal as="div">
          <Intro />
        </Reveal>
        <Timeline />
        <Reveal as="div">
          <CtaBand />
        </Reveal>
        <Reveal as="div">
          <SchemesTable />
        </Reveal>
      </main>
    </div>
  );
}
