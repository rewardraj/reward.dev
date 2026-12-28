import type { ReactNode } from "react";
import styles from "./Field.module.scss";

interface FieldProps {
  label: string;
  children: ReactNode;
}

/** Labels and styles the native input or textarea passed as its child. */
const Field = ({ label, children }: FieldProps) => (
  <label className={styles.field}>
    <span>{label}</span>
    {children}
  </label>
);

export default Field;
