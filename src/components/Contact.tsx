"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mt-20">
      <motion.div className="card rounded-2xl p-6 md:p-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        <h2 className="text-2xl font-semibold mb-3">Contact</h2>
        <div className="mb-3 text-sm text-[hsl(var(--muted))]">
          <a href="https://mail.google.com/mail/?view=cm&to=ankitsuthar8607@gmail.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">ankitsuthar8607@gmail.com</a>
          <span className="mx-2">·</span>
          <a href="tel:+918607989881" className="underline underline-offset-4">+91 8607989881</a>
        </div>
        <p className="text-[hsl(var(--muted))] mb-4">Send a message and I’ll get back to you</p>
        <form className="grid sm:grid-cols-2 gap-4" onSubmit={onSubmit}>
          <input className="rounded-lg border p-3 bg-white/80" placeholder="Your name" name="name" required />
          <input className="rounded-lg border p-3 bg-white/80" placeholder="Your email" name="email" type="email" required />
          <textarea className="rounded-lg border p-3 bg-white/80 sm:col-span-2" placeholder="How can I help?" name="message" rows={4} required />
          <button className="btn btn-accent sm:col-span-2 disabled:opacity-60" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      {status === "success" && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40">
          <div className="card rounded-2xl p-6 md:p-8 max-w-sm text-center">
            <h3 className="text-xl font-semibold mb-2">Message sent</h3>
            <p className="text-[hsl(var(--muted))] mb-4">Thanks! I’ll get back to you shortly.</p>
            <button className="btn btn-accent" onClick={() => setStatus("idle")}>Close</button>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40">
          <div className="card rounded-2xl p-6 md:p-8 max-w-sm text-center">
            <h3 className="text-xl font-semibold mb-2">Something went wrong</h3>
            <p className="text-[hsl(var(--muted))] mb-4">Please try again in a moment.</p>
            <button className="btn btn-accent" onClick={() => setStatus("idle")}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
}


