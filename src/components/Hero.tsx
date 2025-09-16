"use client";

import Link from "next/link";
import Image from "next/image";
import { Github, Instagram, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import AccentFromImage from "@/components/AccentFromImage";
import { MagneticButton } from "@/components/MagneticButton";
import { useState } from "react";

export function Hero() {
  const [src, setSrc] = useState<string>("/avatar.png");
  return (
    <section className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-16 items-center">
      <motion.div className="space-y-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5 }}>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">Ankit Kumar</h1>
        <p className="text-lg md:text-xl text-[hsl(var(--muted))] max-w-[60ch]">
          Building AI automations and full‑stack systems. SDE I at Dream11 · Ex‑Quantacus.ai, Simpl · IIT Kharagpur
        </p>
        <div className="flex flex-wrap gap-3">
          <MagneticButton href="#contact">Connect with me to automate your business</MagneticButton>
        </div>
        <div className="flex items-center gap-4 pt-2">
          <Link href="https://www.linkedin.com/in/ankit-kumar-650188190/" target="_blank" aria-label="LinkedIn"><Linkedin className="size-6" /></Link>
          <Link href="https://www.instagram.com/ankitsuthar8607_/" target="_blank" aria-label="Instagram"><Instagram className="size-6" /></Link>
          <Link href="https://github.com/Ankit8607" target="_blank" aria-label="GitHub"><Github className="size-6" /></Link>
        </div>
      </motion.div>
      <motion.div className="relative" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }}>
        <div className="absolute -inset-2 rounded-2xl blur-2xl animate-pulse" style={{ background: "radial-gradient(circle at 60% 20%, hsl(var(--accent) / 0.6), transparent 60%)" }} />
        <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white aspect-[5/6] w-full">
          <Image
            src={src}
            alt="Portrait of Ankit Kumar"
            fill
            sizes="(min-width: 768px) 540px, 100vw"
            priority
            unoptimized
            className="object-cover"
            onError={() => setSrc("/avatar.svg")} />
          <AccentFromImage src={src} />
        </div>
      </motion.div>
    </section>
  );
}


