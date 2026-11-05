// src/components/content/RootPageAnswer.jsx
//
// Week 56: the short-answer block for an individually written root page.
//
// The 96 root pages without an answer passage each have their own template,
// so the block is placed per page and the copy lives in one data file keyed by
// slug (src/utilis/week56RootAnswers.js). This component is the single seam
// between the two: a page renders <RootPageAnswer slug="…" /> after its hero,
// and gets DirectAnswer with that page's record, or nothing at all if no record
// exists. A page that cannot say something specific gets no block rather than
// a generic one — the same rule DirectAnswer enforces for its own callers.
//
// Server component: the data file never reaches the client bundle.

import DirectAnswer from '@/components/content/DirectAnswer';
import { getRootPageAnswer } from '@/utilis/week56RootAnswers';

export default function RootPageAnswer({ slug, tone = 'light' }) {
  const answer = getRootPageAnswer(slug);
  if (!answer) return null;
  return (
    <DirectAnswer
      heading={answer.heading}
      lead={answer.lead}
      facts={answer.facts}
      note={answer.note}
      tone={tone}
    />
  );
}
