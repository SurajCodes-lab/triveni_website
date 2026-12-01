// src/components/ds/Layout.jsx
//
// Container and Section. Phase 2 of the redesign.
//
// The brief asks for visual rhythm through editorial layout rather than a card
// around everything. Rhythm is mostly vertical spacing and column width, so
// those two decisions live here and nowhere else:
//
//   Container  - the horizontal column. Three widths from the tokens:
//                text (44rem, long-form copy), page (72rem, the commercial page
//                column) and wide (80rem, header, footer, full-bleed grids).
//   Section    - the vertical band. One of two paddings from the tokens, an
//                optional header (eyebrow / title / lede) with the heading
//                level chosen by the caller so document outline stays honest,
//                and a tone that is either the white surface, the grey
//                surface-2, or the one dark ink band.
//
// Both are server components. Both accept `as` so a Section can be an
// <aside>, a <nav> or an <article> when that is what it is; landmarks are not
// decoration.

export function Container({ as: Tag = 'div', width = 'page', className = '', children, ...rest }) {
  const max = width === 'text'
    ? 'max-w-[var(--container-text)]'
    : width === 'wide'
      ? 'max-w-[var(--container-wide)]'
      : 'max-w-[var(--container-page)]';
  return (
    <Tag className={`mx-auto w-full px-4 sm:px-6 ${max} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

const TONES = {
  surface: 'bg-canvas text-ink',
  muted: 'bg-canvas-2 text-ink',
  ink: 'bg-canvas-ink text-white',
  brandSoft: 'bg-brand-soft text-ink',
};

export function Section({
  as: Tag = 'section',
  tone = 'surface',
  tight = false,
  width = 'page',
  eyebrow,
  title,
  titleAs: TitleTag = 'h2',
  lede,
  align = 'left',
  className = '',
  headerClassName = '',
  children,
  ...rest
}) {
  const pad = tight ? 'py-8 md:py-12' : 'py-[var(--space-section)] md:py-[var(--space-section-md)]';
  const onInk = tone === 'ink';
  const hasHeader = eyebrow || title || lede;
  return (
    <Tag className={`${TONES[tone] || TONES.surface} ${pad} ${className}`.trim()} {...rest}>
      <Container width={width}>
        {hasHeader && (
          <header className={`mb-8 md:mb-10 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl'} ${headerClassName}`.trim()}>
            {eyebrow && (
              <p className={`mb-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] ${onInk ? 'text-brand' : 'text-ink-muted'}`}>
                {eyebrow}
              </p>
            )}
            {title && (
              <TitleTag className={`font-display font-bold tracking-[var(--tracking-tight)] text-[length:var(--text-section)] md:text-3xl leading-[var(--leading-tight)] ${onInk ? 'text-white' : 'text-ink'}`}>
                {title}
              </TitleTag>
            )}
            {lede && (
              <p className={`mt-3 text-base leading-[var(--leading-normal)] ${onInk ? 'text-slate-300' : 'text-ink-secondary'}`}>
                {lede}
              </p>
            )}
          </header>
        )}
        {children}
      </Container>
    </Tag>
  );
}
