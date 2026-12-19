import { ReactNode } from "react";
import type { Lang } from "@/data/profile";

const PY = new Set([
  "import", "from", "def", "return", "as", "assert", "if", "else", "for", "in", "with", "class", "True", "False", "None",
]);
const SQL = new Set([
  "SELECT", "FROM", "WHERE", "GROUP", "BY", "CREATE", "OR", "REPLACE", "TABLE", "AS", "COUNT", "DISTINCT", "SUM",
  "JOIN", "ON", "AND", "LEFT", "INSERT", "INTO", "ORDER", "LIMIT", "WITH", "OVER", "PARTITION",
]);

/** Tiny syntax highlighter (no dependency) for the code showcase. */
export function highlight(code: string, lang: Lang): ReactNode[] {
  const keywords = lang === "sql" ? SQL : PY;
  const re = /(#.*|--.*)|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|\b([A-Za-z_][A-Za-z0-9_]*)\b(\()?|\b(\d+)\b/g;
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code)) !== null) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [full, comment, str, ident, paren, num] = m;
    if (comment) {
      out.push(<span key={key++} className="italic text-slate-500">{comment}</span>);
    } else if (str) {
      out.push(<span key={key++} className="text-emerald-300">{str}</span>);
    } else if (ident) {
      const isKw = keywords.has(lang === "sql" ? ident.toUpperCase() : ident);
      if (isKw) out.push(<span key={key++} className="text-violet-300">{ident}</span>);
      else if (paren) out.push(<span key={key++} className="text-cyan-300">{ident}</span>);
      else out.push(ident);
      if (paren) out.push("(");
    } else if (num) {
      out.push(<span key={key++} className="text-amber-300">{num}</span>);
    } else {
      out.push(full);
    }
    last = m.index + full.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}
