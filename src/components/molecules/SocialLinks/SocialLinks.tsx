import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "../../../content/profile";
import styles from "./SocialLinks.module.scss";

const links = [
  { label: "LinkedIn", href: profile.links.linkedin, icon: FaLinkedinIn },
  { label: "GitHub", href: profile.links.github, icon: FaGithub },
  { label: "Send a message", href: "#contact", icon: FaEnvelope },
];

const SocialLinks = ({ variant }: { variant: "solid" | "outline" }) => (
  <ul className={`${styles.links} ${styles[variant]}`}>
    {links.map(({ label, href, icon: Icon }) => (
      <li key={label}>
        <a
          href={href}
          aria-label={label}
          {...(href.startsWith("http") && { target: "_blank", rel: "me noopener noreferrer" })}
        >
          <Icon aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
