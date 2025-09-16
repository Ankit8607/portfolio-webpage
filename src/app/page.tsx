import { sendEmailAction } from "./actions";
import { Hero } from "@/components/Hero";
import { AboutAndServices } from "@/components/Sections";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="container px-6 py-16 md:py-24">
      <Hero />
      <AboutAndServices />
      <Contact action={sendEmailAction} />
    </main>
  );
}
