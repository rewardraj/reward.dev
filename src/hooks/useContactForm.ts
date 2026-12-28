import type { TurnstileInstance } from "@marsidev/react-turnstile";
import confetti from "canvas-confetti";
import { type FormEvent, useRef, useState } from "react";

export type Status = "idle" | "sending" | "sent" | "unverified" | "failed";

/** Bursts from the middle of the form, in the colours of Nigeria and Poland. */
const celebrate = (form: HTMLFormElement) => {
  const { left, top, width, height } = form.getBoundingClientRect();
  confetti({
    particleCount: 140,
    spread: 100,
    origin: {
      x: (left + width / 2) / window.innerWidth,
      y: (top + height / 2) / window.innerHeight,
    },
    colors: ["#008751", "#ffffff", "#dc143c"],
    disableForReducedMotion: true,
  });
};

export const useContactForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const captchaRef = useRef<TurnstileInstance>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!captchaRef.current?.getResponse()) {
      setStatus("unverified");
      return;
    }

    setStatus("sending");
    try {
      // The captcha widget adds its token to the form, so FormData includes it.
      const response = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      if (!response.ok) throw new Error(response.statusText);
      form.reset();
      setStatus("sent");
      celebrate(form);
    } catch {
      setStatus("failed");
    } finally {
      captchaRef.current?.reset();
    }
  };

  return { status, captchaRef, handleSubmit };
};
