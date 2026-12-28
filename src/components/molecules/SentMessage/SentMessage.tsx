import styles from "./SentMessage.module.scss";

const SentMessage = () => (
  <div className={styles.sent} role="status">
    <svg viewBox="0 0 52 52" aria-hidden="true">
      <circle cx="26" cy="26" r="25" pathLength="1" />
      <path d="M15 27l8 8 15-17" pathLength="1" />
    </svg>
    <h3>Message sent</h3>
    <p>Thank you for reaching out. I’ll get back to you soon.</p>
  </div>
);

export default SentMessage;
