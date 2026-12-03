// src/components/ds/Card.jsx
//
// The card. Phase 2 of the redesign.
//
// One surface, one line, one radius (--radius-lg, 16px), one of three
// elevations. The brief's warnings are built in: no gradient ground, no glass,
// and nothing here nests another card - a Card's children are content, and a
// grid of Cards sits directly in a Section.
//
// Two shapes:
//   Card           - padded surface for text and controls
//   Card.Media     - an image slot with a fixed aspect ratio, placed above or
//                    beside the body, so vehicle and destination photographs
//                    keep their proportions instead of being stretched into
//                    whatever the card happens to be (the audit found three
//                    vehicle photographs doing the work of a whole fleet, and
//                    the brief forbids distorting them)
//
// `interactive` adds the hover lift and makes the whole card the hit target
// when the body contains exactly one link, via the `card-link` utility below
// (a pseudo-element stretch; no JavaScript, no nested anchors).
//
// Server component. `as` for the element - <article> for a vehicle or a
// route, <li> inside a list, <a> when the card is itself the link.

export default function Card({
  as: Tag = 'div',
  interactive = false,
  padding = 'md',
  elevation = 1,
  className = '',
  children,
  ...rest
}) {
  const pad = padding === 'none' ? '' : padding === 'sm' ? 'p-4' : padding === 'lg' ? 'p-6 md:p-8' : 'p-5';
  const elev = elevation === 0 ? '' : elevation === 2 ? 'shadow-[var(--elev-2)]' : 'shadow-[var(--elev-1)]';
  const hover = interactive
    ? 'relative transition-[box-shadow,border-color,transform] duration-200 ease-[var(--ease-out)] hover:shadow-[var(--elev-3)] hover:border-line-strong motion-safe:hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-focus focus-within:ring-offset-2'
    : '';
  return (
    <Tag
      className={`bg-canvas border border-line rounded-2xl overflow-hidden ${elev} ${hover} ${pad} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Image slot. `ratio` is a CSS aspect-ratio string; the defaults match the
 * site's photography: destination shots are 1600x896 (16/9), vehicle shots
 * read best at 4/3, and a square is for logos and avatars only.
 */
export function CardMedia({ ratio = '16 / 9', className = '', children }) {
  // ratio={null} skips the inline aspect-ratio so a caller can size the slot
  // by flex instead (a tile that spans grid rows wants the photo to fill it).
  return (
    <div
      className={`relative w-full overflow-hidden bg-canvas-2 ${className}`.trim()}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {children}
    </div>
  );
}

Card.Media = CardMedia;
