import { audience } from "../../../content/audience";
import Reveal from "../../atoms/Reveal/Reveal";
import AudienceCard from "../../molecules/AudienceCard/AudienceCard";
import SectionHeading from "../../molecules/SectionHeading/SectionHeading";
import styles from "./Audience.module.scss";

const Audience = () => (
  <section className={styles.audience}>
    <SectionHeading title={audience.title} centered>
      {audience.intro}
    </SectionHeading>
    <div className={styles.grid}>
      {audience.groups.map((group) => (
        <Reveal key={group.title}>
          <AudienceCard {...group} />
        </Reveal>
      ))}
    </div>
  </section>
);

export default Audience;
