import { navigation, profile } from "../../../content/profile";
import SocialLinks from "../../molecules/SocialLinks/SocialLinks";
import styles from "./Footer.module.scss";

const Footer = () => (
  <footer className={styles.footer}>
    <SocialLinks variant="outline" />
    <nav aria-label="Footer">
      {navigation.map(({ label, href }) => (
        <a key={href} href={href}>
          {label}
        </a>
      ))}
    </nav>
    <p className={styles.copyright}>
      © {new Date().getFullYear()} {profile.fullName}
    </p>
  </footer>
);

export default Footer;
