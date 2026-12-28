import type { CSSProperties } from "react";
import { experience } from "../../../content/experience";
import ExperienceCard from "../../molecules/ExperienceCard/ExperienceCard";
import SectionHeading from "../../molecules/SectionHeading/SectionHeading";
import styles from "./Experience.module.scss";

const Experience = () => (
  <section id="experience" className={styles.experience}>
    <div className={styles.heading}>
      <SectionHeading eyebrow="Experience" title="Journey through experience" />
    </div>
    <ol className={styles.cards}>
      {experience.map((entry, i) => (
        <li key={`${entry.company}-${entry.role}`} style={{ "--i": i } as CSSProperties}>
          <ExperienceCard entry={entry} index={experience.length - i} />
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;
