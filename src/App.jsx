import Hero from "./components/Hero";
import About from "./components/About";
import Apps from "./components/Apps";
import WhyWellnex from "./components/WhyWellnex";
import ComingSoon from "./components/ComingSoon";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Apps />
      <WhyWellnex />
      <ComingSoon />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
