import { Download } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ContactButton } from "@/components/ui/ContactButton";

export function Contact() {
  return (
    <section id="contact" className="anchor s-section relative mx-auto w-full max-w-6xl px-5">
      <Reveal>
        <div className="on-ink r-ui relative overflow-hidden bg-ink px-6 py-16 text-paper sm:px-14 sm:py-24">

          <p className="eyebrow mb-5 text-paper/60">/ 05 — Contact</p>
          <h2 className="font-display max-w-2xl text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl">
            Un projet, un poste, une collaboration ?
          </h2>
          <p className="mt-5 max-w-md text-paper/70">
            Disponible pour un poste en communication et marketing digital. Parlons-en.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ContactButton />
            <a
              href="/cv-meddy-gironcelle.pdf"
              download
              className="btn btn-secondary"
            >
              Télécharger le CV <Download className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 border-t border-paper/15 pt-8 text-sm">
            <a
              href="https://www.linkedin.com/in/meddy-gironcelle-5337a02a4"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/meddy.gir_974/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper"
            >
              Instagram
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
