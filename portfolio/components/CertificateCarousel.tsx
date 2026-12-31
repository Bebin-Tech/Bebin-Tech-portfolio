"use client";

import { Children, Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CertificateCarousel({
  children,
  heading = "Certificate Gallery",
  trackId = "certificate-track",
  shuffle = true,
}: {
  children: ReactNode;
  heading?: string | null;
  trackId?: string;
  shuffle?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const cards = Children.toArray(children);
  const [order, setOrder] = useState<number[] | null>(null);
  const cardCount = cards.length;

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const shuffled = Array.from({ length: cardCount }, (_, index) => index);
      for (let index = shuffle ? shuffled.length - 1 : 0; index > 0; index--) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
      }
      setOrder(shuffled);
    });
    return () => cancelAnimationFrame(frame);
  }, [cardCount, shuffle]);

  useEffect(() => {
    const row = track.current;
    if (!row || paused || !order || cardCount < 2) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previousTime = 0;
    let position = row.scrollLeft;
    let visible = false;
    let loopWidth = 0;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(row);
    const resizeObserver = new ResizeObserver(() => {
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      loopWidth = (row.scrollWidth + gap) / 2;
      position = row.scrollLeft;
    });
    resizeObserver.observe(row);

    const animate = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0;
      previousTime = time;
      if (visible && !document.hidden && !motionPreference.matches && loopWidth > 0) {
        if (Math.abs(row.scrollLeft - position) > 2) position = row.scrollLeft;
        position = (position + elapsed * 0.032) % loopWidth;
        row.scrollLeft = position;
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [paused, order, cardCount]);

  const scrollByStep = (dir: -1 | 1) => {
    const row = track.current;
    if (!row) return;
    row.scrollBy({ left: dir * Math.min(row.clientWidth * 0.8, 400), behavior: "smooth" });
  };

  const orderedCards = order?.length === cardCount ? order.map((index) => cards[index]) : cards;

  return (
    <>
      {heading && (
        <div className="certificate-header-row">
          <h3 className="certificate-heading">{heading}</h3>
          <div className="carousel-controls">
            <button type="button" className="carousel-btn" aria-label="Previous certificates" onClick={() => scrollByStep(-1)}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="carousel-btn" aria-label="Next certificates" onClick={() => scrollByStep(1)}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
      <div
        id={trackId}
        ref={track}
        className="certificate-track"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => setPaused(event.currentTarget.contains(event.relatedTarget))}
      >
        {orderedCards}
        {cardCount > 1 && orderedCards.map((card, index) => <Fragment key={`loop-${index}`}>{card}</Fragment>)}
      </div>
    </>
  );
}
