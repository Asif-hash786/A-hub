import Navbar1 from './pages/Navbar1'
import Hero1 from './pages/Hero1';
import Hero2 from './pages/Hero2';
import Hero3 from './pages/Hero3';
import Lenis from "lenis";
import { useEffect } from 'react';
import gsap from 'gsap';
const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
      lenis.destroy();
    };
  },[])
  return (
    <>
      <Navbar1 />
      <Hero1 />
      <Hero2 />
      <Hero3 />
    </>
  );
};

export default App