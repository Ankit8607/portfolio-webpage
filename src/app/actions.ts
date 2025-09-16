"use server";

import { z } from "zod";
import { Resend } from "resend";

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function sendEmailAction(formData: FormData): Promise<void> {
  const payload = Object.fromEntries(formData.entries());
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    console.warn("contact: validation failed");
    return;
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const to = process.env.CONTACT_TO_EMAIL ?? "ankitsuthar8607@gmail.com";

  try {
    if (!process.env.RESEND_API_KEY) {
      console.error("contact: missing RESEND_API_KEY env");
    }
    console.log("contact: sending email to", to);
    const { name, email, message } = parsed.data as { name: string; email: string; message: string };
    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to,
      subject: `New inquiry from ${name}`,
      replyTo: email,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<div style="font-family:Inter,system-ui,Arial,sans-serif;line-height:1.6;padding:8px 0;">
        <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
        <p><strong>Message</strong></p>
        <p>${message.replace(/\n/g, '<br/>')}</p>
      </div>`,
    });
    console.log("contact: email sent OK");
    return;
  } catch (err) {
    console.error("contact: send failed", err);
    return;
  }
}


