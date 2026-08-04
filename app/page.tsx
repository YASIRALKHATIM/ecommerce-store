import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import HowItWorks from "./components/HowItWorks";
import Gallery from "./components/Gallery";
export default function Home() {
  return (
    <>
      <Navbar />
<Hero />
<Gallery />
<HowItWorks />
<Features />
<Testimonials />
<FAQ />
<Footer />
    </>
  );
}