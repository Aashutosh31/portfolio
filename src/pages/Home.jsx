import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Dashboard } from "../components/sections/Dashboard";
import { Projects } from "../components/sections/Projects";
import { DesktopTools, MoreBuilds, Recognition } from "../components/sections/MoreBuilds";
import { Skills } from "../components/sections/Skills";
import { Principles } from "../components/sections/Principles";
import { Insights } from "../components/sections/Insights";
import { BuildingInPublic } from "../components/sections/BuildingInPublic";
import { Timeline } from "../components/sections/Timeline";
import { Roadmap } from "../components/sections/Roadmap";
import { Contact } from "../components/sections/Contact";

export const Home = ({ setRoute }) => (
  <main>
    <Hero />
    <Projects setRoute={setRoute} />
    <MoreBuilds />
    <DesktopTools />
    <Skills />
    <About />
    <Dashboard />
    <Principles />
    <Roadmap />
    <Timeline />
    <BuildingInPublic />
    <Recognition />
    <Insights />
    <Contact />
  </main>
);
