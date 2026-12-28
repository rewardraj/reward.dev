import type { ReactNode } from "react";
import { FaFeatherPointed } from "react-icons/fa6";
import styles from "./Eyebrow.module.scss";

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className={styles.eyebrow}>
    <FaFeatherPointed aria-hidden="true" />
    {children}
  </p>
);

export default Eyebrow;
