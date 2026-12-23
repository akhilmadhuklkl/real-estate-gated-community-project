import Link from "next/link";

type BrandMarkProps = { inverse?: boolean };

export function BrandMark({ inverse = false }: BrandMarkProps) {
  return (
    <Link
      className="brand-mark"
      data-inverse={inverse || undefined}
      href="/"
      aria-label="Meadowlyn Grove home"
    >
      <span className="brand-mark__seal" aria-hidden="true">
        MG
      </span>
      <span className="brand-mark__name">
        <strong>Meadowlyn Grove</strong>
      </span>
    </Link>
  );
}
