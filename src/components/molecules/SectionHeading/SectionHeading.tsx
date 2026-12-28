import type { ReactNode } from "react";
import Eyebrow from "../../atoms/Eyebrow/Eyebrow";
import Reveal from "../../atoms/Reveal/Reveal";
import styles from "./SectionHeading.module.scss";

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  centered?: boolean;
  children?: ReactNode;
}

const SectionHeading = ({ title, eyebrow, centered, children }: SectionHeadingProps) => (
  <Reveal>
    <header className={`${styles.heading} ${centered ? styles.centered : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {children && <p className={styles.text}>{children}</p>}
    </header>
  </Reveal>
);

export default SectionHeading;
