"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Photo } from "../lib/portfolio";

export default function ProjectGallery({photos}: {photos: Photo[]}) {
  const [viewportRef, embla] = useEmblaCarousel({align: "center", loop: photos.length > 2});
  const [selected, setSelected] = useState(0);
  const onSelect = useCallback(() => setSelected(embla?.selectedScrollSnap() ?? 0), [embla]);
  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect);
    return () => { embla.off("select", onSelect); };
  }, [embla, onSelect]);
  if (!photos.length) return null;
  return <>
    <div className="project-carousel">
      <div className="carousel-viewport" ref={viewportRef}>
        <div className="carousel-track">
          {photos.map((photo, index) => <figure className="carousel-slide" key={`${photo.src}-${index}`}>
            <img src={photo.src} alt={photo.alt} loading="lazy"/>
          </figure>)}
        </div>
      </div>
      <div className="carousel-controls">
        <button className="icon-button" type="button" onClick={() => embla?.scrollPrev()} aria-label="Previous image" title="Previous image"><ChevronLeft/></button>
        <span aria-live="polite">{selected + 1} / {photos.length}</span>
        <button className="icon-button" type="button" onClick={() => embla?.scrollNext()} aria-label="Next image" title="Next image"><ChevronRight/></button>
      </div>
    </div>
    <div className="project-collage">
      {photos.map((photo, index) => <figure key={`${photo.src}-${index}`}><img src={photo.src} alt={photo.alt} loading="lazy"/></figure>)}
    </div>
  </>;
}
