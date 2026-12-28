import { Turnstile } from "@marsidev/react-turnstile";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { profile } from "../../../content/profile";
import { type Status, useContactForm } from "../../../hooks/useContactForm";
import ArrowLink from "../../atoms/ArrowLink/ArrowLink";
import Button from "../../atoms/Button/Button";
import Field from "../../atoms/Field/Field";
import Reveal from "../../atoms/Reveal/Reveal";
import ChoiceGroup from "../../molecules/ChoiceGroup/ChoiceGroup";
import SectionHeading from "../../molecules/SectionHeading/SectionHeading";
import SentMessage from "../../molecules/SentMessage/SentMessage";
import styles from "./Contact.module.scss";

const subjects = ["Partnership", "Investment", "Project collaboration", "Job opportunity", "Other"];

const errors: Partial<Record<Status, string>> = {
  unverified: "Please complete the security check, then send again.",
  failed: "Your message wasn’t sent. Please try again, or reach me on LinkedIn.",
};

const Contact = () => {
  const { status, captchaRef, handleSubmit } = useContactForm();
  const [started, setStarted] = useState(false);

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.intro}>
        <SectionHeading eyebrow="Contact" title="Let’s build something">
          Have a venture, a partnership or a product in mind? Tell me about it.
        </SectionHeading>
        <Reveal>
          <ArrowLink href={profile.links.linkedin}>Connect on LinkedIn</ArrowLink>
        </Reveal>
      </div>
      <Reveal className={styles.stack}>
        {/* The captcha only appears once someone starts using the form. */}
        <form
          className={`${styles.form} ${status === "sent" ? styles.hidden : ""}`}
          onSubmit={handleSubmit}
          onFocus={() => setStarted(true)}
        >
          <ChoiceGroup legend="What is it about?" name="subject" options={subjects} />
          <div className={styles.row}>
            <Field label="Your name">
              <input name="user_name" autoComplete="name" placeholder="Full name" required />
            </Field>
            <Field label="Your email">
              <input
                name="user_email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
              />
            </Field>
          </div>
          <Field label="Your message">
            <textarea name="message" placeholder="A few lines about your idea" required />
          </Field>
          {started && (
            <Turnstile
              ref={captchaRef}
              siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
              options={{ theme: "dark" }}
            />
          )}
          <div className={styles.submit}>
            <Button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
              <FiArrowUpRight aria-hidden="true" />
            </Button>
            <p role="alert" className={styles.error}>
              {errors[status]}
            </p>
          </div>
        </form>
        {status === "sent" && <SentMessage />}
      </Reveal>
    </section>
  );
};

export default Contact;
