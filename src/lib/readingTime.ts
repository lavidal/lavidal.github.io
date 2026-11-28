const CJK_CHAR_RE = /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g;
const FENCED_CODE_RE = /```[\s\S]*?```|~~~[\s\S]*?~~~/g;
const INLINE_CODE_RE = /`[^`\n]+`/g;
const DISPLAY_MATH_RE = /\$\$[\s\S]*?\$\$/g;
const INLINE_MATH_RE = /\$[^$\n]+?\$/g;
const MARKDOWN_SYNTAX_RE = /!\[[^\]]*\]\([^)]*\)|\[([^\]]*)\]\([^)]*\)|[#>*_~|-]+/g;

const LATIN_WPM = 230;
const CJK_CPM = 400;

/**
 * Estimates reading time in minutes (minimum 1) for English, Chinese, or mixed prose.
 */
export function readingTime(rawText: string): number {
  if (!rawText || !rawText.trim()) {
    return 1;
  }

  const stripped = rawText
    .replace(FENCED_CODE_RE, ' ')
    .replace(INLINE_CODE_RE, ' ')
    .replace(DISPLAY_MATH_RE, ' math ')
    .replace(INLINE_MATH_RE, ' math ')
    .replace(MARKDOWN_SYNTAX_RE, ' $1 ');

  const cjkMatches = stripped.match(CJK_CHAR_RE);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;

  const withoutCjk = stripped.replace(CJK_CHAR_RE, ' ');
  const latinWords = withoutCjk
    .trim()
    .split(/\s+/)
    .filter((token) => /[a-zA-Z0-9]/.test(token)).length;

  const minutes = latinWords / LATIN_WPM + cjkCount / CJK_CPM;
  return Math.max(1, Math.ceil(minutes));
}
