import { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';

const SplitText = ({
  text,
  className = '',
  delay = 50,
  duration = 1.25,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-100px',
  textAlign = 'center',
  tag = 'span',
  onLetterAnimationComplete
}) => {
  const ref = useRef(null);
  const animationCompletedRef = useRef(false);
  const onCompleteRef = useRef(onLetterAnimationComplete);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    if (document.fonts.status === 'loaded') {
      setFontsLoaded(true);
    } else {
      document.fonts.ready.then(() => setFontsLoaded(true));
    }
  }, []);

  const splitText = useCallback((element) => {
    if (!element) return;
    const txt = element.textContent || text || '';
    element.textContent = '';

    const words = txt.split(/\s+/);
    const allSpans: HTMLSpanElement[] = [];

    words.forEach((word, wi) => {
      const wordSpan = document.createElement('span');
      wordSpan.style.display = 'inline-block';
      wordSpan.style.whiteSpace = 'nowrap';

      if (splitType === 'words' || splitType === 'words, chars') {
        wordSpan.dataset.split = 'word';
      }

      const chars = word.split('');
      chars.forEach((char) => {
        const charSpan = document.createElement('span');
        charSpan.style.display = 'inline-block';
        charSpan.dataset.split = 'char';
        charSpan.textContent = char;
        wordSpan.appendChild(charSpan);
        allSpans.push(charSpan);
      });

      element.appendChild(wordSpan);

      if (wi < words.length - 1) {
        const space = document.createTextNode(' ');
        element.appendChild(space);
      }
    });

    return allSpans;
  }, [text, splitType]);

  useEffect(() => {
    if (!ref.current || !text || !fontsLoaded) return;
    if (animationCompletedRef.current) return;

    const el = ref.current;
    const spans = splitText(el);
    if (!spans || spans.length === 0) return;

    const targets = splitType === 'words'
      ? Array.from(el.querySelectorAll('[data-split="word"]'))
      : spans;

    gsap.set(targets, { ...from });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            gsap.to(targets, {
              ...to,
              duration,
              ease,
              stagger: delay / 1000,
              onComplete: () => {
                animationCompletedRef.current = true;
                onCompleteRef.current?.();
              },
              willChange: 'transform, opacity',
              force3D: true,
            });
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [text, delay, duration, ease, splitType, from, to, threshold, rootMargin, fontsLoaded, splitText]);

  const style: React.CSSProperties = {
    textAlign,
    overflow: 'hidden',
    display: 'inline-block',
    whiteSpace: 'normal',
    wordWrap: 'break-word',
    willChange: 'transform, opacity',
  };

  const Tag = (tag || 'p') as keyof JSX.IntrinsicElements;

  return (
    <Tag ref={ref} style={style} className={`split-parent ${className}`}>
      {text}
    </Tag>
  );
};

export default SplitText;
