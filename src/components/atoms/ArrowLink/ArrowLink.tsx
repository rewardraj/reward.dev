import type { ReactNode } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./ArrowLink.module.scss";

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
}

/** Underlined link to another site. */
const ArrowLink = ({ href, children }: ArrowLinkProps) => (
  <a className={styles.link} href={href} target="_blank" rel="noopener noreferrer">
    {children} <FiArrowUpRight aria-hidden="true" />
  </a>
);

export default ArrowLink;
