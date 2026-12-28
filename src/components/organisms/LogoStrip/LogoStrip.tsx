import { companies } from "../../../content/profile";
import styles from "./LogoStrip.module.scss";

/** Endless marquee. It slides by half its width, so identical copies hide the restart. */
const LogoStrip = () => (
  <section className={styles.strip} aria-label="Companies I have built or worked with">
    <div className={styles.track}>
      {[0, 1, 2, 3].map((copy) => (
        <ul key={copy} aria-hidden={copy > 0}>
          {companies.map((company) => (
            <li key={company}>{company}</li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);

export default LogoStrip;
