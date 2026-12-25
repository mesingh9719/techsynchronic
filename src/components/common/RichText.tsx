/** Plain text with [label](href) links, as used in src/data/guides.ts. */
export function RichText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return link ? <a className="inline-link" href={link[2]} key={index}>{link[1]}</a> : part;
  });
}
