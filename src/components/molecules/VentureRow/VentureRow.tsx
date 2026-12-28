import type { Venture } from "../../../content/ventures";
import ArrowLink from "../../atoms/ArrowLink/ArrowLink";
import Reveal from "../../atoms/Reveal/Reveal";
import styles from "./VentureRow.module.scss";

const VentureRow = ({ name, role, description, image, url }: Venture) => (
  <article className={styles.row}>
    <Reveal className={styles.body}>
      <p className={styles.role}>{role}</p>
      <h3>{name}</h3>
      <p>{description}</p>
      {url && <ArrowLink href={url}>Visit {name}</ArrowLink>}
    </Reveal>
    <Reveal className={styles.media}>
      {image ? (
        <img src={image} alt={`The ${name} app and products sold on it`} loading="lazy" />
      ) : (
        <span aria-hidden="true">{name}</span>
      )}
    </Reveal>
  </article>
);

export default VentureRow;
