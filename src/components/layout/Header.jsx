// src/components/layout/Header.jsx
//
// The site header. Phase 3 of the redesign.
//
// Server component. The previous header was a 385-line client component that
// shipped its entire nav - four dropdown groups and a separate seventeen-link
// mobile list that had drifted from them - as JavaScript to every one of
// 5,008 pages, plus a reference to an AuthModal whose import was commented
// out. This one renders the shell and the links on the server from one model
// (src/lib/nav.js) and hands exactly three things to the client:
//
//   MegaMenu       one per group - hover/keyboard open, close on route change
//   MobileDrawer   the hamburger and the right-side panel
//   HeaderActions  the tracked phone link and the quote button
//
// Layout: a sticky bar, 60px on mobile and 72px from md, white surface with a
// hairline below. No scroll listener, no shrinking, no transparency over the
// hero - the brief asks for sticky navigation that does not consume vertical
// space, and the simplest way to not consume it is to be short and stay put.
//
// The skip link, the logo dimensions (103x36 from the original file) and the
// `seasonalNav` prop the root layout passes are all kept.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { blurDataURL } from '@/utilis/imageUtils';
import { NAV_GROUPS, NAV_LINKS } from '@/lib/nav';
import MegaMenu from './MegaMenu';
import MobileDrawer from './MobileDrawer';
import HeaderActions from './HeaderActions';

export default function Header({ seasonalNav = [] }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-tooltip focus:rounded-xl focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-sticky w-full border-b border-line bg-canvas">
        {/* The row is capped at the wide container (80rem). From 2xl, where Blog,
            About, Contact and the phone digits join the row, it widens to 90rem:
            measured on the served page, that leaves 24px between the last link
            and the actions at both 1536 and 1920; at 80rem they collided. */}
        <div className="mx-auto flex h-[var(--header-h)] max-w-[var(--container-wide)] items-center gap-3 px-4 sm:px-6 md:h-[var(--header-h-md)] 2xl:max-w-[90rem]">
          {/* logo */}
          <Link href="/" className="flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus" aria-label="Triveni Cabs home">
            <Image
              src="/images/logo/logo2-tm.webp"
              alt="Triveni Cabs™"
              width={103}
              height={36}
              priority
              placeholder="blur"
              blurDataURL={blurDataURL}
              className="h-8 w-auto md:h-9"
            />
          </Link>

          {/* desktop nav */}
          <nav aria-label="Main" className="ml-4 hidden min-w-0 flex-1 items-center gap-0.5 xl:flex">
            {NAV_GROUPS.map((g) => (
              <MegaMenu key={g.key} group={g} />
            ))}
            {NAV_LINKS.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                className={`${i === 0 ? 'inline-flex' : 'hidden 2xl:inline-flex'} h-10 items-center whitespace-nowrap rounded-lg px-3 text-[15px] font-semibold text-ink-secondary transition-colors duration-150 hover:bg-canvas-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <HeaderActions />
            <MobileDrawer seasonalNav={seasonalNav} />
          </div>
        </div>
      </header>
    </>
  );
}
