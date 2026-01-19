import { useScroll, useTransform, MotionValue } from "framer-motion";
import { RefObject } from "react";

interface ParallaxOptions {
  offset?: number;
  direction?: "up" | "down";
}

export const useParallax = (
  ref: RefObject<HTMLElement>,
  options: ParallaxOptions = {}
): MotionValue<number> => {
  const { offset = 50, direction = "up" } = options;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "up" ? [offset, -offset] : [-offset, offset]
  );

  return y;
};

export const useScrollOpacity = (
  ref: RefObject<HTMLElement>
): MotionValue<number> => {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return opacity;
};
