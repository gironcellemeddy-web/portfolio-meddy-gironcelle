"use client";

import { useEffect, useRef, useState } from "react";
import { LiquidMetal } from "@paper-design/shaders-react";
import { useEffectsTier } from "@/hooks/useEffectsTier";

/**
 * Nom de l'accueil en métal liquide : la seule animation signature du site
 * (DESIGN.md).
 *
 * Le titre HTML reste toujours dans la page (référencement, lecteurs d'écran,
 * affichage immédiat). Le masque du shader est dessiné avec EXACTEMENT la
 * typographie calculée du titre (taille, graisse, capitales, interlettrage),
 * si bien que le passage du texte au métal ne change ni la forme ni la taille
 * des lettres. Les deux se croisent en fondu. Si quoi que ce soit échoue, le
 * titre reste visible tel quel.
 */

type Mask = { url: string; width: number; height: number };

function applyTransform(text: string, transform: string) {
  if (transform === "uppercase") return text.toLocaleUpperCase("fr-FR");
  if (transform === "lowercase") return text.toLocaleLowerCase("fr-FR");
  return text;
}

function renderTextMask(source: HTMLElement, text: string, width: number, height: number): Mask | null {
  const cs = getComputedStyle(source);
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.scale(dpr, dpr);

  // Même police, même taille, même graisse, même interlettrage que le titre.
  ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  if ("letterSpacing" in ctx && cs.letterSpacing !== "normal") {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing;
  }
  ctx.fillStyle = "#fff"; // masque : blanc opaque, la couleur vient du shader
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  const label = applyTransform(text, cs.textTransform);
  const m = ctx.measureText(label);
  // Centrage optique des glyphes dans la hauteur du titre.
  const y = height / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  ctx.fillText(label, width / 2, y);

  return { url: canvas.toDataURL("image/png"), width, height };
}

function token(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

export function LiquidName({ text }: { text: string }) {
  const tier = useEffectsTier();
  const hostRef = useRef<HTMLDivElement>(null);
  const [mask, setMask] = useState<Mask | null>(null);
  const [tint, setTint] = useState("#ffffff");
  const [shown, setShown] = useState(false);

  // Teinte du métal : jeton --metal-tint (argent en sombre, graphite en clair).
  useEffect(() => {
    const read = () => setTint(token("--metal-tint", "#ffffff"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  // Construit (et reconstruit au redimensionnement) le masque de texte.
  useEffect(() => {
    if (tier === "off") return;
    let cancelled = false;

    const build = async () => {
      try {
        await document.fonts.ready;
      } catch {
        /* police indisponible : on dessine avec la police de repli */
      }
      const host = hostRef.current;
      const source = host?.parentElement?.querySelector<HTMLElement>("[data-liquid-target]");
      if (!host || !source || cancelled) return;
      const r = host.getBoundingClientRect();
      if (r.width < 40 || r.height < 10) return;
      const m = renderTextMask(source, text, Math.round(r.width), Math.round(r.height));
      if (!cancelled && m) setMask(m);
    };

    void build();
    let t: number | undefined;
    const onResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => void build(), 250);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, [text, tier]);

  // Fondu croisé : le titre s'efface pendant que le métal apparaît.
  useEffect(() => {
    const target = hostRef.current?.parentElement?.querySelector<HTMLElement>(
      "[data-liquid-target]",
    );
    const active = !!mask && tier !== "off";
    const id = window.setTimeout(() => setShown(active), 60);
    if (target) {
      target.style.transition = "opacity 700ms ease-out";
      target.style.opacity = active ? "0" : "";
    }
    return () => {
      window.clearTimeout(id);
      if (target) target.style.opacity = "";
    };
  }, [mask, tier]);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        opacity: shown ? 1 : 0,
        transition: "opacity 700ms ease-out",
        filter: "var(--metal-filter)",
      }}
    >
      {mask && tier !== "off" && (
        <LiquidMetal
          image={mask.url}
          width={mask.width}
          height={mask.height}
          colorBack="#00000000"
          colorTint={tint}
          // Métal brossé sobre : transitions très douces (pas de ligne
          // d'horizon), aucune irisation colorée, reflets larges et lents.
          repetition={1.2}
          softness={0.85}
          distortion={0}
          contour={0.1}
          shiftRed={0}
          shiftBlue={0}
          angle={90}
          speed={0.18}
          scale={1}
          fit="cover"
        />
      )}
    </div>
  );
}
