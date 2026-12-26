import Image from "next/image";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-mark ${className}`}>
      <Image src="/images/brand-mark.png" alt="Dragón tecnológico QUETZDRAK formando una Q" width={96} height={96} priority />
    </span>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand ${compact ? "brand-compact" : ""}`}>
      <BrandMark />
      <span className="brand-copy">
        <strong>QUETZDRAK</strong>
        {!compact && <small>TECHNOLOGY &amp; DIGITAL CREATIVE STUDIO</small>}
      </span>
    </span>
  );
}
