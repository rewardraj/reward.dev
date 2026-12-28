const MAX_LENGTH = 5000;

const passesCaptcha = async (token: string) => {
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET_KEY ?? "",
      response: token,
    }),
  });
  const { success } = await response.json();
  return success === true;
};

const sendEmail = (params: Record<string, string>) =>
  fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: process.env.EMAILJS_SERVICE_ID,
      template_id: process.env.EMAILJS_TEMPLATE_ID,
      user_id: process.env.EMAILJS_PUBLIC_KEY,
      accessToken: process.env.EMAILJS_PRIVATE_KEY,
      template_params: params,
    }),
  });

/** Vercel function behind the contact form. The names match the EmailJS template. */
export const POST = async (request: Request) => {
  const form = await request.formData();
  const field = (name: string) => String(form.get(name) ?? "").trim();

  const params = {
    subject: field("subject"),
    user_name: field("user_name"),
    user_email: field("user_email"),
    message: field("message"),
  };
  const isValid = Object.values(params).every((value) => value && value.length <= MAX_LENGTH);
  if (!isValid) return new Response(null, { status: 400 });

  if (!(await passesCaptcha(field("cf-turnstile-response")))) {
    return new Response(null, { status: 403 });
  }

  const { ok } = await sendEmail(params);
  return new Response(null, { status: ok ? 204 : 502 });
};
