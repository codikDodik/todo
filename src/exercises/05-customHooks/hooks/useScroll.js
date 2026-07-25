import { useRef, useEffect } from "react";


export default function useScroll(parentRef, childRef, callback) {
  const observer = useRef();

  useEffect(() => {
    if (!parentRef.current || !childRef.current) return;

    const options = {
      root: parentRef.current,
      rootMargin: "0px",
      threshold: 0,
    };

    observer.current = new IntersectionObserver(([target]) => {
      if (target.isIntersecting) {
        callback();
      }
    }, options);

    observer.current.observe(childRef.current);

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [callback, parentRef, childRef]);
}