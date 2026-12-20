import Image from "next/image";

// The mark is composed from the two original PDF image layers at their native offsets.
// The wordmark and the isolated T use the PDF's embedded glyph outlines.
export function SignatureT() {
  return (
    <svg className="signature-t" viewBox="0 0 566 700" fill="currentColor" aria-hidden="true">
      <path d="M246 64H0V0H566V64H320V700H246Z" />
    </svg>
  );
}

export function Brand() {
  return (
    <span className="brand" aria-hidden="true">
      <span className="brand-symbol">
        <Image src="/brand/sun.webp" unoptimized alt="" width={355} height={360} loading="eager" />
        <Image src="/brand/architecture.webp" unoptimized alt="" width={569} height={520} loading="eager" />
      </span>
      <span className="brand-name">
        <Image src="/brand/wordmark.svg" unoptimized alt="" width={650} height={186} loading="eager" />
        <SignatureT />
      </span>
    </span>
  );
}
