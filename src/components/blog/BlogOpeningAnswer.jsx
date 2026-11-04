export default function BlogOpeningAnswer({ post, className = '' }) {
  const answer = post.openingAnswer;
  const text = answer || post.excerpt;
  if (!text) return null;
  return <p className={`${answer ? 'direct-answer speakable-lead ' : ''}${className}`}
    {...(answer ? { 'data-snippet-type': 'direct-answer' } : {})}>{text}</p>;
}
