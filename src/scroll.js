"use strict";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
export function setupScroll() {
  gsap.registerPlugin(ScrollTrigger);
  const context = gsap.context(() => {
    gsap.fromTo(".timeline", { "--timeline-progress": 0 }, {
      "--timeline-progress": 1,
      ease: "none",
      scrollTrigger: { trigger: ".timeline", start: "top 85%", end: "bottom 70%", scrub: true }
    });
  });
  const lenis = new Lenis({ smoothWheel: matchMedia("(pointer: fine)").matches, autoRaf: true });
  lenis.on("scroll", ScrollTrigger.update);
  return () => {
    lenis.destroy();
    context.revert();
  };
}
