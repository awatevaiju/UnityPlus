import Footer from "@/components/Footer";
import MotionRuntime from "@/components/MotionRuntime";
import Nav from "@/components/Nav";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Principles from "@/components/sections/Principles";
import Technology from "@/components/sections/Technology";
import TeraSnow from "@/components/sections/TeraSnow";
import Vision from "@/components/sections/Vision";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Technology />
        <TeraSnow />
        <Principles />
        <Vision />
        <Contact />
      </main>
      <Footer />
      <MotionRuntime />
    </>
  );
}
