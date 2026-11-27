import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { Timeline } from "./components/Timeline";
import { CtaBand } from "./components/CtaBand";
import { SchemesTable } from "./components/SchemesTable";

export default function App() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Timeline />
        <CtaBand />
        <SchemesTable />
      </main>
    </div>
  );
}
