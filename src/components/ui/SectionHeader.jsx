/**
 * Editorial section eyebrow + serif heading + optional subtitle.
 * Matches the reference hairline-extended eyebrow pattern.
 */
export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <div className={`${isCenter ? 'text-center mx-auto max-w-2xl' : ''} ${className}`}>
      {eyebrow && (
        <div
          className={`flex items-center gap-3 mb-3 ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          {isCenter && (
            <span className="h-px w-8 bg-burgundy/40" aria-hidden="true" />
          )}
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary">
            {eyebrow}
          </span>
          <span className="h-px w-10 bg-burgundy/45" aria-hidden="true" />
        </div>
      )}
      <h2 className="font-serif font-bold text-ink-primary h2-fluid">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-base text-ink-secondary leading-[1.65]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
