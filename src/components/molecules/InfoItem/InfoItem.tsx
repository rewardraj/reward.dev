import type { InfoEntry } from "../../../content/about";
import IconCircle from "../../atoms/IconCircle/IconCircle";
import styles from "./InfoItem.module.scss";

const InfoItem = ({ icon: Icon, title, text, detail }: InfoEntry) => (
  <li className={styles.item}>
    <IconCircle>
      <Icon />
    </IconCircle>
    <div>
      <h4>{title}</h4>
      <p>{text}</p>
      {detail && <p className={styles.detail}>{detail}</p>}
    </div>
  </li>
);

export default InfoItem;
