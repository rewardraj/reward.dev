import styles from "./AudienceCard.module.scss";

interface AudienceCardProps {
  image: string;
  title: string;
  description: string;
}

const AudienceCard = ({ image, title, description }: AudienceCardProps) => (
  <article className={styles.card}>
    <img src={image} alt="" loading="lazy" />
    <h3>{title}</h3>
    <p>{description}</p>
  </article>
);

export default AudienceCard;
