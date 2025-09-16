"use client";

import { motion } from "framer-motion";

export default function Contact({ action }: { action: (formData: FormData) => void | Promise<void> }) {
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
        <form className="grid sm:grid-cols-2 gap-4" action={action}>
          <input className="rounded-lg border p-3 bg-white/80" placeholder="Your name" name="name" required />
          <input className="rounded-lg border p-3 bg-white/80" placeholder="Your email" name="email" type="email" required />
          <textarea className="rounded-lg border p-3 bg-white/80 sm:col-span-2" placeholder="How can I help?" name="message" rows={4} required />
          <button className="btn btn-accent sm:col-span-2" type="submit">Send</button>
        </form>
      </motion.div>
    </section>
  );
}


