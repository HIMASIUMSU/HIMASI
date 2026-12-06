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
      <ScrollReveal>
        <WelcomeSection />
      </ScrollReveal>
      <ScrollReveal>
        <Pimpinan />
      </ScrollReveal>
      <ScrollReveal>
        <MomentSection />
      </ScrollReveal>
      <ScrollReveal>
        <Kegiatan />
      </ScrollReveal>
      {/* <Aspirasi /> */}
    </>
  );
};

export default Home;
