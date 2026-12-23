import Link from "next/link";

type BrandMarkProps = { inverse?: boolean };

export function BrandMark({ inverse = false }: BrandMarkProps) {
  return (
    <Link
      className="brand-mark"
      data-inverse={inverse || undefined}
      href="/"
      aria-label="Thalivoryn Grove home"
    >
      <span className="brand-mark__seal" aria-hidden="true">
        TG
      </span>
      <span className="brand-mark__name">
        <strong>Thalivoryn Grove</strong>
        <small>Portfolio concept</small>
      </span>
    </Link>
  );
}
