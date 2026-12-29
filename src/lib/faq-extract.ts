// Finds the "Frequently asked questions" section of an article, so the page can describe it to search engines.
// Format: an <h2> containing "frequently asked", then <h3> questions, each followed by one or more <p> answers.
// The section ends at the next <h2> or <hr>.

const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

export function extractFaqs(html: string): { question: string; answer: string }[] {
  const heading = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].find((m) => /frequently asked/i.test(m[1]));
  if (!heading) return [];
  const section = html.slice(heading.index + heading[0].length).split(/<h2[\s>]|<hr[\s/>]/i)[0];
  return section
    .split(/<h3[^>]*>/i)
    .slice(1)
    .flatMap((block) => {
      const [question, rest = ''] = block.split(/<\/h3>/i);
      const answer = [...rest.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => plain(m[1])).join(' ');
      return plain(question) && answer ? [{ question: plain(question), answer }] : [];
    });
}
