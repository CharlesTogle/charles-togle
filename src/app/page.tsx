import Background from "./components/Background";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import MoreBuilds from "./components/MoreBuilds";
import Wins from "./components/Wins";

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <MoreBuilds />
      <Wins />
      <Background />
      <Contact />
    </>
  );
}
