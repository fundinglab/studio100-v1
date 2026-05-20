import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Leadership from "@/components/Leadership";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <LogoMarquee />
      <Services />
      <Projects />
      <About />
      <Leadership />
      <Team />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
