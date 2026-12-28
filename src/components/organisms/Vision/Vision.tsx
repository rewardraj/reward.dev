import { profile } from "../../../content/profile";
import AnimatedText from "../../atoms/AnimatedText/AnimatedText";
import Eyebrow from "../../atoms/Eyebrow/Eyebrow";
import styles from "./Vision.module.scss";

const Vision = () => (
  <section className={styles.vision}>
    <Eyebrow>Vision</Eyebrow>
    <p>
      <AnimatedText>{profile.vision}</AnimatedText>
    </p>
  </section>
);

export default Vision;
