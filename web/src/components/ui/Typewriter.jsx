import { useEffect, useState } from 'react';

// Types `text` out one character at a time (re-triggers whenever `text` changes,
// e.g. a new hero slide), with a blinking cursor that keeps pulsing once done.
export function Typewriter({ text, speed = 32, startDelay = 150, onComplete, className = '' }) {
  const [shown, setShown] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setShown('');
    setDone(false);
    let i = 0;
    let interval;

    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setShown(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
          onComplete?.();
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span className={className}>
      {shown}
      <span
        aria-hidden="true"
        className={`ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.1em] bg-current align-middle ${
          done ? 'animate-pulse' : 'opacity-100'
        }`}
      />
    </span>
  );
}
