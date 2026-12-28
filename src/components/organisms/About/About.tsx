import portrait from "../../../assets/portrait-arms-folded.webp";
import { about, education, likes } from "../../../content/about";
import { profile } from "../../../content/profile";
import Reveal from "../../atoms/Reveal/Reveal";
import InfoItem from "../../molecules/InfoItem/InfoItem";
import SectionHeading from "../../molecules/SectionHeading/SectionHeading";
import styles from "./About.module.scss";

const lists = [
  { title: "Education", entries: education },
  { title: "Things I like", entries: likes },
];

const About = () => (
  <section id="about" className={styles.about}>
    <Reveal className={styles.portrait}>
      <img src={portrait} alt={profile.fullName} loading="lazy" />
    </Reveal>
    <div className={styles.content}>
      <SectionHeading eyebrow="About me" title={about.title}>
        {about.story}
      </SectionHeading>
      {lists.map(({ title, entries }) => (
        <Reveal key={title} className={styles.list}>
          <h3>{title}</h3>
          <ul>
            {entries.map((entry) => (
              <InfoItem key={entry.title} {...entry} />
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  </section>
);

export default About;
