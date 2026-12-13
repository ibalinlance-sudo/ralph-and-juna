"use client";
// "Our Story in Frames": a swipe carousel. One portrait photo in the centre with its neighbours peeking in at the
// sides; swipe (or use the arrows / thumbnails) to move left and right. Tap the centre photo to see it full screen.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useWedding } from "./WeddingProvider";
import { IconCopy } from "./Icons";
import { useToast, copyText } from "./useToast";

// photos never shown in "Our Story in Frames", even if they are in the gallery list
const HIDDEN = new Set<string>([]);
const isHidden = (src: string) => {
  try { return HIDDEN.has(decodeURI(src.split(/[?#]/)[0])); } catch { return HIDDEN.has(src); }
};
const pad = (n: number) => String(n).padStart(2, "0");

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null); // lightbox
  const [cur, setCur] = useState(0); // photo in the centre of the carousel
  const wedding = useWedding();
  const srcs = useMemo(() => wedding.photos.gallery.filter((s) => !isHidden(s)), [wedding.photos.gallery]);
  const n = srcs.length;
  const toast = useToast();
  const track = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + n) % n)), [n]);

  /** Scroll the carousel so photo i sits in the centre. */
  const show = useCallback((i: number) => {
    const el = track.current;
    const slide = el?.children[Math.max(0, Math.min(n - 1, i))] as HTMLElement | undefined;
    if (!el || !slide) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [n]);

  // which photo is centred: the slide whose middle is closest to the track's middle
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0, dist = Infinity;
        Array.from(el.children).forEach((c, i) => {
          const s = c as HTMLElement, d = Math.abs(s.offsetLeft + s.clientWidth / 2 - mid);
          if (d < dist) { dist = d; best = i; }
        });
        setCur(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [n]);

  // keep the active thumbnail in view (scrolls only the strip, never the page)
  useEffect(() => {
    const strip = thumbs.current, t = strip?.children[cur] as HTMLElement | undefined;
    if (!strip || !t) return;
    strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.clientWidth) / 2, behavior: "smooth" });
  }, [cur]);

  useEffect(() => {
    if (idx === null) return;
    document.body.classList.add("locked");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("locked"); };
  }, [idx, go]);

  return (
    <section id="gallery" className="section sec-cream grain gal-sec">
      <div className="container">
        <header className="sec-head reveal">
          <p className="eyebrow">Moments</p>
          <h2 className="title">Our <em>Story</em> in Frames</h2>
          <div className="rule" />
        </header>
        {wedding.hashtag && (
          <div className="gal-tag reveal">
            <p className="gal-tag-hint">Help us capture! Please share your photos and videos with us using our official hashtag</p>
            <p className="gal-tag-name">
              {wedding.hashtag}
              <button type="button" className="gal-tag-copy" aria-label="Copy hashtag" title="Copy hashtag"
                onClick={async () => (await copyText(wedding.hashtag)) && toast.show("Hashtag copied")}>
                <IconCopy />
              </button>
            </p>
          </div>
        )}
      </div>

      {n > 0 && (
        <div className="gal-car reveal">
          <div className="gal-track" ref={track} aria-roledescription="carousel" aria-label="Our photos">
            {srcs.map((src, i) => (
              <button key={src + i} type="button" className={`gal-slide${i === cur ? " is-on" : ""}`}
                aria-label={`Photo ${i + 1} of ${n}${i === cur ? " — open full screen" : ""}`}
                onClick={() => (i === cur ? setIdx(i) : show(i))}>
                <img src={src} alt="" loading={i < 2 ? "eager" : "lazy"} decoding="async" draggable={false} />
                <span className="gal-num" aria-hidden>{pad(i + 1)}<small> of {pad(n)}</small></span>
              </button>
            ))}
          </div>

          {n > 1 && (
            <>
              <div className="gal-nav">
                <button type="button" className="gal-arrow" aria-label="Previous photo" onClick={() => show(cur - 1)} disabled={cur === 0}>‹</button>
                <span className="gal-hint">Swipe to explore</span>
                <button type="button" className="gal-arrow" aria-label="Next photo" onClick={() => show(cur + 1)} disabled={cur === n - 1}>›</button>
              </div>
              <div className="gal-thumbs" ref={thumbs}>
                {srcs.map((src, i) => (
                  <button key={src + i} type="button" className={`gal-thumb${i === cur ? " is-on" : ""}`}
                    aria-label={`Show photo ${i + 1}`} aria-current={i === cur} onClick={() => show(i)}>
                    <img src={src} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setIdx(null)}>
          <img src={srcs[idx]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lb-btn lb-close" aria-label="Close" onClick={() => setIdx(null)}>✕</button>
          <button className="lb-btn lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
          <button className="lb-btn lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
          <div className="lb-count">{idx + 1} / {n}</div>
        </div>
      )}
      {toast.node}
    </section>
  );
}
