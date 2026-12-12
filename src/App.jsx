import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import FanVoices from "./components/FanVoices";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import NewsLetter from "./components/NewsLetter";
import Footer from "./components/Footer";
import Events from "./components/Events";

function App() {
  return (
    <>
      <NavBar />
      <Hero />
      <Events />
      <Features />
      <FanVoices />
      <Pricing />
      <FAQ />
      <NewsLetter />
      <Footer />
    </>
  );
}

export default App;
