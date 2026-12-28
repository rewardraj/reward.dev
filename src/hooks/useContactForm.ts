import type { TurnstileInstance } from "@marsidev/react-turnstile";
import confetti from "canvas-confetti";
import { type FormEvent, useEffect, useRef, useState } from "react";

export type Status = "idle" | "sending" | "sent" | "unverified" | "failed";

export const useContactForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const captchaRef = useRef<TurnstileInstance>(null);

  // Celebrates in the colours of Nigeria and Poland, then clears the message.
  useEffect(() => {
    if (status !== "sent") return;
    confetti({
      particleCount: 140,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#008751", "#ffffff", "#dc143c"],
      disableForReducedMotion: true,
    });
    const timer = setTimeout(() => setStatus("idle"), 5000);
    return () => clearTimeout(timer);
  }, [status]);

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
    } catch {
      setStatus("failed");
    } finally {
      captchaRef.current?.reset();
    }
  };

  return { status, captchaRef, handleSubmit };
};
