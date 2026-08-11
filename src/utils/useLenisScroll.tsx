import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useLenisScroll(
    { wrapperRef, contentRef }:
    {
        wrapperRef: React.RefObject<HTMLElement>,
        contentRef: React.RefObject<HTMLElement>
    }
) {
  useEffect(() => {
    if (!wrapperRef.current || !contentRef.current) return;

    const lenis = new Lenis({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smoothWheel: true,
      // allowNestedScroll: true
      lerp: 0.05,
      wheelMultiplier: 0.7
      // duration: 2,
    });


    const raf = (time: number) => {
      lenis.raf(time*1000);
    };
    
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
        gsap.ticker.remove(raf)
        lenis.destroy();
    };
  }, []);
}