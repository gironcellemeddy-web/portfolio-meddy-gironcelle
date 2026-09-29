// URL d'une image servie par l'optimiseur de Next (redimensionnée, format
// moderne, métadonnées retirées). Qualité 75 : seule valeur autorisée par
// défaut depuis Next 16. Largeurs disponibles : celles de la configuration
// par défaut (640, 750, 828, 1080, 1200, 1920, 2048, 3840).
export function optimizedSrc(src: string, width: number) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

// Jeu de sources pour les grandes vues (visionneuses plein écran).
export function lightboxSrcSet(src: string) {
  return [1080, 1920, 2048].map((w) => `${optimizedSrc(src, w)} ${w}w`).join(", ");
}
