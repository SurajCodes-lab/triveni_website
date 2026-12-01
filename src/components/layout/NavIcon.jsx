// src/components/layout/NavIcon.jsx
//
// Name -> icon, for the navigation model in src/lib/nav.js.
//
// The model stores an icon NAME so it stays plain data (importable by server
// and client components alike, serialisable, greppable). This is the one place
// the names become components. Every name here is re-exported by
// @/components/ui/icons from lucide-react, so adding an icon to the menu means
// adding it to that export block and to this map - and a typo fails the build
// instead of rendering a blank.

import {
  Route, ArrowRight, RefreshCw, Plane, MapPin, Train, CalendarDays, Calculator,
  Users, Sparkles, Crown, Bus, Briefcase, PartyPopper,
  Compass, Map, Mountain, Landmark, Flag, UserCheck, Milestone,
  Heart, KeyRound,
} from '@/components/ui/icons';

const ICONS = {
  Route, ArrowRight, RefreshCw, Plane, MapPin, Train, CalendarDays, Calculator,
  Users, Sparkles, Crown, Bus, Briefcase, PartyPopper,
  Compass, Map, Mountain, Landmark, Flag, UserCheck, Milestone,
  Heart, KeyRound,
};

export default function NavIcon({ name, className = 'h-5 w-5' }) {
  const Icon = ICONS[name];
  if (!Icon) return null;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
