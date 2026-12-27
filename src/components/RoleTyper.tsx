import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * RoleTyper
 *
 * Continuously cycles through professional roles with a character-by-character
 * type / scramble / hold / erase / pause sequence.
 *
 * Sequence (repeated indefinitely):
 *   AI Engineer  -> hold 1500ms -> erase 40ms/char -> pause 300ms
 *   Software Developer -> hold 1500ms -> erase -> pause 300ms
 *   Data Scientist -> hold 1500ms -> erase -> pause 300ms
 *
 * Accessibility:
 *   - The animated text is hidden from screen readers (aria-hidden).
 *   - A static visually-hidden alternative lists all roles.
 *   - With prefers-reduced-motion, animation is disabled and the roles render
 *     as static text.
 */
const ROLES = ['AI Engineer', 'Software Developer', 'Data Scientist'];

const SCRAMBLE_TICK_MS = 20; // scramble frame interval
const SCRAMBLE_FRAMES = 4; // 4 x 20ms = 80ms per character
const HOLD_MS = 1500;
const ERASE_MS = 40; // ms per character when erasing
const PAUSE_MS = 300;

const SCRAMBLE_SET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()[]{}<>,./?\\|-_=+~`';

const randomChar = () =>
  SCRAMBLE_SET[Math.floor(Math.random() * SCRAMBLE_SET.length)];

interface RoleTyperProps {
  className?: string;
}

export function RoleTyper({ className = '' }: RoleTyperProps) {
  const [displayed, setDisplayed] = useState('');
  const [reducedMotion, setReducedMotion] = useState(false);

  const timerRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const intervalRef = useRef<Array<ReturnType<typeof setInterval>>>([]);
  const activeRef = useRef(true);
  const startedRef = useRef(false);
  // Mutable ref for the current role index. Timer closures read this ref so they
  // never observe a stale index, guaranteeing the circular sequence advances.
  const roleIndexRef = useRef(0);

  const clearAll = useCallback(() => {
    timerRef.current.forEach((t) => clearTimeout(t));
    intervalRef.current.forEach((i) => clearInterval(i));
    timerRef.current = [];
    intervalRef.current = [];
  }, []);

  useEffect(() => {
    activeRef.current = true;
    return () => {
      activeRef.current = false;
      clearAll();
    };
  }, [clearAll]);

  // Reduced motion media query.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = () => setReducedMotion(mq.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Reduced motion: render all roles as static text, no animation.
  useEffect(() => {
    if (reducedMotion) {
      clearAll();
      setDisplayed(ROLES.join(', '));
      roleIndexRef.current = 0;
      startedRef.current = false;
    }
  }, [reducedMotion, clearAll]);

  const typeChar = (role: string, pos: number) => {
    if (!activeRef.current || reducedMotion) return;

    // STEP 2 — Hold once the complete role is typed.
    if (pos >= role.length) {
      const hold = setTimeout(() => {
        if (!activeRef.current || reducedMotion) return;
        eraseChar(role, role.length);
      }, HOLD_MS);
      timerRef.current.push(hold);
      return;
    }

    // STEP 1 — Type one character with a brief scramble on the newest char.
    let iterations = 0;
    const scramble = setInterval(() => {
      if (!activeRef.current || reducedMotion) {
        clearInterval(scramble);
        return;
      }
      setDisplayed(role.slice(0, pos) + randomChar());
      iterations += 1;
      if (iterations >= SCRAMBLE_FRAMES) {
        clearInterval(scramble);
        // Resolve into the correct character.
        setDisplayed(role.slice(0, pos + 1));
        const next = setTimeout(() => typeChar(role, pos + 1), 0);
        timerRef.current.push(next);
      }
    }, SCRAMBLE_TICK_MS);
    intervalRef.current.push(scramble as unknown as ReturnType<typeof setInterval>);
  };

  const eraseChar = (role: string, pos: number) => {
    if (!activeRef.current || reducedMotion) return;

    // STEP 4 — Pause once fully erased, then advance to the next role.
    if (pos === 0) {
      const pause = setTimeout(() => {
        if (!activeRef.current || reducedMotion) return;
        const next = (roleIndexRef.current + 1) % ROLES.length;
        roleIndexRef.current = next;
        setDisplayed('');
        typeChar(ROLES[next], 0);
      }, PAUSE_MS);
      timerRef.current.push(pause);
      return;
    }

    // STEP 3 — Erase one character from right to left.
    setDisplayed(role.slice(0, pos - 1));
    const next = setTimeout(() => eraseChar(role, pos - 1), ERASE_MS);
    timerRef.current.push(next);
  };

  // Start the infinite cycle once.
  useEffect(() => {
    if (reducedMotion || startedRef.current) return;
    startedRef.current = true;
    roleIndexRef.current = 0;
    setDisplayed('');
    typeChar(ROLES[0], 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  return (
    <div className={cn('relative', className)}>
      {/* Animated role — hidden from screen readers. */}
      <div
        aria-hidden="true"
        className={cn(
          'pl-2 min-w-[22ch]',
          // Reserve space so the layout does not jump between short and long roles.
        )}
      >
        {displayed}
        {/* Blinking vertical cursor attached to the animated text. */}
        <span className="inline-block w-[1px] bg-current animate-blink" />
      </div>

      {/* Static accessible text alternative for screen readers. */}
      <span className="sr-only">
        AI Engineer, Software Developer, Data Scientist
      </span>
    </div>
  );
}
