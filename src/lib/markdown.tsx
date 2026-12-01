import { Fragment, useState, type MouseEvent, type ReactNode } from 'react';

export interface DocFunctionSection {
  name: string;
  id: string;
  start: number;
  end: number;
  summary: string;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function summaryAfter(source: string, position: number): string {
  const lines = source.slice(position).replaceAll('\r\n', '\n').split('\n');
  return lines.find((line) => line.trim() && !/^#{1,3}\s|^```|^\|/.test(line))?.trim() || '';
}

export function extractFunctionSections(source: string): DocFunctionSection[] {
  const matches = [...source.matchAll(/^## `([^`]+)`\s*$/gm)];
  return matches.map((match, index) => ({
    name: match[1],
    id: slugify(match[1]),
    start: match.index ?? 0,
    end: matches[index + 1]?.index ?? source.length,
    summary: summaryAfter(source, (match.index ?? 0) + match[0].length),
  }));
}

export function extractFunctionSource(source: string, name: string): string | null {
  const section = extractFunctionSections(source).find((item) => item.name === name);
  if (!section) return null;
  return source.slice(section.start, section.end).replace(/^##\s+/, '# ');
}

export function extractLibraryOverviewSource(source: string): string {
  const firstFunction = source.search(/^## `[^`]+`\s*$/m);
  return firstFunction === -1 ? source : source.slice(0, firstFunction).trimEnd();
}

const LUAU_KEYWORDS = new Set(
  'and break continue do else elseif end export false for function if in local nil not or repeat return then true type typeof until while'.split(
    ' '
  )
);

const LUAU_BUILTINS = new Set(
  'assert error getfenv ipairs next pairs pcall print rawequal rawget rawset select setfenv setmetatable tonumber tostring type unpack xpcall'.split(
    ' '
  )
);

function highlightLuauNodes(source: string): ReactNode[] {
  const token =
    /--\[\[[\s\S]*?\]\]|--[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:0x[\da-fA-F]+|\d+(?:\.\d+)?)\b|\b[A-Za-z_][\w_]*\b/g;
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = token.exec(source))) {
    if (match.index > cursor) {
      nodes.push(source.slice(cursor, match.index));
    }
    const value = match[0];
    let kind = '';
    if (value.startsWith('--')) kind = 'comment';
    else if (/^["'`]/.test(value)) kind = 'string';
    else if (/^(?:0x|\d)/.test(value)) kind = 'number';
    else if (LUAU_KEYWORDS.has(value)) kind = 'keyword';
    else if (LUAU_BUILTINS.has(value)) kind = 'builtin';
    else if (/^\s*\(/.test(source.slice(token.lastIndex))) kind = 'function';

    if (kind) {
      nodes.push(
        <span key={`tok-${idx++}`} className={`token-${kind}`}>
          {value}
        </span>
      );
    } else {
      nodes.push(value);
    }
    cursor = token.lastIndex;
  }

  if (cursor < source.length) {
    nodes.push(source.slice(cursor));
  }
  return nodes;
}

export function renderInlineMarkdown(
  value: string,
  opts: {
    page: string;
    func?: string;
    functionIdMap?: Map<string, string>;
    onDocLinkClick?: (url: string, event: MouseEvent<HTMLAnchorElement>) => void;
  },
  keyPrefix = 'in'
): ReactNode {
  const parts: ReactNode[] = [];
  const linkRegex = /\[([^\]]+)\]\(([^ )]+)(?: "[^"]*")?\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  const renderStyledText = (segment: string, segKey: string): ReactNode[] => {
    return segment.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((chunk, cIdx) => {
      if (!chunk) return null;
      if (chunk.startsWith('`') && chunk.endsWith('`') && chunk.length >= 2) {
        return <code key={`${segKey}-c-${cIdx}`}>{chunk.slice(1, -1)}</code>;
      }
      if (chunk.startsWith('**') && chunk.endsWith('**') && chunk.length >= 4) {
        return <strong key={`${segKey}-b-${cIdx}`}>{chunk.slice(2, -2)}</strong>;
      }
      if (chunk.startsWith('*') && chunk.endsWith('*') && chunk.length >= 2) {
        return <em key={`${segKey}-i-${cIdx}`}>{chunk.slice(1, -1)}</em>;
      }
      return <Fragment key={`${segKey}-t-${cIdx}`}>{chunk}</Fragment>;
    });
  };

  while ((match = linkRegex.exec(value))) {
    if (match.index > lastIndex) {
      parts.push(...renderStyledText(value.slice(lastIndex, match.index), `${keyPrefix}-s-${idx++}`));
    }

    const label = match[1];
    const href = match[2];
    const target = href.replace(/^\.\//, '');

    if (target.endsWith('.md')) {
      const targetPage = target.slice(0, -3);
      const url = `/docs/?page=${encodeURIComponent(targetPage)}`;
      parts.push(
        <a
          key={`${keyPrefix}-a-${idx++}`}
          href={url}
          onClick={(e) => opts.onDocLinkClick?.(url, e)}
        >
          {renderInlineMarkdown(label, opts, `${keyPrefix}-lbl-${idx}`)}
        </a>
      );
    } else if (!opts.func && href.startsWith('#') && opts.functionIdMap) {
      const id = decodeURIComponent(href.slice(1));
      const funcName = opts.functionIdMap.get(id);
      if (funcName) {
        const url = `/docs/?page=${encodeURIComponent(opts.page)}&function=${encodeURIComponent(funcName)}`;
        parts.push(
          <a
            key={`${keyPrefix}-a-${idx++}`}
            href={url}
            onClick={(e) => opts.onDocLinkClick?.(url, e)}
          >
            {renderInlineMarkdown(label, opts, `${keyPrefix}-lbl-${idx}`)}
          </a>
        );
      } else {
        parts.push(
          <a key={`${keyPrefix}-a-${idx++}`} href={href}>
            {renderInlineMarkdown(label, opts, `${keyPrefix}-lbl-${idx}`)}
          </a>
        );
      }
    } else {
      const external = /^https?:/.test(href);
      parts.push(
        <a
          key={`${keyPrefix}-a-${idx++}`}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
        >
          {renderInlineMarkdown(label, opts, `${keyPrefix}-lbl-${idx}`)}
        </a>
      );
    }

    lastIndex = linkRegex.lastIndex;
  }

  if (lastIndex < value.length) {
    parts.push(...renderStyledText(value.slice(lastIndex), `${keyPrefix}-e-${idx++}`));
  }

  return parts;
}

function CodeBlock({
  code,
  language,
  onAnnounce,
}: {
  code: string;
  language: string;
  onAnnounce: (msg: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      onAnnounce('Copied');
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div className="docs-code">
      <button
        className={`docs-copy ${copied ? 'is-copied' : ''}`}
        type="button"
        aria-label={copied ? 'Copied' : 'Copy code'}
        onClick={handleCopy}
      >
        Copy
      </button>
      <pre>
        <code className={language ? `language-${language}` : undefined}>
          {language === 'luau' ? highlightLuauNodes(code) : code}
        </code>
      </pre>
    </div>
  );
}

function parseTableCells(row: string): string[] {
  const values: string[] = [];
  let cell = '';
  let inCode = false;
  for (const ch of row.trim().replace(/^\||\|$/g, '')) {
    if (ch === '`') inCode = !inCode;
    if (ch === '|' && !inCode) {
      values.push(cell.trim());
      cell = '';
    } else {
      cell += ch;
    }
  }
  values.push(cell.trim());
  return values;
}

export interface DocHeadingItem {
  id: string;
  label: string;
  level: 1 | 2 | 3;
  isCallout: boolean;
}

export function renderMarkdownDocument(
  source: string,
  opts: {
    page: string;
    func?: string;
    functionIdMap?: Map<string, string>;
    onDocLinkClick?: (url: string, event: MouseEvent<HTMLAnchorElement>) => void;
    onAnnounce: (msg: string) => void;
  }
): { elements: ReactNode[]; headings: DocHeadingItem[] } {
  const lines = source.replaceAll('\r\n', '\n').split('\n');
  const elements: ReactNode[] = [];
  const headings: DocHeadingItem[] = [];
  let keyCounter = 0;

  for (let i = 0; i < lines.length; ) {
    const line = lines[i];

    if (/^```/.test(line)) {
      const language = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) {
        codeLines.push(lines[i++]);
      }
      i++;
      elements.push(
        <CodeBlock
          key={`code-${keyCounter++}`}
          code={codeLines.join('\n')}
          language={language}
          onAnnounce={opts.onAnnounce}
        />
      );
      continue;
    }

    const heading = /^(#{1,3})\s+(.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length as 1 | 2 | 3;
      const rawTitle = heading[2];
      const cleanTitle = rawTitle.replace(/`/g, '');
      const id = slugify(cleanTitle);

      // Check if this heading is "Conventions" followed by a UL
      let nextNonEmpty = i + 1;
      while (nextNonEmpty < lines.length && !lines[nextNonEmpty].trim()) nextNonEmpty++;
      const isCalloutHeading =
        level === 2 && cleanTitle.trim() === 'Conventions' && /^[-*]\s+/.test(lines[nextNonEmpty] || '');

      headings.push({
        id,
        label: level === 1 ? 'Introduction' : cleanTitle.trim(),
        level,
        isCallout: isCalloutHeading,
      });

      const HeadingTag = level === 1 ? 'h1' : level === 2 ? 'h2' : 'h3';
      elements.push(
        <HeadingTag
          key={`h-${keyCounter++}`}
          id={id}
          className={isCalloutHeading ? 'doc-callout-title' : undefined}
        >
          {renderInlineMarkdown(rawTitle, opts, `h-${keyCounter}`)}
          <a className="heading-anchor" href={`#${id}`} aria-label={`Link to ${cleanTitle}`}>
            #
          </a>
        </HeadingTag>
      );
      i++;

      if (isCalloutHeading) {
        i = nextNonEmpty;
        const items: string[] = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
          items.push(lines[i++].replace(/^[-*]\s+/, ''));
        }
        elements.push(
          <ul key={`callout-${keyCounter++}`} className="doc-callout">
            {items.map((item, idx) => (
              <li key={`ci-${idx}`}>{renderInlineMarkdown(item, opts, `ci-${keyCounter}-${idx}`)}</li>
            ))}
          </ul>
        );
      }
      continue;
    }

    if (/^\|.+\|\s*$/.test(line) && /^\|?\s*:?-{3,}/.test(lines[i + 1] || '')) {
      const rows = [line, lines[i + 1]];
      i += 2;
      while (i < lines.length && /^\|.+\|\s*$/.test(lines[i])) {
        rows.push(lines[i++]);
      }
      const headers = parseTableCells(rows[0]);
      const bodyRows = rows.slice(2).map(parseTableCells);
      const tKey = keyCounter++;
      elements.push(
        <div key={`tbl-${tKey}`} className="doc-table-wrap">
          <table>
            <thead>
              <tr>
                {headers.map((cell, cIdx) => (
                  <th key={`th-${cIdx}`}>{renderInlineMarkdown(cell, opts, `th-${tKey}-${cIdx}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((cells, rIdx) => (
                <tr key={`tr-${rIdx}`}>
                  {cells.map((cell, cIdx) => (
                    <td key={`td-${cIdx}`}>
                      {renderInlineMarkdown(cell, opts, `td-${tKey}-${rIdx}-${cIdx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i++].replace(/^[-*]\s+/, ''));
      }
      const uKey = keyCounter++;
      elements.push(
        <ul key={`ul-${uKey}`}>
          {items.map((item, idx) => (
            <li key={`li-${idx}`}>{renderInlineMarkdown(item, opts, `ul-${uKey}-${idx}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i++].replace(/^\d+\.\s+/, ''));
      }
      const oKey = keyCounter++;
      elements.push(
        <ol key={`ol-${oKey}`}>
          {items.map((item, idx) => (
            <li key={`li-${idx}`}>{renderInlineMarkdown(item, opts, `ol-${oKey}-${idx}`)}</li>
          ))}
        </ol>
      );
      continue;
    }

    if (/^---\s*$/.test(line)) {
      elements.push(<hr key={`hr-${keyCounter++}`} />);
      i++;
      continue;
    }

    if (!line.trim()) {
      i++;
      continue;
    }

    const paragraphLines = [line.trim()];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,3})\s|^```|^[-*]\s+|^\d+\.\s+|^\|.+\|\s*$|^---\s*$/.test(lines[i])
    ) {
      paragraphLines.push(lines[i++].trim());
    }
    const pKey = keyCounter++;
    elements.push(
      <p key={`p-${pKey}`}>
        {renderInlineMarkdown(paragraphLines.join(' '), opts, `p-${pKey}`)}
      </p>
    );
  }

  return { elements, headings };
}
