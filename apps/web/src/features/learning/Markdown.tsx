import type { ReactNode } from 'react';

// The curriculum uses a small Markdown subset. Render React text nodes, never raw HTML.
export function inlineMarkdown(value: string): ReactNode[] {
  const pattern = /(\[[^\]\n]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*\n]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g;
  return value.split(pattern).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (link) {
      return (
        <a
          key={i}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-900"
        >
          {link[1]}
        </a>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="rounded-md border border-slate-200/80 bg-slate-100/90 px-1.5 py-0.5 text-[0.9em] font-medium text-[#164a45]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

const rowCells = (line: string) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());

const tableSeparator = (line: string) => rowCells(line).every((cell) => /^:?-{3,}:?$/.test(cell));

export function Markdown({ text }: { text: string }) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  for (let i = 0; i < lines.length; ) {
    const line = lines[i]!.trim();
    const key = i;
    if (!line) {
      i++;
      continue;
    }
    if (line.startsWith('|') && lines[i + 1]?.trim().startsWith('|') && tableSeparator(lines[i + 1]!)) {
      const headers = rowCells(line);
      i += 2;
      const rows: string[][] = [];
      while (lines[i]?.trim().startsWith('|')) {
        rows.push(rowCells(lines[i]!));
        i++;
      }
      blocks.push(
        <div key={key} className="-mx-1 my-4 overflow-x-auto rounded-xl border border-slate-200/90 bg-white sm:mx-0">
          <table className="w-full min-w-[420px] border-collapse text-left text-xs sm:text-sm">
            <thead className="border-b border-slate-200/80 bg-[#eff6f2] text-slate-800">
              <tr>
                {headers.map((header, index) => (
                  <th key={index} className="px-3.5 py-2.5 font-semibold sm:px-4 sm:py-3">
                    {inlineMarkdown(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row, index) => (
                <tr key={index} className="odd:bg-white even:bg-slate-50/40">
                  {row.map((cell, j) => (
                    <td key={j} className="px-3.5 py-2.5 align-top leading-relaxed sm:px-4 sm:py-3">
                      {inlineMarkdown(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    const heading = line.match(/^(?:#{1,6}\s+(.+)|\*\*([^*]+)\*\*)$/);
    if (heading) {
      blocks.push(
        <h3 key={key} className="mt-6 first:mt-0 text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
          {heading[1] ?? heading[2]}
        </h3>,
      );
      i++;
      continue;
    }
    if (line.startsWith('>')) {
      const quotes: string[] = [];
      while (lines[i]?.trim().startsWith('>')) {
        quotes.push(lines[i]!.trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote
          key={key}
          className="space-y-1.5 rounded-r-xl border-l-4 border-teal-600 bg-[#edf7f2] px-4 py-3 text-sm italic text-[#16423c] sm:text-[15px]"
        >
          {quotes.map((quote, j) => (
            <p key={j}>{inlineMarkdown(quote)}</p>
          ))}
        </blockquote>,
      );
      continue;
    }
    const list = line.match(/^(\d+\.\s+|[-*]\s+)(.+)$/);
    if (list) {
      const ordered = /^\d/.test(list[1]!);
      const items: string[] = [];
      while (i < lines.length) {
        const match = lines[i]!.trim().match(ordered ? /^\d+\.\s+(.+)$/ : /^[-*]\s+(.+)$/);
        if (!match) break;
        items.push(match[1]!);
        i++;
      }
      const Tag = ordered ? 'ol' : 'ul';
      blocks.push(
        <Tag
          key={key}
          className={`space-y-1.5 pl-5 marker:text-teal-700 sm:pl-6 ${ordered ? 'list-decimal' : 'list-disc'}`}
        >
          {items.map((item, j) => (
            <li key={j} className="pl-0.5">
              {inlineMarkdown(item)}
            </li>
          ))}
        </Tag>,
      );
      continue;
    }
    blocks.push(
      <p key={key} className="whitespace-pre-wrap break-words">
        {inlineMarkdown(line)}
      </p>,
    );
    i++;
  }
  return <div className="space-y-3 text-sm leading-7 text-slate-700 sm:text-[15px] sm:leading-[1.8]">{blocks}</div>;
}

export function materialForSession(content: string, session: number) {
  const sections = content.split(/(?=^\*\*[^*\n]+\*\*)/m);
  const patterns: Record<number, RegExp> = {
    1: /Mục tiêu|Mẫu câu|Phát âm/i,
    2: /Bài nghe|Bài đọc/i,
    3: /Phát âm|Hội thoại|Bài nói/i,
    4: /Mẫu câu|Bài luyện câu|Bài viết/i,
    5: /Hội thoại|Bài nói|Bài đọc/i,
    6: /Kiểm tra nhanh|Bài kiểm tra cuối tuần/i,
  };
  const selected = sections.filter((section) => patterns[session]?.test(section.split('\n')[0] ?? ''));
  return selected.length ? selected.join('\n\n') : content;
}
