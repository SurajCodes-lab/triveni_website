const assert = require('node:assert/strict');
const fs = require('node:fs');
const { load } = require('./week48-source-loader.cjs');
const { blogPosts } = load('src/utilis/blog.js');
const { getBlogOpeningAnswer } = load('src/lib/content/blog-opening-answer.js');
const { WEEK56_BLOG_ANSWERS } = load('src/lib/content/week56-blog-answers.js');
const { getAllSlugs } = load('src/utilis/chardhamYatraData.js');
const { yatraPlanningNotes } = load('src/utilis/week56YatraPlanning.js');
const blogs = blogPosts.filter(Boolean);
const slugs = new Set(blogs.map(post => post.slug));
for (const post of blogs) {
  const answer = getBlogOpeningAnswer(post);
  assert.ok(answer && answer.length >= 50, post.slug);
  assert.doesNotMatch(answer, /undefined|\bNaN\b|<\/?[a-z]/i, post.slug);
}
for (const slug of Object.keys(WEEK56_BLOG_ANSWERS)) assert.ok(slugs.has(slug), slug);
assert.equal(new Set(Object.values(WEEK56_BLOG_ANSWERS)).size, Object.keys(WEEK56_BLOG_ANSWERS).length);
for (const slug of getAllSlugs()) {
  assert.ok(yatraPlanningNotes[slug]?.split(/\s+/).length >= 50, slug);
}
assert.equal(new Set(Object.values(yatraPlanningNotes)).size, getAllSlugs().length);
const expectedBuild = fs.existsSync('docs/week56/phase5-audit.json') ? JSON.parse(fs.readFileSync('docs/week56/phase5-audit.json', 'utf8')) : null;
if (expectedBuild?.buildId === fs.readFileSync('.next/BUILD_ID', 'utf8').trim()) {
  for (const row of expectedBuild.pages.filter(row => row.family === 'blog' || row.family === 'trip-cost')) {
    assert.ok(row.answerPresent && row.speakableResolves, row.url);
  }
}
console.log(`PASS: ${blogs.length} supported blog openings, ${Object.keys(WEEK56_BLOG_ANSWERS).length} distinct editorial answers, ${getAllSlugs().length} address-keyed pilgrimage notes.`);
