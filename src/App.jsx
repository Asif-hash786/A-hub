import Navbar1 from './pages/Navbar1'
import Hero1 from './pages/Hero1';
import Hero2 from './pages/Hero2';
import Hero3 from './pages/Hero3';
import Lenis from "lenis";
import { useEffect } from 'react';
const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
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