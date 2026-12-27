"use client";

import { useEffect } from "react";

export default function HeroNavigation() {
  useEffect(() => {
    const logo = document.querySelector(".hero-brand");
    const header = document.querySelector(".home-header");
    if (!logo || !header) return;
    let observer: IntersectionObserver;
    const observeLogo = () => {
      observer?.disconnect();
      const bottom = header.getBoundingClientRect().bottom;
      observer = new IntersectionObserver(([entry]) => {
        header.classList.toggle("show-brand", entry.boundingClientRect.bottom <= bottom);
      }, {rootMargin: `-${bottom}px 0px 0px`});
      observer.observe(logo);
    };
    const resize = new ResizeObserver(observeLogo);
    resize.observe(header);
    return () => { resize.disconnect(); observer?.disconnect(); };
  }, []);
  return null;
}
