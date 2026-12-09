import { createContext, Fragment, useContext, type ReactNode } from "react";
import { BookOpen, Mic } from "lucide-react";

import logo from "@/assets/senac-logo.png.asset.json";
import { cn } from "@/lib/utils";

import { CODE_LINES, type Presenter, type Situacao } from "./code";

export const DeckContext = createContext<{ next: () => void; prev: () => void }>({
  next: () => {},
  prev: () => {},
});
export const useDeck = () => useContext(DeckContext);

/** Official Senac logo, shown untouched on a white plate. */
export function SenacLogo({ className }: { className?: string }) {
  return (
    <span className={cn("senac-logo", className)}>
      <img src={logo.url} alt="Senac" width={719} height={392} />
    </span>
  );
}

/** Renders `inline code` marked with backticks. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("`").map((part, i) =>
        i % 2 === 1 ? (
          <code key={i} className="ic">
            {part}
          </code>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function SlideLayout({
  kicker,
  presenter,
  children,
}: {
  kicker?: string;
  presenter?: Presenter;
  children: ReactNode;
}) {
  return (
    <div className="slide-content">
      <div className="slide-pad">
        {(kicker || presenter) && (
          <header className="slide-head">
            <span className="slide-kicker">{kicker}</span>
            {presenter && (
              <span className="slide-pill slide-chrome slide-muted">
                <Mic className="slide-icon" aria-hidden />
                {presenter}
              </span>
            )}
          </header>
        )}
        <div className="slide-body-area">{children}</div>
      </div>
    </div>
  );
}

const TOKEN_RE = /(#.*$)|(f?"(?:[^"\\]|\\.)*")|\b(class|def)\b|\b(self|super|print)\b|\b(\d+)\b/g;
const TOKEN_CLASS = ["tok-com", "tok-str", "tok-kw", "tok-bi", "tok-num"];

function Highlighted({ line }: { line: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN_RE)) {
    const start = m.index;
    if (start > last) out.push(line.slice(last, start));
    const group = m.slice(1).findIndex((g) => g !== undefined);
    out.push(
      <span key={start} className={TOKEN_CLASS[group] ?? ""}>
        {m[0]}
      </span>,
    );
    last = start + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return <>{out.length ? out : "\u00a0"}</>;
}

export function CodeFrame({
  title,
  compact,
  children,
}: {
  title: string;
  compact?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cn("code-panel", compact && "code-compact")}>
      <div className="code-bar">
        <span className="code-dot" />
        <span className="code-dot" />
        <span className="code-dot" />
        <span className="code-bar-title">{title}</span>
      </div>
      <div className="code-scroll" data-noswipe>
        {children}
      </div>
    </div>
  );
}

/** Original code, lines `from`–`to`, with the original numbering. */
export function CodePanel({
  from,
  to,
  on = [],
  soft = [],
  compact,
  title = "bibliotech.py",
}: {
  from: number;
  to: number;
  on?: number[];
  soft?: number[];
  compact?: boolean;
  title?: string;
}) {
  const rows: ReactNode[] = [];
  for (let n = from; n <= to; n++) {
    const hl = on.includes(n) ? "on" : soft.includes(n) ? "soft" : on.length ? "off" : "none";
    rows.push(
      <div key={n} className="code-line" data-hl={hl} data-line={n}>
        <span className="code-num">{n}</span>
        <span>
          <Highlighted line={CODE_LINES[n - 1] ?? ""} />
        </span>
      </div>,
    );
  }
  return (
    <CodeFrame title={title} {...(compact ? { compact } : {})}>
      {rows}
    </CodeFrame>
  );
}

/** Loose snippet that is not part of the original file (quiz). */
export function Snippet({ lines, title }: { lines: string[]; title: string }) {
  return (
    <CodeFrame title={title}>
      {lines.map((l, i) => (
        <div key={i} className="code-line" data-hl="none">
          <span className="code-num">{i + 1}</span>
          <span>
            <Highlighted line={l} />
          </span>
        </div>
      ))}
    </CodeFrame>
  );
}

export function Terminal({ lines, title = "Saída do programa" }: { lines: string[]; title?: string }) {
  return (
    <CodeFrame title={title}>
      {lines.map((l, i) => {
        const [before, after] = l.split("Emprestado");
        return (
          <div key={i} className="term-line">
            {after === undefined ? (
              l
            ) : (
              <>
                {before}
                <span className="term-hot">Emprestado</span>
                {after}
              </>
            )}
          </div>
        );
      })}
    </CodeFrame>
  );
}

export function StatusPill({ situacao, className }: { situacao: Situacao; className?: string }) {
  return (
    <span className={cn("status slide-caption", className)} data-state={situacao}>
      {situacao}
    </span>
  );
}

export function ExemplarCard({
  obj,
  numero,
  situacao,
  attrs = true,
}: {
  obj: string;
  numero: 1 | 2;
  situacao: Situacao;
  attrs?: boolean;
}) {
  return (
    <div
      className="slide-card exemplar slide-stack-sm"
      data-state={situacao}
      data-testid={`exemplar-${numero}`}
    >
      <div className="slide-row" style={{ flexWrap: "nowrap" }}>
        <span className="exemplar-icon slide-body-lg">
          <BookOpen className="slide-icon" aria-hidden />
        </span>
        <div style={{ minWidth: 0 }}>
          <div className="slide-body-lg" style={{ fontWeight: 700 }}>
            Dom Casmurro
          </div>
          <div className="slide-caption slide-muted">
            Exemplar 0{numero} · <span className="slide-mono">{obj}</span>
          </div>
        </div>
      </div>
      {attrs && (
        <div>
          <div className="attr-row">
            <span>titulo</span>
            <span>"Dom Casmurro"</span>
          </div>
          <div className="attr-row">
            <span>numero_exemplar</span>
            <span>{numero}</span>
          </div>
          <div className="attr-row">
            <span>situacao</span>
            <span>"{situacao}"</span>
          </div>
        </div>
      )}
      <StatusPill situacao={situacao} />
    </div>
  );
}
