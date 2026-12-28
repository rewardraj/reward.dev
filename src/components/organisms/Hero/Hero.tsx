import portrait from "../../../assets/portrait.webp";
import { profile } from "../../../content/profile";
import AnimatedText from "../../atoms/AnimatedText/AnimatedText";
import SocialLinks from "../../molecules/SocialLinks/SocialLinks";
import styles from "./Hero.module.scss";

const Hero = () => (
  <section className={styles.hero}>
    <img
      className={styles.portrait}
      src={portrait}
      alt={`Portrait of ${profile.fullName}`}
      width={1006}
      height={1434}
    />
    <div className={styles.copy}>
      <p className={styles.greeting}>
        Hello <span aria-hidden="true">👋</span>, I’m
      </p>
      <h1>{profile.fullName}</h1>
      <p className={styles.intro}>
        <AnimatedText>{profile.intro}</AnimatedText>
      </p>
    </div>
    <div className={styles.social}>
      <SocialLinks variant="solid" />
    </div>
  </section>
);

export default Hero;
