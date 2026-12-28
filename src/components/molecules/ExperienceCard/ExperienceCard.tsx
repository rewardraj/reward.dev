import type { ExperienceEntry } from "../../../content/experience";
import IconCircle from "../../atoms/IconCircle/IconCircle";
import styles from "./ExperienceCard.module.scss";

interface ExperienceCardProps {
  entry: ExperienceEntry;
  index: number;
}

const ExperienceCard = ({ entry, index }: ExperienceCardProps) => (
  <article className={styles.card}>
    <header>
      <IconCircle>{String(index).padStart(2, "0")}</IconCircle>
      <div>
        <h3>{entry.role}</h3>
        <p>{entry.company}</p>
        <p className={styles.meta}>
          {entry.period} · {entry.location}
        </p>
      </div>
    </header>
    <p className={styles.description}>{entry.description}</p>
  </article>
);

export default ExperienceCard;
