// src/components/ds/index.js
//
// The design-system primitives. Phase 2 of the redesign.
//
// Import from here: `import { Button, Section, Card, Price } from '@/components/ds'`.
// Everything in this directory is a server component unless its file says
// otherwise, reads its colours and sizes from src/styles/tokens.css through the
// Tailwind theme, and formats values it is given rather than computing them.
//
// Added as the phases need them. Phase 2 ships the six below; Phase 3 adds the
// shell pieces (header, mega-menu, drawer, footer, sticky enquiry bar); Phase 4
// adds the form controls and the bottom sheet for the enquiry composer.

export { default as Button } from './Button';
export { Container, Section } from './Layout';
export { default as Card, CardMedia } from './Card';
export { Eyebrow, Price, Badge } from './Text';
