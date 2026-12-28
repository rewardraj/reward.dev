import type { TurnstileInstance } from "@marsidev/react-turnstile";
import { type FormEvent, useRef, useState } from "react";

type Status = "idle" | "sending" | "sent" | "unverified" | "failed";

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
    } catch {
      setStatus("failed");
    } finally {
      captchaRef.current?.reset();
    }
  };

  return { status, captchaRef, handleSubmit };
};
