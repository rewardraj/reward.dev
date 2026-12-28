import type { ReactNode } from "react";
import styles from "./IconCircle.module.scss";

const IconCircle = ({ children }: { children: ReactNode }) => (
  <span className={styles.circle} aria-hidden="true">
    {children}
  </span>
);

export default IconCircle;
