"use client";

import { useEffect } from "react";

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 1); break;
      case g: h = (b - r) / d + 3; break;
      case b: h = (r - g) / d + 5; break;
    }
    h /= 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export default function AccentFromImage({ src }: { src: string }) {
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const width = 40; // downscale for speed
      const height = Math.max(1, Math.round((img.height / img.width) * width));
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      const { data } = ctx.getImageData(0, 0, width, height);
      let r = 0, g = 0, b = 0;
      const step = 4;
      for (let i = 0; i < data.length; i += step * 4) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
      }
      const samples = data.length / (step * 4);
      r = Math.round(r / samples);
      g = Math.round(g / samples);
      b = Math.round(b / samples);
      const [h, s, l] = rgbToHsl(r, g, b);
      // push saturation and set comfortable lightness for accent
      const accent = `${h} ${Math.min(70, s + 25)}% ${Math.min(55, Math.max(35, l))}%`;
      document.documentElement.style.setProperty("--accent", accent);
      document.documentElement.style.setProperty("--ring", accent);
    };
  }, [src]);
  return null;
}


