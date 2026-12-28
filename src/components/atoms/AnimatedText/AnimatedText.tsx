import type { CSSProperties } from "react";
import { useInView } from "../../../hooks/useInView";
import styles from "./AnimatedText.module.scss";

/** Brings text in one word at a time when it scrolls into view. */
const AnimatedText = ({ children }: { children: string }) => {
  const { ref, inView } = useInView<HTMLSpanElement>();

  return (
    <span ref={ref} className={inView ? styles.visible : undefined}>
      {children.split(" ").map((word, i) => (
        <span key={i}>
          <span className={styles.word} style={{ "--i": i } as CSSProperties}>
            {word}
          </span>{" "}
        </span>
      ))}
    </span>
  );
};

export default AnimatedText;
