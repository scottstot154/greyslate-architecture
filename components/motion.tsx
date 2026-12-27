"use client";

import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    const items = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, {rootMargin: "0px 0px -10%", threshold: .08});
    items.forEach((item) => observer.observe(item));
    return () => { observer.disconnect(); document.documentElement.classList.remove("motion-ready"); };
  }, []);
  return null;
}
