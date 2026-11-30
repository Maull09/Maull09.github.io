"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const targets = ".section-heading, .project-content, .experience-entry, .credential-entry, .moment, .project-page-content section";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;
    const animations = new Set<Animation>();
    const revealed = new Set<Element>();
    let disposed = false;
    let observer: IntersectionObserver | undefined;

    function stop() {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    }

    function observe() {
      stop();
      if (preference.matches) return;
      observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting || disposed || preference.matches || revealed.has(target)) return;
          observer?.unobserve(target);
          revealed.add(target);
          if (target.contains(document.activeElement)) return;
          const animation = target.animate([
            { opacity: 0.2, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" },
          ], { duration: 420, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        });
      }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });
      document.querySelectorAll(targets).forEach((target) => {
        if (revealed.has(target)) return;
        if (target.getBoundingClientRect().top >= window.innerHeight) observer?.observe(target);
        else revealed.add(target);
      });
    }

    observe();
    preference.addEventListener("change", observe);
    return () => {
      disposed = true;
      stop();
      preference.removeEventListener("change", observe);
    };
  }, [pathname]);

  return null;
}
