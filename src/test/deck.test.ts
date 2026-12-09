import { describe, expect, it } from "vitest";

import { CODE_LINES, emprestar, ESTADO_INICIAL, LINE_NOTES } from "@/deck/code";
import { QUIZ } from "@/deck/quiz";

describe("BIBLIOTECH deck rules", () => {
  it("keeps the original code: 50 lines, first and last unchanged", () => {
    expect(CODE_LINES).toHaveLength(50);
    expect(CODE_LINES[0]).toBe("class Livro:");
    expect(CODE_LINES[15]).toBe('        self.situacao = "Emprestado"');
    expect(CODE_LINES[31]).toBe('print("\\nExemplar 1:")');
    expect(CODE_LINES[49]).toBe("livro2.consultar()");
  });

  it("explains every non-blank line exactly once, in the original order", () => {
    const nonBlank = CODE_LINES.flatMap((l, i) => (l.trim() ? [i + 1] : []));
    const explained = LINE_NOTES.map((n) => n.line).filter((n) => CODE_LINES[n - 1]?.trim());
    expect(explained).toEqual(nonBlank);
  });

  it("explains the blank lines too", () => {
    expect(LINE_NOTES.some((n) => CODE_LINES[n.line - 1] === "")).toBe(true);
  });

  it("lending exemplar 1 leaves exemplar 2 available", () => {
    expect(ESTADO_INICIAL).toEqual({ 1: "Disponível", 2: "Disponível" });
    expect(emprestar(ESTADO_INICIAL, 1)).toEqual({ 1: "Emprestado", 2: "Disponível" });
  });

  it("quiz has five questions with answers B, B, B, C, C", () => {
    expect(QUIZ.map((q) => "ABCD"[q.correta])).toEqual(["B", "B", "B", "C", "C"]);
  });
});
