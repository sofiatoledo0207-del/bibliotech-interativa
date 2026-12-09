import { useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowRight,
  BookCopy,
  BookOpen,
  Check,
  Cog,
  Eye,
  Hand,
  Lightbulb,
  Play,
  RefreshCw,
  RotateCcw,
  Tag,
  Terminal as TerminalIcon,
  Trophy,
} from "lucide-react";

import {
  emprestar,
  ESTADO_INICIAL,
  LINE_NOTES,
  PARTS,
  saidaConsulta,
  type Estado,
  type LineNote,
  type Part,
  type PartId,
  type Presenter,
} from "./code";
import { LETRAS, QUIZ, type QuizQuestion } from "./quiz";
import {
  CodePanel,
  ExemplarCard,
  Rich,
  SenacLogo,
  SlideLayout,
  Snippet,
  StatusPill,
  Terminal,
  useDeck,
} from "./ui";

const cols = (v: string) => ({ "--cols": v }) as CSSProperties;
const count = (v: number) => ({ "--n": v }) as CSSProperties;
const two = (n: number) => String(n).padStart(2, "0");

const DEPOIS: Estado = emprestar(ESTADO_INICIAL, 1);

/* ----------------------------- Abertura ----------------------------- */

function Cover() {
  return (
    <SlideLayout>
      <div className="slide-cols slide-grow" style={{ ...cols("1.15fr 0.85fr"), alignItems: "center" }}>
        <div className="slide-stack">
          <SenacLogo />
          <span className="slide-kicker">Senac — Tecnologia da Informação</span>
          <div>
            <h1 className="slide-title-lg">
              BIBLIO<span className="slide-accent">TECH</span>
            </h1>
            <p className="slide-subtitle" style={{ marginTop: "0.3em" }}>
              Gerenciamento de Exemplares
            </p>
          </div>
          <p className="slide-body slide-muted">
            Apresentado por <strong style={{ color: "var(--slide-fg)" }}>Sofia e Thayla</strong>
          </p>
        </div>
        <div className="slide-stack-sm">
          <CodePanel from={9} to={13} compact />
          <div className="tree-branch" style={{ margin: "0 25%" }} aria-hidden />
          <div className="slide-grid keep-2" style={count(2)}>
            {([1, 2] as const).map((n) => (
              <div key={n} className="slide-card slide-stack-sm">
                <div className="slide-row slide-caption" style={{ flexWrap: "nowrap" }}>
                  <BookOpen className="slide-icon slide-accent" aria-hidden />
                  <span>Exemplar 0{n}</span>
                </div>
                <StatusPill situacao="Disponível" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

function Projeto() {
  const itens = [
    { icon: BookOpen, t: "Representar livros", d: "Cada livro é descrito por uma classe, com o seu título." },
    {
      icon: Tag,
      t: "Identificar exemplares",
      d: "Cada exemplar individual recebe o seu próprio número.",
    },
    {
      icon: RefreshCw,
      t: "Alterar a situação",
      d: "A situação de empréstimo muda em cada exemplar, separadamente.",
    },
  ];
  return (
    <SlideLayout kicker="Apresentação do projeto" presenter="Sofia">
      <h2 className="slide-heading">O que o código representa</h2>
      <p className="slide-body" style={{ maxWidth: "36em" }}>
        O código simula uma parte de um <strong className="slide-accent">sistema de biblioteca</strong>.
        Com ele é possível representar livros, identificar exemplares individuais e alterar a
        situação de empréstimo de cada exemplar.
      </p>
      <div className="slide-grid" style={count(3)}>
        {itens.map(({ icon: Icon, t, d }) => (
          <div key={t} className="slide-card slide-stack-sm">
            <span className="exemplar-icon slide-subtitle">
              <Icon className="slide-icon" aria-hidden />
            </span>
            <div className="slide-body-lg" style={{ fontWeight: 700 }}>
              {t}
            </div>
            <p className="slide-text slide-muted">{d}</p>
          </div>
        ))}
      </div>
      <div className="slide-card slide-card-accent slide-text">
        <strong>Objetivo:</strong> demonstrar, na prática, conceitos de{" "}
        <strong className="slide-accent">Programação Orientada a Objetos</strong> em Python.
      </div>
    </SlideLayout>
  );
}

function Objetivo() {
  const objetivos = [
    "Criar uma classe que represente um livro.",
    "Criar uma classe filha que represente exemplares para empréstimo.",
    "Utilizar herança.",
    "Criar objetos independentes.",
    "Consultar as informações de cada exemplar.",
    "Alterar a situação de empréstimo de apenas um exemplar.",
  ];
  return (
    <SlideLayout kicker="Objetivo do código" presenter="Sofia">
      <h2 className="slide-heading">O que o código precisa fazer</h2>
      <div className="slide-cols" style={{ ...cols("1fr 1fr"), alignItems: "center" }}>
        <ul className="slide-stack-sm">
          {objetivos.map((o, i) => (
            <li key={o} className="slide-card slide-row slide-text" style={{ flexWrap: "nowrap" }}>
              <span className="slide-mono slide-accent" style={{ fontWeight: 700 }}>
                {two(i + 1)}
              </span>
              <span>{o}</span>
            </li>
          ))}
        </ul>
        <div>
          <div className="slide-card slide-card-accent" style={{ width: "fit-content", margin: "0 auto" }}>
            <div className="slide-label">Um título</div>
            <div className="slide-body-lg" style={{ fontWeight: 700 }}>
              Dom Casmurro
            </div>
          </div>
          <div className="tree-branch" aria-hidden />
          <div className="slide-grid keep-2" style={count(3)}>
            {([1, 2] as const).map((n) => (
              <div key={n} className="slide-card slide-stack-sm">
                <div className="slide-caption slide-muted">Exemplar</div>
                <div className="slide-subtitle slide-mono" style={{ fontWeight: 700 }}>
                  0{n}
                </div>
                <StatusPill situacao="Disponível" />
              </div>
            ))}
            <div className="slide-card slide-stack-sm dashed">
              <div className="slide-caption slide-muted">Exemplar</div>
              <div className="slide-subtitle slide-mono" style={{ fontWeight: 700 }}>
                …
              </div>
              <div className="slide-caption slide-muted">Outros exemplares</div>
            </div>
          </div>
          <p className="slide-text slide-muted" style={{ marginTop: "1em", textAlign: "center" }}>
            Um mesmo título pode ter vários exemplares, cada um com o seu próprio número e a sua
            própria situação.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}

const CONCEITOS: { nome: string; texto: string; onde: string }[] = [
  { nome: "Classe", texto: "Molde que define como os objetos serão criados.", onde: "linhas 1 e 9" },
  { nome: "Objeto", texto: "Elemento real criado a partir de uma classe.", onde: "livro1 e livro2" },
  { nome: "Atributo", texto: "Informação guardada dentro de cada objeto.", onde: "titulo, situacao…" },
  { nome: "Método", texto: "Ação que o objeto sabe executar.", onde: "consultar, emprestar" },
  {
    nome: "Construtor __init__",
    texto: "Método executado automaticamente quando o objeto é criado.",
    onde: "linhas 2 e 10",
  },
  {
    nome: "Parâmetro self",
    texto: "Representa o próprio objeto que está usando o método.",
    onde: "em todos os métodos",
  },
  {
    nome: "Herança",
    texto: "A classe filha aproveita o que a classe mãe já possui.",
    onde: "linha 9",
  },
  { nome: "super()", texto: "Dá acesso aos métodos da classe mãe.", onde: "linha 11" },
  {
    nome: "Sobrescrita de método",
    texto: "A classe filha redefine um método que herdou.",
    onde: "linha 18",
  },
  {
    nome: "Alteração de estado",
    texto: "Mudar o valor de um atributo de um objeto.",
    onde: "linha 16",
  },
];

function Conceitos({ parte }: { parte: 1 | 2 }) {
  const start = parte === 1 ? 0 : 5;
  return (
    <SlideLayout kicker={`Conceitos que serão utilizados · ${parte} de 2`} presenter="Sofia">
      <h2 className="slide-heading">
        {parte === 1 ? "Os blocos básicos da POO" : "Reaproveitar e modificar"}
      </h2>
      <div className="slide-grid slide-grow" style={{ ...count(5), alignItems: "stretch" }}>
        {CONCEITOS.slice(start, start + 5).map((c, i) => (
          <div key={c.nome} className="slide-card slide-stack-sm" style={{ alignSelf: "start" }}>
            <span className="slide-mono slide-caption slide-muted">{two(start + i + 1)}</span>
            <div className="slide-body-lg slide-accent" style={{ fontWeight: 700 }}>
              {c.nome}
            </div>
            <p className="slide-text">{c.texto}</p>
            <div className="slide-caption slide-muted slide-mono" style={{ marginTop: "0.6em" }}>
              No código: {c.onde}
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}

function CodigoCompleto() {
  return (
    <SlideLayout kicker="O código completo · 50 linhas" presenter="Sofia">
      <div className="slide-cols" style={cols("1fr 1fr")}>
        <CodePanel from={1} to={22} compact title="bibliotech.py · as duas classes" />
        <CodePanel from={24} to={50} compact title="bibliotech.py · o programa" />
      </div>
    </SlideLayout>
  );
}

/* ------------------------- Partes e linhas -------------------------- */

function PartIntro({ part }: { part: Part }) {
  const linhas = LINE_NOTES.filter((n) => n.part === part.id).map((n) => n.line);
  return (
    <SlideLayout kicker="Explicação linha por linha" presenter={part.presenter}>
      <div className="slide-cols slide-grow" style={{ ...cols("0.8fr 1.2fr"), alignItems: "center" }}>
        <div className="slide-stack">
          <span className="slide-title-lg slide-accent" style={{ fontSize: "var(--slide-title)" }}>
            {part.label}
          </span>
          <h2 className="slide-heading">{part.title}</h2>
          <p className="slide-body slide-muted">{part.resumo}</p>
          <div className="slide-row">
            <span className="slide-pill slide-caption">
              Linhas {part.from} a {part.to}
            </span>
            <span className="slide-pill slide-caption">Apresenta: {part.presenter}</span>
          </div>
        </div>
        <CodePanel from={part.from} to={part.to} soft={linhas} />
      </div>
    </SlideLayout>
  );
}

function Explain({
  label,
  icon,
  text,
  accent,
}: {
  label: string;
  icon: ReactNode;
  text: string;
  accent?: boolean;
}) {
  return (
    <div className={`slide-card ${accent ? "slide-card-accent" : ""}`}>
      <div className="slide-label">
        {icon}
        {label}
      </div>
      <p className="slide-text">
        <Rich text={text} />
      </p>
    </div>
  );
}

function LineSlide({ note }: { note: LineNote }) {
  const part = PARTS[note.part];
  const [from, to] = note.show ?? [part.from, part.to];
  return (
    <SlideLayout kicker={`${part.label} · ${part.title}`} presenter={part.presenter}>
      <div className="line-title">
        <span className="line-badge">
          Linha <b>{two(note.line)}</b>
        </span>
        <span className="slide-pill slide-caption">
          <Lightbulb className="slide-icon slide-accent" aria-hidden />
          Conceito: <strong>{note.conceito}</strong>
        </span>
      </div>
      <div className="slide-cols" style={cols("940px 1fr")}>
        <CodePanel from={from} to={to} on={[note.line]} {...(note.soft ? { soft: note.soft } : {})} />
        <div className="slide-stack-sm" style={{ gap: "calc(var(--gap) * 0.7)" }}>
          <Explain
            label="O que significa"
            icon={<Eye className="slide-icon" aria-hidden />}
            text={note.significado}
          />
          <Explain
            label="O que o Python faz"
            icon={<Cog className="slide-icon" aria-hidden />}
            text={note.python}
          />
          <Explain
            label={note.nota.rotulo}
            icon={<Lightbulb className="slide-icon" aria-hidden />}
            text={note.nota.texto}
            accent
          />
        </div>
      </div>
    </SlideLayout>
  );
}

function Sobrescrita() {
  return (
    <SlideLayout kicker="Parte 2 · Sobrescrita de método" presenter="Thayla">
      <h2 className="slide-heading">Mesmo nome, comportamento novo</h2>
      <div className="slide-cols" style={{ ...cols("1fr auto 1.25fr"), alignItems: "center" }}>
        <div className="slide-stack-sm">
          <div className="slide-label">Classe mãe · Livro</div>
          <CodePanel from={5} to={6} />
          <p className="slide-text slide-muted">Mostra 1 informação: o título.</p>
        </div>
        <ArrowRight className="slide-icon slide-accent slide-title" aria-hidden />
        <div className="slide-stack-sm">
          <div className="slide-label">Classe filha · LivroParaEmprestimo</div>
          <CodePanel from={18} to={21} />
          <p className="slide-text slide-muted">
            Mostra 3 informações: título, número do exemplar e situação.
          </p>
        </div>
      </div>
      <div className="slide-card slide-card-accent slide-text">
        <strong className="slide-accent">Sobrescrita de método (method overriding):</strong> a classe
        filha redefine o comportamento de um método herdado. Em um exemplar, vale a versão da filha.
      </div>
    </SlideLayout>
  );
}

function ClasseObjeto() {
  return (
    <SlideLayout kicker="Parte 3 · Classe × objeto" presenter="Sofia">
      <h2 className="slide-heading">Uma classe, dois objetos</h2>
      <div className="slide-cols" style={{ ...cols("0.9fr auto 1fr 1fr"), alignItems: "center" }}>
        <div className="slide-card slide-card-accent slide-stack-sm">
          <div className="slide-label">Classe · o molde</div>
          <div className="slide-body slide-mono" style={{ fontWeight: 700, overflowWrap: "anywhere" }}>
            LivroParaEmprestimo
          </div>
          <div>
            {["titulo", "numero_exemplar", "situacao"].map((a) => (
              <div key={a} className="attr-row">
                <span>atributo</span>
                <span>{a}</span>
              </div>
            ))}
          </div>
        </div>
        <ArrowRight className="slide-icon slide-accent slide-title" aria-hidden />
        <ExemplarCard obj="livro1" numero={1} situacao="Disponível" />
        <ExemplarCard obj="livro2" numero={2} situacao="Disponível" />
      </div>
      <p className="slide-body">
        Os dois possuem o <strong className="slide-accent">mesmo título</strong>, mas são{" "}
        <strong className="slide-accent">objetos diferentes</strong>, cada um com os seus próprios
        atributos.
      </p>
    </SlideLayout>
  );
}

function Saida({
  kicker,
  presenter,
  heading,
  estado,
  titulo,
  children,
}: {
  kicker: string;
  presenter: Presenter;
  heading: string;
  estado: Estado;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <SlideLayout kicker={kicker} presenter={presenter}>
      <h2 className="slide-heading">{heading}</h2>
      <div className="slide-cols" style={cols("1fr 1fr")}>
        <Terminal lines={saidaConsulta(estado, titulo)} />
        <div className="slide-stack">
          <div className="slide-grid keep-2" style={count(2)}>
            <ExemplarCard obj="livro1" numero={1} situacao={estado[1]} attrs={false} />
            <ExemplarCard obj="livro2" numero={2} situacao={estado[2]} attrs={false} />
          </div>
          {children}
        </div>
      </div>
    </SlideLayout>
  );
}

function Emprestimo() {
  const [run, setRun] = useState(0);
  return (
    <SlideLayout kicker="Parte 5 · O empréstimo em ação" presenter="Thayla">
      <h2 className="slide-heading">Só o exemplar 1 muda</h2>
      <div className="slide-cols" style={cols("0.85fr 1.15fr")}>
        <div className="slide-stack-sm">
          <div className="slide-label">A chamada</div>
          <CodePanel from={40} to={40} on={[40]} />
          <div className="slide-label" style={{ marginTop: "0.8em" }}>
            O método executado
          </div>
          <CodePanel from={15} to={16} on={[16]} />
        </div>
        <div className="slide-stack" key={run}>
          <div className="slide-card slide-stack-sm">
            <div className="slide-caption slide-muted">
              <span className="slide-mono">livro1</span> · Exemplar 01
            </div>
            <div className="slide-row">
              <StatusPill situacao="Disponível" className="loan-old" />
              <ArrowRight className="slide-icon slide-subtitle loan-arrow" aria-hidden />
              <StatusPill situacao="Emprestado" className="loan-new" />
            </div>
          </div>
          <div className="slide-card slide-stack-sm">
            <div className="slide-caption slide-muted">
              <span className="slide-mono">livro2</span> · Exemplar 02
            </div>
            <div className="slide-row">
              <StatusPill situacao="Disponível" />
              <span className="slide-caption slide-muted">continua igual: não foi alterado</span>
            </div>
          </div>
          <div className="slide-card slide-card-accent slide-text">
            Cada objeto possui o <strong className="slide-accent">seu próprio estado</strong> e os
            seus próprios atributos.
          </div>
          <div>
            <button type="button" className="slide-btn slide-btn-ghost" onClick={() => setRun((r) => r + 1)}>
              <Play className="slide-icon" aria-hidden />
              Repetir animação
            </button>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

function Comparacao() {
  const bloco = (titulo: string, estado: Estado) => (
    <div className="slide-card slide-stack">
      <div className="slide-subtitle" style={{ fontWeight: 700 }}>
        {titulo}
      </div>
      {([1, 2] as const).map((n) => (
        <div key={n} className="slide-row" style={{ justifyContent: "space-between" }}>
          <span className="slide-body">Exemplar 0{n}</span>
          <StatusPill situacao={estado[n]} />
        </div>
      ))}
    </div>
  );
  return (
    <SlideLayout kicker="Comparação" presenter="Sofia e Thayla">
      <h2 className="slide-heading">Antes e depois</h2>
      <div className="slide-cols" style={{ ...cols("1fr auto 1fr"), alignItems: "center" }}>
        {bloco("ANTES DO EMPRÉSTIMO", ESTADO_INICIAL)}
        <div className="slide-stack-sm" style={{ alignItems: "center" }}>
          <code className="ic slide-caption">livro1.emprestar()</code>
          <ArrowRight className="slide-icon slide-accent slide-title" aria-hidden />
        </div>
        {bloco("DEPOIS DO EMPRÉSTIMO", DEPOIS)}
      </div>
      <div className="slide-card slide-card-accent slide-body">
        Objetos diferentes podem pertencer à <strong className="slide-accent">mesma classe</strong> e
        possuir <strong className="slide-accent">estados independentes</strong>.
      </div>
    </SlideLayout>
  );
}

/* --------------------------- Demonstração --------------------------- */

function Demo() {
  const [estado, setEstado] = useState<Estado>(ESTADO_INICIAL);
  const emprestado = estado[1] === "Emprestado";
  return (
    <SlideLayout kicker="Demonstração interativa" presenter="Sofia e Thayla">
      <div className="line-title">
        <h2 className="slide-heading">TESTE O SISTEMA</h2>
        <span className="slide-pill slide-caption" style={{ whiteSpace: "normal" }}>
          Simulação visual da lógica do código Python
        </span>
      </div>
      <div className="slide-grid" style={count(2)}>
        <ExemplarCard obj="livro1" numero={1} situacao={estado[1]} />
        <ExemplarCard obj="livro2" numero={2} situacao={estado[2]} />
      </div>
      <div className="slide-row">
        <button
          type="button"
          className="slide-btn"
          disabled={emprestado}
          onClick={() => setEstado((e) => emprestar(e, 1))}
        >
          <BookCopy className="slide-icon" aria-hidden />
          Emprestar exemplar 01
        </button>
        <button type="button" className="slide-btn slide-btn-ghost" onClick={() => setEstado(ESTADO_INICIAL)}>
          <RotateCcw className="slide-icon" aria-hidden />
          Reiniciar demonstração
        </button>
      </div>
      <p className="slide-caption slide-muted" role="status">
        <TerminalIcon className="slide-icon" style={{ display: "inline", marginRight: "0.5em" }} aria-hidden />
        {emprestado ? (
          <>
            No código Python, isso equivale à linha 40: <code className="ic">livro1.emprestar()</code>.
            O exemplar 02 não foi alterado.
          </>
        ) : (
          <>Os dois exemplares começam disponíveis, como define a linha 13 do código.</>
        )}{" "}
        Esta tela apenas reproduz a lógica: o navegador não executa o código Python original.
      </p>
    </SlideLayout>
  );
}

/* ------------------------------- Quiz ------------------------------- */

function QuizIntro() {
  const regras = [
    { icon: Eye, t: "Uma pergunta por vez, projetada para toda a turma." },
    { icon: Hand, t: "Responda em voz alta ou levantando a mão." },
    { icon: Lightbulb, t: "Sofia e Thayla revelam a resposta e explicam." },
  ];
  return (
    <SlideLayout kicker="Quiz presencial · 5 perguntas" presenter="Sofia e Thayla">
      <div className="slide-stack slide-grow slide-center">
        <h2 className="slide-title">
          DESAFIO BIBLIO<span className="slide-accent">TECH</span>
        </h2>
        <p className="slide-subtitle slide-accent" style={{ fontWeight: 700 }}>
          VOCÊ SABE PYTHON?
        </p>
        <div className="slide-grid" style={count(3)}>
          {regras.map(({ icon: Icon, t }) => (
            <div key={t} className="slide-card slide-stack-sm">
              <span className="exemplar-icon slide-subtitle">
                <Icon className="slide-icon" aria-hidden />
              </span>
              <p className="slide-body">{t}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}

function QuizSlide({ q, n }: { q: QuizQuestion; n: number }) {
  const [revelada, setRevelada] = useState(false);
  const { next } = useDeck();
  const ultima = n === QUIZ.length;
  return (
    <SlideLayout kicker={`Desafio BiblioTech · Pergunta ${two(n)} de ${two(QUIZ.length)}`}>
      <div className="line-title">
        <span className="slide-kicker">
          Pergunta {two(n)} — {q.tema}
        </span>
        <span className="slide-chrome slide-muted">
          Lê: {q.le} · Revela: {q.revela}
        </span>
      </div>
      <div className="slide-cols" style={{ ...cols(q.codigo ? "1fr 1fr" : "1fr"), alignItems: "center" }}>
        <h2 className="slide-subtitle" style={{ fontWeight: 600 }}>
          <Rich text={q.pergunta} />
        </h2>
        {q.codigo && <Snippet lines={q.codigo} title="trecho com erro" />}
      </div>
      <div className="slide-grid" style={count(2)}>
        {q.alternativas.map((a, i) => (
          <div
            key={a}
            className="quiz-opt"
            data-state={!revelada ? "idle" : i === q.correta ? "correct" : "dim"}
            data-testid={`alt-${LETRAS[i]}`}
          >
            <span className="quiz-letter">{LETRAS[i]}</span>
            <span>{a}</span>
            {revelada && i === q.correta && (
              <Check className="slide-icon" style={{ marginLeft: "auto" }} aria-label="Resposta correta" />
            )}
          </div>
        ))}
      </div>
      <div className="slide-cols" style={{ ...cols("1fr auto"), alignItems: "center" }}>
        <div role="status">
          {revelada ? (
            <div className="slide-card slide-card-accent slide-text reveal-in">
              <strong className="slide-accent">Resposta correta: {LETRAS[q.correta]}.</strong>{" "}
              {q.explicacao}
            </div>
          ) : (
            <p className="slide-text slide-muted">Qual alternativa a turma escolhe?</p>
          )}
        </div>
        {revelada ? (
          <button type="button" className="slide-btn" onClick={next}>
            {ultima ? "Concluir desafio" : "Próxima pergunta"}
            <ArrowRight className="slide-icon" aria-hidden />
          </button>
        ) : (
          <button type="button" className="slide-btn" onClick={() => setRevelada(true)}>
            <Eye className="slide-icon" aria-hidden />
            Revelar resposta
          </button>
        )}
      </div>
    </SlideLayout>
  );
}

function QuizFim() {
  return (
    <SlideLayout kicker="Desafio BiblioTech" presenter="Sofia e Thayla">
      <div className="slide-stack slide-grow slide-center" style={{ alignItems: "center", textAlign: "center" }}>
        <span className="exemplar-icon slide-title">
          <Trophy className="slide-icon" aria-hidden />
        </span>
        <h2 className="slide-title">
          DESAFIO <span className="slide-accent">CONCLUÍDO!</span>
        </h2>
        <p className="slide-subtitle" style={{ maxWidth: "22em" }}>
          Turma aprovada: conhecimento emprestado com sucesso, e sem prazo de devolução.
        </p>
      </div>
    </SlideLayout>
  );
}

/* ----------------------------- Conclusão ---------------------------- */

function Conclusao() {
  const itens = [
    "Como criar classes e objetos.",
    "Como utilizar herança.",
    "Como trabalhar com atributos e métodos.",
    "Como modificar o estado de um objeto.",
    "Como criar objetos independentes.",
  ];
  return (
    <SlideLayout kicker="Conclusão" presenter="Sofia e Thayla">
      <h2 className="slide-heading">O que aprendemos na prática</h2>
      <p className="slide-text slide-muted" style={{ maxWidth: "44em" }}>
        Por meio desse código, foi possível compreender na prática conceitos importantes da
        Programação Orientada a Objetos em Python.
      </p>
      <div className="slide-grid" style={count(5)}>
        {itens.map((t) => (
          <div key={t} className="slide-card slide-stack-sm">
            <Check className="slide-icon slide-accent slide-body-lg" aria-hidden />
            <p className="slide-text">{t}</p>
          </div>
        ))}
      </div>
      <blockquote className="quote slide-subtitle">
        “Mais do que organizar livros, aprendemos a organizar ideias por meio da programação.”
      </blockquote>
      <div className="slide-row" style={{ justifyContent: "space-between", marginTop: "auto" }}>
        <div>
          <div className="slide-body-lg" style={{ fontWeight: 700 }}>
            Sofia e Thayla
          </div>
          <div className="slide-caption slide-muted">Senac — Tecnologia da Informação</div>
        </div>
        <SenacLogo />
      </div>
    </SlideLayout>
  );
}

/* ----------------------------- Registry ----------------------------- */

export type SectionId = "abertura" | PartId | "comparacao" | "demo" | "quiz" | "conclusao";

export type SlideDef = {
  id: string;
  title: string;
  section: SectionId;
  render: () => ReactNode;
};

export const SECTIONS: { id: SectionId; label: string; presenter: Presenter }[] = [
  { id: "abertura", label: "Abertura e conceitos", presenter: "Sofia" },
  ...Object.values(PARTS).map((p) => ({
    id: p.id,
    label: `${p.label} · ${p.title}`,
    presenter: p.presenter,
  })),
  { id: "comparacao", label: "Comparação · Antes e depois", presenter: "Sofia e Thayla" },
  { id: "demo", label: "Teste o sistema", presenter: "Sofia e Thayla" },
  { id: "quiz", label: "Desafio BiblioTech", presenter: "Sofia e Thayla" },
  { id: "conclusao", label: "Conclusão", presenter: "Sofia e Thayla" },
];

function partSlides(id: PartId, extras: Record<number, SlideDef> = {}, tail: SlideDef[] = []) {
  const part = PARTS[id];
  const out: SlideDef[] = [
    { id: `${id}-intro`, title: `${part.label} — ${part.title}`, section: id, render: () => <PartIntro part={part} /> },
  ];
  for (const note of LINE_NOTES.filter((n) => n.part === id)) {
    out.push({
      id: `linha-${note.line}`,
      title: `Linha ${note.line}`,
      section: id,
      render: () => <LineSlide note={note} />,
    });
    const extra = extras[note.line];
    if (extra) out.push(extra);
  }
  return [...out, ...tail];
}

export const SLIDES: SlideDef[] = [
  { id: "capa", title: "BIBLIOTECH", section: "abertura", render: () => <Cover /> },
  { id: "projeto", title: "Apresentação do projeto", section: "abertura", render: () => <Projeto /> },
  { id: "objetivo", title: "Objetivo do código", section: "abertura", render: () => <Objetivo /> },
  { id: "conceitos-1", title: "Conceitos (1 de 2)", section: "abertura", render: () => <Conceitos parte={1} /> },
  { id: "conceitos-2", title: "Conceitos (2 de 2)", section: "abertura", render: () => <Conceitos parte={2} /> },
  { id: "codigo", title: "O código completo", section: "abertura", render: () => <CodigoCompleto /> },
  ...partSlides("p1"),
  ...partSlides("p2", {}, [
    { id: "sobrescrita", title: "Sobrescrita de método", section: "p2", render: () => <Sobrescrita /> },
  ]),
  ...partSlides("p3", {}, [
    { id: "classe-objeto", title: "Classe × objeto", section: "p3", render: () => <ClasseObjeto /> },
  ]),
  ...partSlides("p4", {}, [
    {
      id: "saida-antes",
      title: "Saída antes do empréstimo",
      section: "p4",
      render: () => (
        <Saida
          kicker="Parte 4 · Prévia do resultado"
          presenter="Sofia"
          heading="O que aparece na tela"
          estado={ESTADO_INICIAL}
          titulo="=== ANTES DO EMPRÉSTIMO ==="
        >
          <div className="slide-card slide-card-accent slide-text">
            Os dois começam com a situação <strong className="slide-accent">“Disponível”</strong>,
            porque esse é o valor definido no construtor, na linha 13.
          </div>
        </Saida>
      ),
    },
  ]),
  ...partSlides("p5", {}, [
    { id: "emprestimo", title: "O empréstimo em ação", section: "p5", render: () => <Emprestimo /> },
  ]),
  ...partSlides("p6", {}, [
    {
      id: "saida-depois",
      title: "Resultado final",
      section: "p6",
      render: () => (
        <Saida
          kicker="Parte 6 · Resultado final"
          presenter="Thayla"
          heading="O que aparece na tela agora"
          estado={DEPOIS}
          titulo="=== DEPOIS DO EMPRÉSTIMO ==="
        >
          <div className="slide-card slide-card-accent slide-text">
            Só o exemplar 1 aparece como <strong className="slide-accent">“Emprestado”</strong>. O
            exemplar 2 continua “Disponível”: são objetos diferentes.
          </div>
        </Saida>
      ),
    },
  ]),
  { id: "comparacao", title: "Antes e depois", section: "comparacao", render: () => <Comparacao /> },
  { id: "demo", title: "Teste o sistema", section: "demo", render: () => <Demo /> },
  { id: "quiz", title: "Desafio BiblioTech", section: "quiz", render: () => <QuizIntro /> },
  ...QUIZ.map((q, i) => ({
    id: `quiz-${i + 1}`,
    title: `Pergunta ${i + 1}`,
    section: "quiz" as const,
    render: () => <QuizSlide q={q} n={i + 1} />,
  })),
  { id: "quiz-fim", title: "Desafio concluído", section: "quiz", render: () => <QuizFim /> },
  { id: "conclusao", title: "Conclusão", section: "conclusao", render: () => <Conclusao /> },
];
