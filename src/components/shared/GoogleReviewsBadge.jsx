// Server component. The 'use client' directive was removed because this file
// has no state, effects, event handlers or browser APIs — it was being
// serialised into the hydration payload and re-executed in the browser for
// no reason. Re-add the directive if interactivity is introduced here.
import { Star } from '@/components/ui/icons';

/**
 * GoogleReviewsBadge — Compact Google-style review badge for trust signals.
 * Shows star rating + review count with Google branding.
 *
 * Usage:
 *   <GoogleReviewsBadge />
 *   <GoogleReviewsBadge variant="compact" />
 *   <GoogleReviewsBadge variant="full" />
 */

// REMOVED Week 54: the five-reviewer pool this file carried.
//
// Amit Verma (Delhi), Neha Gupta (Jaipur), Vikram Singh (Chandigarh),
// Kavita Joshi (Haridwar) and Mohammed Farhan (Agra), each with five stars, a
// city and a month. None of them wrote those words.
//
// Only the "full" variant ever rendered them, and no call site asks for
// "full" - the three call sites use "compact" and the default inline badge,
// both of which show the rating alone. So nothing on the live site changed
// when this went. It is removed rather than left in place because a
// fabricated-review array inside a component named "GoogleReviewsBadge" is
// one variant="full" away from publishing invented reviews under Google's
// own logo and colours, which is the worst form this content could take.
//
// The rating the variants do show - 4.9 - is the verified Google Business
// Profile figure. The count was taken out in Week 53 (note below).

function StarRating({ rating = 5, size = 'sm' }) {
  const sizeClass = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4';
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star
          key={i}
          className={`${sizeClass} ${i <= rating ? 'text-[#FBBC04] fill-[#FBBC04]' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );
}

export default function GoogleReviewsBadge({ variant = 'default' }) {
  if (variant === 'compact') {
    return (
      <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm">
        {/* Google G icon */}
        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-bold text-gray-900">4.9</span>
          <StarRating rating={5} size="sm" />
        </div>
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
          <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          <div>
            <p className="text-sm font-bold text-gray-900">Google Reviews</p>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-black text-gray-900">4.9</span>
              <StarRating rating={5} />
              {/* Week 53: the count shown here was "10,000+", which no customer
                  base supports — the Google Business Profile shows 354. The rating
                  is real and stays; the count is removed rather than corrected,
                  because a count beside a rating invites a reader to check it and
                  the profile is where that is answered. The same figure was taken
                  out of the structured markup in Week 52. */}
            </div>
          </div>
        </div>

        {/* The "full" variant used to list three reviews from a hardcoded pool
            here. See the note at the top of this file: they were invented, and
            no call site requests this variant. */}      </div>
    );
  }

  // Default: inline badge
  return (
    <div className="inline-flex items-center gap-2">
      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
      <StarRating rating={5} size="sm" />
      <span className="text-xs font-bold text-gray-900">4.9</span>
    </div>
  );
}
