"use client";
// "Order of the Day": a vertical line down the centre with a gold node per moment. The moments alternate sides —
// time, what & where on one side, the moment's line-drawn icon on the other (same on phones and desktop).
import { timelineIcon } from "@/lib/timeline";

type Item = { time: string; label: string; place?: string; note?: string; icon?: string };

export default function Timeline({ items }: { items: Item[] }) {
  return (
    <ol className="tl reveal">
      {items.map((s, i) => {
        const icon = timelineIcon(s);
        return (
          <li key={s.label + i} className={`tl-item${i % 2 ? " is-flip" : ""}`}>
            <span className="tl-media" aria-hidden>
              {icon && <span className="tl-icon" style={{ WebkitMaskImage: `url("${icon}")`, maskImage: `url("${icon}")` }} />}
            </span>
            <span className="tl-node" aria-hidden />
            <span className="tl-text">
              <span className="tl-time">{s.time}</span>
              <span className="tl-label">{s.label}</span>
              {s.place && <span className="tl-place">{s.place}</span>}
              {s.note && <span className="tl-note">{s.note}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
