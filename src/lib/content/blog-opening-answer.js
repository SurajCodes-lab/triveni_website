// Bring a factual passage from the article itself into its opening. Never
// manufacture fees, opening times or route facts from a title or a city name.
import { WEEK56_BLOG_ANSWERS } from './week56-blog-answers';

const plain = value => String(value || '').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'")
  .replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

export function getBlogOpeningAnswer(post) {
  if (!post) return null;
  if (post.quickAnswer) return plain(post.quickAnswer);
  if (WEEK56_BLOG_ANSWERS[post.slug]) return WEEK56_BLOG_ANSWERS[post.slug];
  const paragraphs = [...String(post.content || '').matchAll(/<p\b[^>]*>(.*?)<\/p>/gis)]
    .slice(0, 10).map(match => plain(match[1]));
  const excerpt = plain(post.excerpt);
  const candidates = [...new Set([excerpt, ...paragraphs])].filter(text => {
    const words = text.split(/\s+/).length;
    return words >= 25 && words <= 110 && !/call\s*\+?91|call\s*766|whatsapp|book (?:now|your)|in this (?:article|guide),? we/i.test(text);
  });
  const facts = /(?:₹|\b\d[\d,.]*\s*(?:km|hours?|hrs?|minutes?|days?|am|pm|seater)\b|\b(?:closed|opens?|opening|entry|ticket|located|via|best time)\b)/i;
  // A sales excerpt is not a direct answer. Leave the existing opening alone
  // when the article has no concise, factual passage to promote.
  return candidates.find(text => facts.test(text)) || null;
}
