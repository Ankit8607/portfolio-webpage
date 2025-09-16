import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    if (!process.env.CONTACT_TO_EMAIL) {
      return NextResponse.json({ error: "CONTACT_TO_EMAIL not configured" }, { status: 500 });
    }

    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL,
      subject: `New inquiry from ${name}`,
      replyTo: email,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<div style="font-family:Inter,system-ui,Arial,sans-serif;line-height:1.6;padding:8px 0;">
        <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
        <p><strong>Message</strong></p>
        <p>${message.replace(/\n/g, '<br/>')}</p>
      </div>`,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}


