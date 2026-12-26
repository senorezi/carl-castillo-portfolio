// The pieces every project diagram is drawn with, on a 360-wide canvas so the text
// stays readable on a phone. Colors and highlighting are in diagrams.module.css.
import type { ReactNode } from "react";
import { stepId } from "@/lib/routes";
import styles from "./diagrams.module.css";

type Box = {
  x: number;
  y: number;
  w: number;
  h?: number;
  title: string;
  sub?: string;
  /** The step that lights this up. */
  step?: number;
  /** Not running yet: a dashed outline. */
  dashed?: boolean;
};

const dash = (dashed?: boolean) => (dashed ? styles.dashed : undefined);

function Label({ x, y, title, sub }: { x: number; y: number; title: string; sub?: string }) {
  return (
    <>
      <text x={x} y={sub ? y - 2 : y + 5} className={styles.title}>
        {title}
      </text>
      {sub && (
        <text x={x} y={y + 14} className={styles.sub}>
          {sub}
        </text>
      )}
    </>
  );
}

export function Node({ x, y, w, h = 48, title, sub, step, dashed }: Box) {
  return (
    <g data-step={step}>
      <rect x={x} y={y} width={w} height={h} rx={8} className={`${styles.node} ${dash(dashed) ?? ""}`} />
      <Label x={x + w / 2} y={y + h / 2} title={title} sub={sub} />
    </g>
  );
}

/** A database: the usual cylinder. */
export function Store({ x, y, w, h = 60, title, sub, step, children }: Box & { children?: ReactNode }) {
  const r = 7;
  return (
    <g data-step={step}>
      <path
        d={`M${x} ${y + r}a${w / 2} ${r} 0 0 1 ${w} 0v${h - 2 * r}a${w / 2} ${r} 0 0 1 ${-w} 0z`}
        className={styles.node}
      />
      <path d={`M${x} ${y + r}a${w / 2} ${r} 0 0 0 ${w} 0`} className={styles.rim} />
      <Label x={x + w / 2} y={y + h / 2 + r} title={title} sub={sub} />
      {children}
    </g>
  );
}

/** A boundary around other parts: the server, or an account on it. */
export function Zone({ x, y, w, h, title, filled, dashed }: Box & { h: number; filled?: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={filled ? 8 : 12}
        className={`${filled ? styles.area : styles.boundary} ${dash(dashed) ?? ""}`}
      />
      <text x={x + 12} y={y + 20} className={styles.zone}>
        {title}
      </text>
    </g>
  );
}

/** An arrow along the points; the data moves in its direction. */
export function Flow({ d, step, dashed, both }: { d: string; step?: number; dashed?: boolean; both?: boolean }) {
  return (
    <g data-step={step}>
      <path
        d={d}
        className={`${styles.flow} ${dash(dashed) ?? ""}`}
        markerEnd="url(#arrow)"
        markerStart={both ? "url(#arrow)" : undefined}
      />
    </g>
  );
}

/** A step's number: a link to its note. */
export function Mark({ n, x, y, title }: { n: number; x: number; y: number; title: string }) {
  return (
    <a href={`#${stepId(n)}`} aria-label={`Step ${n}: ${title}`} data-step={n} className={styles.mark}>
      <circle cx={x} cy={y} r={14} className={styles.hit} />
      <circle cx={x} cy={y} r={10} className={styles.disc} />
      <text x={x} y={y + 4} className={styles.number}>
        {n}
      </text>
    </a>
  );
}

export function Canvas({ height, label, children }: { height: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 360 ${height}`} role="group" aria-label={label} className={styles.canvas}>
      <defs>
        <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0 8 4 0 8Z" className={styles.head} />
        </marker>
      </defs>
      {children}
    </svg>
  );
}
