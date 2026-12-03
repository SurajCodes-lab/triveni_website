# CLAUDE.md — standing instructions for this repository

These apply to every session in `D:\Desktop\triveni_website` and the redesign
worktree `D:\Desktop\triveni_redesign`. They come from the client directly and
are not to be relaxed by inference.

## Output

- **Strictly no artifacts.** Never publish an Artifact, a hosted page, a Claude
  Doc or any other externally hosted output from this project. Everything is a
  local file in the repo or in `D:\Desktop\triveni_next\2.0\weekNN\`, or an
  answer in chat.
- Questions get answered in chat, not by editing reports, changing code or
  deploying.

## Deploys

- **UI/redesign changes are never deployed by Claude on its own.** The order
  is: full local testing on the branch, then the client verifies locally, then
  the client's explicit go-ahead, then deploy. "Deploy everything once done"
  from the client is the go-ahead for the work it refers to, and still only
  after local testing is complete and the preview has been offered.
- SEO/content deploys to `main` follow the existing flow in
  `scripts/deploy-code.sh`; the client decides deploys there too.
- Never run two deploys at once. Check for a running `deploy-code.sh` and for
  growing `/tmp/tcode_*` on the server before clearing anything.

## Data and prices

- Never type a price. Every fare on every page comes from `fareFor()` in
  `src/utilis/pricing.js`, `groupVehicleRates.js` or `busFleet.js`.
- Never invent a road distance, a toll plaza, a review, a rating, a statistic
  or a customer. If the site does not record it and independent sources do not
  agree on it, leave it out and say so.
- Don't change the business model: tempo and bus one-way bookings are billed
  both ways; the 300 km outstation minimum stands.
- North India only. Keep every page indexed; no pruning, merging or redirecting
  of real pages.

## Working method

- Measure the rendered HTML in `.next/server/app` or the live page, not the
  source, for anything about what a page shows. Read the full file list in
  `memory/triveni-measurement-discipline.md` before trusting an alarming number.
- Redesign work happens only on `redesign/week60` in the worktree; `main` is
  the deploy stream.
- Every task gets its own `.md` record in the week folder, written as a
  narrative with the evidence.
- At most one or two subagents at a time.
- Commits on this repo carry no Co-Authored-By trailer.
