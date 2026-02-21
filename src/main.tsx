// src/main.tsx — Entry point with GSAP ScrollTrigger animations
import { render } from "preact";
import "./index.css";
import { App } from "./app";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

render(<App />, document.getElementById("app")!);

// Run GSAP animations after first render
requestAnimationFrame(() => {
  // Hero reveal — immediate stagger
  gsap.fromTo(
    ".hero .hero-text > *",
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.12,
      ease: "expo.out",
      delay: 0.2,
    },
  );
  gsap.fromTo(
    ".hero-avatar",
    { opacity: 0, scale: 0.88 },
    { opacity: 1, scale: 1, duration: 1, ease: "expo.out", delay: 0.4 },
  );

  // Section reveal on scroll — slide-up & fade-in
  gsap.utils.toArray<Element>(".reveal").forEach((el) => {
    // Skip hero (already animated)
    if (el.closest(".hero")) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 36 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      },
    );
  });
});
