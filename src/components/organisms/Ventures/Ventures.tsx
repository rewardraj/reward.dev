import { ventures } from "../../../content/ventures";
import SectionHeading from "../../molecules/SectionHeading/SectionHeading";
import VentureRow from "../../molecules/VentureRow/VentureRow";
import styles from "./Ventures.module.scss";

const Ventures = () => (
  <section id="ventures" className={styles.ventures}>
    <SectionHeading title="Building companies, shipping products" centered />
    <div className={styles.rows}>
      {ventures.map((venture) => (
        <VentureRow key={venture.name} {...venture} />
      ))}
    </div>
  </section>
);

export default Ventures;
