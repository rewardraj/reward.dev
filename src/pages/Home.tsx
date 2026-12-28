import BackToTop from "../components/atoms/BackToTop/BackToTop";
import About from "../components/organisms/About/About";
import Audience from "../components/organisms/Audience/Audience";
import Contact from "../components/organisms/Contact/Contact";
import Experience from "../components/organisms/Experience/Experience";
import Footer from "../components/organisms/Footer/Footer";
import Hero from "../components/organisms/Hero/Hero";
import LogoStrip from "../components/organisms/LogoStrip/LogoStrip";
import Ventures from "../components/organisms/Ventures/Ventures";
import Vision from "../components/organisms/Vision/Vision";

const Home = () => (
  <>
    <main id="top">
      <Hero />
      <LogoStrip />
      <Experience />
      <About />
      <Ventures />
      <Vision />
      <Audience />
      <Contact />
    </main>
    <Footer />
    <BackToTop />
  </>
);

export default Home;
