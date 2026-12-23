import React from 'react';
import { CANONICAL_ORIGIN } from '../seo/seoConfig';

const INTERNAL_HOST_RE = /^(?:https?:\/\/)?(?:www\.)?goinfoev\.orinexai\.com(\/[^\s<>"')\]]*)?$/i;

const TOKEN_RE =
  /\[([^\]\n]+)\]\(([^)\s]+)\)|<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>|(https?:\/\/[^\s<>"')\]`]+)|((?:^|[\s(>])\/(?:ev|blogs|products|comparison|savings|range|charging|solar|battery|rider|charging-stations|content|about|contact)(?:\/[a-zA-Z0-9._~:/?#[\]@!$&'()*+,;=%-]+)?)/gi;

const TRAILING_PUNCT_RE = /[.,;:!?]+$/;

function sanitizeLinkHref(rawHref: string): { href: string; isInternal: boolean } | null {
  const trimmed = String(rawHref || '').trim();
  if (!trimmed) return null;

  // Reject dangerous schemes
  if (/^(javascript|data|vbscript|blob|file):/i.test(trimmed)) return null;

  // Protocol-relative URLs are unsafe/ambiguous
  if (trimmed.startsWith('//')) return null;

  // Internal canonical host -> relative path for SPA routing + clean canonical href
  const internalMatch = trimmed.match(INTERNAL_HOST_RE);
  if (internalMatch) {
    const pathPart = internalMatch[1] || '/';
    return { href: pathPart.startsWith('/') ? pathPart : `/${pathPart}`, isInternal: true };
  }

  // Relative single-slash internal path
  if (trimmed.startsWith('/')) {
    return { href: trimmed, isInternal: true };
  }

  // Allowed external schemes
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) {
    return { href: trimmed, isInternal: false };
  }

  return null;
}

function stripInnerHtml(raw: string): string {
  return String(raw || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .trim();
}

export function renderInlineLinks(
  text: string,
  onInternalNavigate?: (href: string) => void,
): React.ReactNode {
  const input = String(text ?? '');
  if (!input) return input;

  // Fast exit if no potential link markers exist
  if (!input.includes('http') && !input.includes('](') && !input.includes('<a') && !input.includes('/')) {
    return input;
  }

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(input)) !== null) {
    const fullMatch = match[0];
    let matchStart = match.index;

    // Group 1 & 2: Markdown [label](href)
    if (match[1] !== undefined && match[2] !== undefined) {
      if (matchStart > lastIndex) {
        nodes.push(input.slice(lastIndex, matchStart));
      }
      const safe = sanitizeLinkHref(match[2]);
      if (safe) {
        nodes.push(createAnchor(safe.href, match[1], safe.isInternal, keyIdx++, onInternalNavigate));
      } else {
        nodes.push(fullMatch);
      }
      lastIndex = matchStart + fullMatch.length;
      continue;
    }

    // Group 3 & 4: HTML <a href="...">label</a>
    if (match[3] !== undefined && match[4] !== undefined) {
      if (matchStart > lastIndex) {
        nodes.push(input.slice(lastIndex, matchStart));
      }
      const label = stripInnerHtml(match[4]) || match[3];
      const safe = sanitizeLinkHref(match[3]);
      if (safe) {
        nodes.push(createAnchor(safe.href, label, safe.isInternal, keyIdx++, onInternalNavigate));
      } else {
        nodes.push(label);
      }
      lastIndex = matchStart + fullMatch.length;
      continue;
    }

    // Group 5: Bare http(s):// URL
    if (match[5] !== undefined) {
      if (matchStart > lastIndex) {
        nodes.push(input.slice(lastIndex, matchStart));
      }
      let rawUrl = match[5];
      let trailing = '';
      const punct = rawUrl.match(TRAILING_PUNCT_RE);
      if (punct) {
        trailing = punct[0];
        rawUrl = rawUrl.slice(0, -trailing.length);
      }
      const safe = sanitizeLinkHref(rawUrl);
      if (safe) {
        const displayLabel = safe.isInternal ? `${CANONICAL_ORIGIN.replace(/^https?:\/\//, '')}${safe.href}` : rawUrl;
        nodes.push(createAnchor(safe.href, displayLabel, safe.isInternal, keyIdx++, onInternalNavigate));
      } else {
        nodes.push(rawUrl);
      }
      if (trailing) nodes.push(trailing);
      lastIndex = matchStart + fullMatch.length;
      continue;
    }

    // Group 6: Bare internal relative path like /ev/model-id or /blogs/slug
    if (match[6] !== undefined) {
      let rawToken = match[6];
      let leading = '';
      if (rawToken.length > 0 && rawToken[0] !== '/') {
        leading = rawToken[0];
        rawToken = rawToken.slice(1);
        matchStart += 1;
      }
      let trailing = '';
      const punct = rawToken.match(TRAILING_PUNCT_RE);
      if (punct) {
        trailing = punct[0];
        rawToken = rawToken.slice(0, -trailing.length);
      }

      if (matchStart - leading.length > lastIndex) {
        nodes.push(input.slice(lastIndex, matchStart - leading.length));
      }
      if (leading) nodes.push(leading);

      const safe = sanitizeLinkHref(rawToken);
      if (safe) {
        nodes.push(createAnchor(safe.href, safe.href, true, keyIdx++, onInternalNavigate));
      } else {
        nodes.push(rawToken);
      }
      if (trailing) nodes.push(trailing);
      lastIndex = match.index + fullMatch.length;
    }
  }

  if (lastIndex < input.length) {
    nodes.push(input.slice(lastIndex));
  }

  return nodes.length === 1 ? nodes[0] : nodes;
}

function createAnchor(
  href: string,
  label: string,
  isInternal: boolean,
  key: number,
  onInternalNavigate?: (href: string) => void,
) {
  if (isInternal) {
    return (
      <a
        key={`il-${key}`}
        href={href}
        onClick={(e) => {
          if (
            onInternalNavigate &&
            e.button === 0 &&
            !e.metaKey &&
            !e.ctrlKey &&
            !e.shiftKey &&
            !e.altKey
          ) {
            e.preventDefault();
            onInternalNavigate(href);
          }
        }}
        className="text-[#16A36A] font-semibold underline decoration-[#16A36A]/50 underline-offset-2 hover:text-[#0f7a4f] hover:decoration-[#0f7a4f] break-words transition-colors"
      >
        {label}
      </a>
    );
  }

  return (
    <a
      key={`el-${key}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-700 font-semibold underline decoration-blue-700/40 underline-offset-2 hover:text-blue-900 hover:decoration-blue-900 break-words transition-colors"
    >
      {label}
    </a>
  );
}
