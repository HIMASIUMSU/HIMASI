import { Link } from "react-router-dom";
import Hero from "../sections/Hero";
import Pimpinan from "../sections/Pimpinan";
import Kegiatan from "../sections/Kegiatan";
// import Aspirasi from "../sections/Aspirasi";
import MomentSection from "../sections/MomentSection";
import WelcomeSection from "../sections/WelcomeSection";
import ScrollReveal from "../components/ScrollReveal";

const Home = () => {
  return (
    <>
      <Hero />
      <ScrollReveal className="seamless-section-wrapper">
        <WelcomeSection />
      </ScrollReveal>
      <ScrollReveal className="pimpinan-seamless-wrapper">
        <Pimpinan />
      </ScrollReveal>
      <ScrollReveal>
        <MomentSection />
      </ScrollReveal>
      <ScrollReveal className="seamless-section-wrapper">
        <Kegiatan />
      </ScrollReveal>
      {/* <Aspirasi /> */}
    </>
  );
};

export default Home;
