import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

/**
 * DecryptedText
 *
 * React Bits-inspired character decryption effect.
 *
 * Renders every character slot up front (so the heading's dimensions stay
 * stable while individual glyphs scramble into place), then resolves the
 * characters one by one when the component enters the viewport.
 *
 * Props mirror the React Bits DecryptedText API:
 *  - text: the final text (newlines split into separate lines)
 *  - animateOn: 'view' (IntersectionObserver) or 'load'
 *  - effect: 'scramble'
 *  - speed: ms per scramble frame
 *  - maxIterations: scramble frames per character before resolving
 *  - sequential: reveal one character after another
 *  - revealDirection: 'start' (from the first character)
 *  - loop: play once (false) or repeat
 */
const SCRAMBLE_SET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()[]{}<>,./?\\|-_=+~`';

const randomChar = () =>
  SCRAMBLE_SET[Math.floor(Math.random() * SCRAMBLE_SET.length)];

interface DecryptedTextProps {
  text: string;
  animateOn?: 'view' | 'load';
  effect?: 'scramble';
  speed?: number;
  maxIterations?: number;
  sequential?: boolean;
  revealDirection?: 'start';
  loop?: boolean;
  className?: string;
}

export function DecryptedText({
  text,
  animateOn = 'view',
  effect = 'scramble',
  speed = 60,
  maxIterations = 10,
  sequential = true,
  revealDirection = 'start',
  loop = false,
  className = '',
}: DecryptedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const cancelledRef = useRef(false);

  const [show, setShow] = useState(animateOn === 'load');
  const [frames, setFrames] = useState<string[][]>([]);
  const [done, setDone] = useState(false);

  // Reduced motion: show the real text immediately, no scrambling.
  const [reducedMotion, setReducedMotion] = useState(false);

  const lines = text.split('\n');
  const matrix = lines.map((line) => line.split(''));

  const clearTimers = useCallback(() => {
    timerRef.current.forEach((t) => clearTimeout(t));
    timerRef.current = [];
  }, []);

  // Initialise the rendered grid to the real text when reduced motion is on.
  useEffect(() => {
    if (reducedMotion) {
      setFrames(matrix);
      setShow(true);
      setDone(true);
    }
  }, [reducedMotion, matrix]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = () => setReducedMotion(mq.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Reveal the container when it enters the viewport (animateOn="view").
  useEffect(() => {
    if (reducedMotion || animateOn !== 'view') {
      if (!reducedMotion) setShow(true);
      return undefined;
    }

    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, animateOn]);

  // Run the decryption sequence once.
  useEffect(() => {
    if (reducedMotion || !show || done || cancelledRef.current) return;

    cancelledRef.current = false;

    // Start from a fully scrambled grid so dimensions are held from frame one.
    setFrames(matrix.map((line) => line.map(() => randomChar())));

    // Build the ordered list of character positions to resolve (start direction).
    const positions: Array<{ li: number; ci: number }> = [];
    matrix.forEach((line, li) => {
      line.forEach((_c, ci) => positions.push({ li, ci }));
    });

    let pi = 0;

    const step = () => {
      if (cancelledRef.current || pi >= positions.length) {
        setDone(true);
        return;
      }

      const { li, ci } = positions[pi];
      const target = matrix[li][ci];
      let iterations = 0;

      const interval = setInterval(() => {
        if (cancelledRef.current) {
          clearInterval(interval);
          return;
        }

        setFrames((prev) =>
          prev.map((line, li2) =>
            line.map((c, ci2) =>
              li2 === li && ci2 === ci ? randomChar() : c
            ),
          ),
        );

        iterations += 1;
        if (iterations >= maxIterations) {
          clearInterval(interval);

          setFrames((prev) =>
            prev.map((line, li2) =>
              line.map((c, ci2) =>
                li2 === li && ci2 === ci ? target : c
              ),
            ),
          );

          pi += 1;
          setTimeout(step, 0);
        }
      }, speed);

      timerRef.current.push(interval as unknown as ReturnType<typeof setTimeout>);
    };

    step();

    return () => {
      cancelledRef.current = true;
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, done, matrix, speed, maxIterations, revealDirection, sequential, clearTimers]);

  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      clearTimers();
    };
  }, [clearTimers]);

  const display = reducedMotion ? matrix : frames;

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ visibility: show ? 'visible' : 'hidden' }}
      aria-hidden="true"
    >
      {(display.length > 0 ? display : matrix).map((line, li) => (
        <div key={li} className="block">
          {(display.length > 0 ? display[li] : matrix[li]).map((char, ci) => (
            <motion.span
              key={ci}
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.1, ease: 'easeOut' }}
              style={{ display: 'inline-block' }}
            >
              {char}
            </motion.span>
          ))}
        </div>
      ))}
    </div>
  );
}
