import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import styles from "./BackToTop.module.scss";

/** Floating button that appears once the first screen has been scrolled past. */
const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href="#top"
      className={`${styles.fab} ${visible ? styles.visible : ""}`}
      aria-label="Back to top"
    >
      <FiArrowUp aria-hidden="true" />
    </a>
  );
};

export default BackToTop;
