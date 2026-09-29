// Bouton principal du site (DESIGN.md) : m'écrire par email.
export function ContactButton({
  href = "mailto:gironcellemeddy@gmail.com",
  label = "Me contacter",
  className = "",
}: {
  href?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a href={href} className={`btn btn-primary ${className}`}>
      {label}
    </a>
  );
}
