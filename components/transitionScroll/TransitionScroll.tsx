'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react';
import styles from './styles.module.css';

interface TransitionScrollProps {
  threshold?: number;
  reAnimate?: boolean;
  children: ReactNode;
  callBackBefore?: (entry: IntersectionObserverEntry) => void;
  callBackAfter?: (entry: IntersectionObserverEntry) => void;
  baseStyle?: CSSProperties;
  hiddenStyle?: CSSProperties;
  showStyle?: CSSProperties;
  className?: string;
  as?: ElementType;
  [key: string]: unknown;
}

/**
 *
 * Use this component to wrap your content with, and it will apply the hiddenStyle
 * when the element is not intersecting with the page. When the element comes into
 * view, the showStyle will be applied and the element will animate between the two.
 * You can configure all styles using the appropriate props. And some default styles
 * are provided for you to use. You can also alter the percentage of the element
 * that needs to be in view before the animation is triggered, and whether the element
 * will animate again once it is scrolled out of view and back in. A callback can be set
 * to be called when the element is in view. This could be used to lazy load images too!
 *
 * @type {React.FC<InferProps<TransitionScrollTypes>>}
 * @returns {JSX.Element} - The element to animate, and it's children
 *
 * Author: Jan-Willem van Bremen
 * Website: https://jwvbremen.nl/
 * Language: javascript
 *
 */

function TransitionScroll({
  threshold = 0,
  reAnimate = false,
  children,
  callBackBefore = () => {},
  callBackAfter = () => {},
  baseStyle = {},
  hiddenStyle = {
    opacity: 0.5,
    translate: '0 12px',
    filter: 'blur(4px)',
  },
  showStyle = {
    opacity: 1,
    translate: '0 0',
    filter: 'none',
  },
  className = '',
  as = 'div',
  ...props
}: TransitionScrollProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const [style, setStyle] = useState(Object.assign({}, baseStyle, hiddenStyle));
  const [didCallBack, setDidCallBack] = useState(false);

  const Tag = as;

  const options = useMemo(
    () => ({
      root: null,
      rootMargin: '0px',
      threshold: threshold / 100,
    }),
    [threshold],
  );

  const toggleElement = useCallback(
    (entry: IntersectionObserverEntry, observer: IntersectionObserver | null) => {
      if (entry.isIntersecting) {
        setStyle(Object.assign({}, baseStyle, showStyle));
        if (!reAnimate) {
          observer?.unobserve(entry.target);
        }
        if (!didCallBack) {
          callBackBefore(entry);
          const transitionDuration = Number.parseFloat(getComputedStyle(entry.target).transitionDuration) * 1000;
          setTimeout(() => callBackAfter(entry), transitionDuration);
          setDidCallBack(true);
        }
      } else {
        setStyle(Object.assign({}, baseStyle, hiddenStyle));
        setDidCallBack(false);
      }
    },
    [baseStyle, callBackAfter, callBackBefore, didCallBack, hiddenStyle, reAnimate, showStyle],
  );

  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries, observer) => entries.forEach((entry) => toggleElement(entry, observer)),
        options,
      );

      observer.observe(elementRef.current);
    } else {
      toggleElement({
        isIntersecting: true,
        target: elementRef.current,
      } as unknown as IntersectionObserverEntry, null);
    }

    return () => observer?.disconnect();

    // Adding toggleElement to the dependency array causes an infinite loop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Tag ref={elementRef} style={style} className={`${styles.baseStyle} ${className}`} {...props}>
      {children}
    </Tag>
  );
}

export default TransitionScroll;
