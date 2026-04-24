import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Sustainability from "./components/Sustainability";
import FabricTypes from "./components/FabricTypes";
import Services from "./components/Services";
import Cta from "./components/Cta";
import Team from "./components/Team";
import Portfolio from "./components/Portfolio";
import Blog from "./components/Blog";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <Hero />
        <About />
        <Sustainability />
        <FabricTypes />
        <Services />
        <Cta />
        <Team />
        <Portfolio />
        <Blog />
      </main>
      <Footer />
    </>
  );
}
