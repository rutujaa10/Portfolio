import { motion, useTransform, type MotionValue } from "motion/react";

/**
 * Character-by-character float-up reveal (the React Bits "ScrollFloat" effect),
 * driven by an external scroll-progress value instead of GSAP ScrollTrigger.
 *
 * The hero headline lives inside a `position: sticky` stage, so its box never
 * moves relative to the viewport while the page scrolls. ScrollTrigger's
 * start/end offsets ("center bottom+=50%") would resolve once at mount and
 * never advance, so the reveal would either be stuck or fire instantly.
 * ScrollVideo already publishes its own 0 -> 1 progress for the frame
 * sequence, so the reveal scrubs off that and stays in sync with the robot.
 */

/** GSAP's `back.inOut(2)` — the same overshoot the reference snippet uses. */
const backInOut = (t: number) => {
  const s = 2 * 1.525;
  const x = t * 2;
  if (x < 1) return 0.5 * (x * x * ((s + 1) * x - s));
  const y = x - 2;
  return 0.5 * (y * y * ((s + 1) * y + s) + 2);
};

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  /**
   * This project has no @types/react installed, so TS never learns that JSX
   * strips `key` from props and flags it as an excess property. Declaring it
   * here keeps the reserved prop legal without touching the dependency tree.
   */
  key?: number;
}

function Char({ char, progress, start, end }: CharProps) {
  const range = [start, end];
  const opts = { clamp: true, ease: backInOut };

  const opacity = useTransform(progress, range, [0, 1], { clamp: true });
  const y = useTransform(progress, range, ["120%", "0%"], opts);
  const scaleY = useTransform(progress, range, [2.3, 1], opts);
  const scaleX = useTransform(progress, range, [0.7, 1], opts);

  return (
    <motion.span
      className="inline-block will-change-[opacity,transform]"
      style={{ opacity, y, scaleY, scaleX, transformOrigin: "50% 0%" }}
    >
      {char === " " ? " " : char}
    </motion.span>
  );
}

interface ScrollFloatTextProps {
  children: string;
  /** Scroll progress, 0 -> 1, that the reveal scrubs against. */
  progress: MotionValue<number>;
  /** Slice of that progress the whole reveal plays out over. */
  rangeStart?: number;
  rangeEnd?: number;
  /** Per-character delay and per-character travel time, in shared units. */
  stagger?: number;
  duration?: number;
  /**
   * Total characters across every line, and how many precede this one, so a
   * headline split over several lines keeps one continuous stagger. Each line
   * needs its own element because `overflow-hidden` has to mask per line —
   * one shared mask would let a rising character sit visibly in the line below.
   */
  totalChars?: number;
  charOffset?: number;
  className?: string;
}

export function ScrollFloatText({
  children,
  progress,
  rangeStart = 0,
  rangeEnd = 0.1,
  stagger = 0.03,
  duration = 1,
  totalChars,
  charOffset = 0,
  className = "",
}: ScrollFloatTextProps) {
  const chars = [...children];
  const count = totalChars ?? chars.length;
  const total = duration + stagger * Math.max(0, count - 1);
  const span = rangeEnd - rangeStart;

  return (
    <span className={`block overflow-hidden ${className}`}>
      {chars.map((char, i) => {
        const offset = stagger * (charOffset + i);
        return (
          <Char
            key={i}
            char={char}
            progress={progress}
            start={rangeStart + (span * offset) / total}
            end={rangeStart + (span * (offset + duration)) / total}
          />
        );
      })}
    </span>
  );
}
