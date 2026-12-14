import { useEffect } from "react";

const SELECTOR = [
  ".section-heading",
  ".about-text",
  ".about-highlight",
  ".tech-card",
  ".tech-note",
  ".project-card",
  ".contact > *",
].join(", ");

function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            entry.target.style.setProperty("--reveal-delay", `${i * 90}ms`);
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("reveal");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

export default useReveal;