import { About, Experience } from "@/components/About";
import { Automation } from "@/components/Automation";
import { Contact, Footer } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Motion } from "@/components/Motion";
import { Splash } from "@/components/Splash";
import { Works } from "@/components/Works";
import { Workstation } from "@/components/Workstation";

export default function Home() {
  return (
    <>
      <Splash />
      <Header />
      <main>
        <Hero />
        <Works />
        <Automation />
        <About />
        <Experience />
        <Workstation />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
