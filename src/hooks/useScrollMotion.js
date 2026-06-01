import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollMotion = (config) => {
  const elementRef = useRef();

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.to(element, {
        ...config.animation,
        scrollTrigger: {
          trigger: config.trigger || element,
          start: config.start || "top center",
          end: config.end || "bottom center",
          scrub: config.scrub !== undefined ? config.scrub : 1,
          ...config.scrollTrigger
        }
      });
    });

    return () => ctx.revert();
  }, [config]);

  return elementRef;
};

export const useParallaxOrb = (options = {}) => {
  const orbRef = useRef();

  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;

    const ctx = gsap.context(() => {
      gsap.to(orb, {
        y: options.distance || -100,
        x: options.drift || 20,
        scale: options.scaleRange || 0.8,
        rotation: options.rotation || 5,
        scrollTrigger: {
          trigger: orb,
          start: "top bottom",
          end: "bottom top",
          scrub: options.scrub || 2,
        }
      });
    });

    return () => ctx.revert();
  }, [options]);

  return orbRef;
};