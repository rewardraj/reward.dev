import type { ReactNode } from "react";
import { FiCheckCircle } from "react-icons/fi";
import styles from "./Toast.module.scss";

const Toast = ({ children }: { children: ReactNode }) => (
  <p className={styles.toast} role="status">
    <FiCheckCircle aria-hidden="true" />
    {children}
  </p>
);

export default Toast;
