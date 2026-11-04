'use client';

import Link from 'next/link';
import { internalLinkDestination } from '@/lib/seo/internal-link-destination';

// Next keeps its prefetch, refs and events. The client reference also allows
// server-rendered TrackedLink to pass this component as its `as` renderer.
export default function CanonicalLink({ href, ...props }) {
  return <Link {...props} href={internalLinkDestination(href)} />;
}
