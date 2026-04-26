import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Classes from "./components/sections/Classes";
import Philosophy from "./components/sections/Philosophy"; // Import Horizontal Scroll
import Footer from "./components/sections/Footer"; // Import Footer

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <main className="w-full bg-stone-50 text-stone-900 font-sans selection:bg-orange-500 selection:text-white">
      <Navbar />
      <Hero />
      <Philosophy />
      <Classes />
      <Footer />
    </main>
  );
}

export default App;
