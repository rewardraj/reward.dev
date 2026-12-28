import type { ReactNode } from "react";
import { useInView } from "../../../hooks/useInView";
import styles from "./Reveal.module.scss";

interface RevealProps {
  children: ReactNode;
  className?: string;
}

/** Fades its children up when they scroll into view. */
const Reveal = ({ children, className = "" }: RevealProps) => {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className={`${styles.reveal} ${inView ? styles.visible : ""} ${className}`}>
      {children}
    </div>
  );
};

export default Reveal;
