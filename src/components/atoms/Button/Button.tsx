import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.scss";

const Button = (props: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button className={styles.button} {...props} />
);

export default Button;
