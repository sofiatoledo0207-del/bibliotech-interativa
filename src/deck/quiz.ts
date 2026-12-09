export type QuizQuestion = {
  tema: string;
  pergunta: string;
  codigo?: string[];
  alternativas: [string, string, string, string];
  correta: 0 | 1 | 2 | 3;
  explicacao: string;
  le: "Sofia" | "Thayla";
  revela: "Sofia" | "Thayla";
};

export const LETRAS = ["A", "B", "C", "D"] as const;

export const QUIZ: QuizQuestion[] = [
  {
    tema: "Encontre o erro",
    pergunta: "Observe o código. Qual é o problema?",
    codigo: ["def emprestar(self):", '    self.situacao == "Emprestado"'],
    alternativas: [
      "O método deveria se chamar consultar.",
      "Foi usado “==” em vez de “=”.",
      "A variável deveria se chamar livro.",
      "Está faltando um print.",
    ],
    correta: 1,
    explicacao:
      "“==” é utilizado para comparar valores, enquanto “=” é utilizado para atribuir um valor a uma variável ou atributo.",
    le: "Sofia",
    revela: "Thayla",
  },
  {
    tema: "Herança",
    pergunta: "O que significa `class LivroParaEmprestimo(Livro)`?",
    alternativas: [
      "Que a classe foi apagada.",
      "Que LivroParaEmprestimo herda de Livro.",
      "Que Livro é um objeto.",
      "Que as duas classes são iguais.",
    ],
    correta: 1,
    explicacao:
      "A classe LivroParaEmprestimo é uma classe filha que herda características da classe Livro.",
    le: "Thayla",
    revela: "Sofia",
  },
  {
    tema: "super()",
    pergunta: "Para que serve `super().__init__(titulo)`?",
    alternativas: [
      "Criar um novo arquivo.",
      "Chamar o construtor da classe mãe.",
      "Emprestar o livro automaticamente.",
      "Excluir o título.",
    ],
    correta: 1,
    explicacao:
      "O super() permite acessar métodos da classe mãe. Nesse caso, chama o construtor de Livro para inicializar o título.",
    le: "Sofia",
    revela: "Thayla",
  },
  {
    tema: "Objetos",
    pergunta: "Depois de executar `livro1.emprestar()`, o que acontece?",
    alternativas: [
      "Os dois exemplares ficam emprestados.",
      "Os dois exemplares ficam disponíveis.",
      "Apenas o exemplar 1 fica emprestado.",
      "O exemplar 2 é excluído.",
    ],
    correta: 2,
    explicacao:
      "O método é chamado apenas no objeto livro1, então somente a situação do primeiro exemplar é alterada.",
    le: "Thayla",
    revela: "Sofia",
  },
  {
    tema: "Sobrescrita",
    pergunta:
      "Quando a classe filha cria seu próprio método `consultar()`, com o mesmo nome do método da classe mãe, isso é chamado de:",
    alternativas: [
      "Herança múltipla.",
      "Encapsulamento.",
      "Sobrescrita de método.",
      "Instanciação.",
    ],
    correta: 2,
    explicacao:
      "A sobrescrita acontece quando uma classe filha redefine um método que já existe na classe mãe.",
    le: "Sofia",
    revela: "Thayla",
  },
];
