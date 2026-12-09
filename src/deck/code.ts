// The original Python code. It must stay byte-for-byte as the user provided it.
export const CODE = String.raw`class Livro:
    def __init__(self, titulo):
        self.titulo = titulo

    def consultar(self):
        print(f"Título: {self.titulo}")


class LivroParaEmprestimo(Livro):
    def __init__(self, titulo, numero_exemplar):
        super().__init__(titulo)
        self.numero_exemplar = numero_exemplar
        self.situacao = "Disponível"

    def emprestar(self):
        self.situacao = "Emprestado"

    def consultar(self):
        print(f"Título: {self.titulo}")
        print(f"Número do exemplar: {self.numero_exemplar}")
        print(f"Situação: {self.situacao}")


# Criando dois exemplares do mesmo livro
livro1 = LivroParaEmprestimo("Dom Casmurro", 1)
livro2 = LivroParaEmprestimo("Dom Casmurro", 2)


# Dados antes do empréstimo
print("=== ANTES DO EMPRÉSTIMO ===")

print("\nExemplar 1:")
livro1.consultar()

print("\nExemplar 2:")
livro2.consultar()


# Emprestando apenas o primeiro exemplar
livro1.emprestar()


# Dados depois do empréstimo
print("\n=== DEPOIS DO EMPRÉSTIMO ===")

print("\nExemplar 1:")
livro1.consultar()

print("\nExemplar 2:")
livro2.consultar()`;

export const CODE_LINES = CODE.split("\n");

export type Presenter = "Sofia" | "Thayla" | "Sofia e Thayla";
export type PartId = "p1" | "p2" | "p3" | "p4" | "p5" | "p6";

export type Part = {
  id: PartId;
  label: string;
  title: string;
  resumo: string;
  from: number;
  to: number;
  presenter: Presenter;
};

export const PARTS: Record<PartId, Part> = {
  p1: {
    id: "p1",
    label: "Parte 1",
    title: "Classe Livro",
    resumo: "A classe mãe: o molde que representa qualquer livro.",
    from: 1,
    to: 6,
    presenter: "Sofia",
  },
  p2: {
    id: "p2",
    label: "Parte 2",
    title: "Classe LivroParaEmprestimo",
    resumo: "A classe filha: herança, super(), novos atributos e sobrescrita.",
    from: 9,
    to: 21,
    presenter: "Thayla",
  },
  p3: {
    id: "p3",
    label: "Parte 3",
    title: "Criação dos objetos",
    resumo: "Dois exemplares do mesmo livro, criados a partir da mesma classe.",
    from: 24,
    to: 26,
    presenter: "Sofia",
  },
  p4: {
    id: "p4",
    label: "Parte 4",
    title: "Dados antes do empréstimo",
    resumo: "A primeira consulta: como cada exemplar começa.",
    from: 29,
    to: 36,
    presenter: "Sofia",
  },
  p5: {
    id: "p5",
    label: "Parte 5",
    title: "Realizando o empréstimo",
    resumo: "Uma única chamada de método altera um único objeto.",
    from: 39,
    to: 40,
    presenter: "Thayla",
  },
  p6: {
    id: "p6",
    label: "Parte 6",
    title: "Dados depois do empréstimo",
    resumo: "A segunda consulta: o que mudou e o que continuou igual.",
    from: 43,
    to: 50,
    presenter: "Thayla",
  },
};

export type LineNote = {
  line: number;
  part: PartId;
  /** Excerpt shown beside the explanation, when it differs from the part's range. */
  show?: [number, number];
  /** Extra lines softly marked (used by the blank-line slide). */
  soft?: number[];
  significado: string;
  python: string;
  conceito: string;
  nota: { rotulo: "Analogia" | "Exemplo" | "Atenção" | "Observação"; texto: string };
};

// One entry per explained line, in the original order. Backticks mark inline code.
export const LINE_NOTES: LineNote[] = [
  {
    line: 1,
    part: "p1",
    significado:
      "Cria a classe `Livro`: um molde que descreve como todo livro do sistema será representado.",
    python:
      "Lê a palavra `class`, registra o nome `Livro` e trata as linhas indentadas abaixo como parte da classe.",
    conceito: "Classe",
    nota: {
      rotulo: "Analogia",
      texto:
        "É como uma ficha de cadastro em branco: ainda não é um livro, mas define o que todo livro terá.",
    },
  },
  {
    line: 2,
    part: "p1",
    significado:
      "Define o construtor. Ele recebe `self` (a própria instância) e `titulo` (o nome do livro).",
    python:
      "Guarda o método na classe e o executa automaticamente toda vez que um objeto é criado.",
    conceito: "Construtor __init__ · self",
    nota: {
      rotulo: "Analogia",
      texto: "É o momento de preencher a ficha, assim que o livro chega à biblioteca.",
    },
  },
  {
    line: 3,
    part: "p1",
    significado:
      "Cria o atributo `titulo` dentro do objeto e guarda nele o valor recebido pelo parâmetro.",
    python:
      "Pega o valor de `titulo`, à direita do `=`, e o armazena na instância, em `self.titulo`.",
    conceito: "Atributo",
    nota: {
      rotulo: "Analogia",
      texto:
        "À direita está o que foi informado; à esquerda, o campo da ficha onde isso fica escrito.",
    },
  },
  {
    line: 4,
    part: "p1",
    show: [1, 9],
    soft: [7, 8],
    significado:
      "Linha em branco: separa visualmente o construtor do método `consultar`. É organização do código.",
    python: "Ignora a linha. Ela não executa nada e não muda o resultado do programa.",
    conceito: "Organização visual",
    nota: {
      rotulo: "Observação",
      texto:
        "O mesmo vale para as outras linhas em branco: uma separa métodos (14 e 17); duas separam classes e blocos (7 e 8).",
    },
  },
  {
    line: 5,
    part: "p1",
    significado:
      "Cria o método `consultar`, responsável por apresentar as informações do livro.",
    python:
      "Registra o método na classe. O código dentro dele só roda quando alguém chamar `consultar()`.",
    conceito: "Método",
    nota: {
      rotulo: "Analogia",
      texto: "É uma ação que o livro sabe fazer: “mostre os seus dados”.",
    },
  },
  {
    line: 6,
    part: "p1",
    significado: "Exibe na tela o texto “Título: ” seguido do título guardado no objeto.",
    python:
      "O `f` antes das aspas cria uma f-string: `{self.titulo}` é trocado pelo valor do atributo e o `print` mostra o resultado.",
    conceito: "print · f-string · self",
    nota: {
      rotulo: "Exemplo",
      texto: "Se `self.titulo` for “Dom Casmurro”, a saída será `Título: Dom Casmurro`.",
    },
  },
  {
    line: 9,
    part: "p2",
    significado:
      "Cria a classe `LivroParaEmprestimo` como filha de `Livro`. O `(Livro)` indica a herança.",
    python:
      "Cria a nova classe ligada à classe mãe: o que `Livro` possui passa a valer também para ela.",
    conceito: "Herança",
    nota: {
      rotulo: "Analogia",
      texto: "Todo exemplar para empréstimo é um livro, com algumas informações a mais.",
    },
  },
  {
    line: 10,
    part: "p2",
    significado:
      "Define o construtor da classe filha. Além do título, recebe o número que identifica cada exemplar.",
    python:
      "Ao criar um objeto desta classe, executa este construtor, e não o da classe `Livro`.",
    conceito: "Construtor · Parâmetros",
    nota: {
      rotulo: "Exemplo",
      texto:
        "Em `LivroParaEmprestimo(\"Dom Casmurro\", 1)`, `titulo` recebe o nome e `numero_exemplar` recebe 1.",
    },
  },
  {
    line: 11,
    part: "p2",
    significado: "Chama o construtor da classe mãe, `Livro`, entregando a ele o título.",
    python:
      "`super()` dá acesso aos métodos da classe mãe. O Python executa a linha 3 e cria `self.titulo` no objeto.",
    conceito: "super()",
    nota: {
      rotulo: "Analogia",
      texto: "A filha não refaz o que a mãe já sabe fazer: pede a ela que cuide do título.",
    },
  },
  {
    line: 12,
    part: "p2",
    significado:
      "Cria o atributo `numero_exemplar`, que identifica cada exemplar individualmente.",
    python: "Guarda no objeto o número recebido pelo parâmetro `numero_exemplar`.",
    conceito: "Atributo",
    nota: {
      rotulo: "Analogia",
      texto: "É a etiqueta numerada na lombada: mesmo título, cópias diferentes.",
    },
  },
  {
    line: 13,
    part: "p2",
    significado:
      "Define a situação inicial: todo exemplar começa disponível para empréstimo.",
    python:
      "Cria o atributo `situacao` com o texto “Disponível”. O valor não vem de parâmetro: é fixo no construtor.",
    conceito: "Atributo · Estado inicial",
    nota: {
      rotulo: "Analogia",
      texto: "Todo exemplar novo vai primeiro para a estante, pronto para ser emprestado.",
    },
  },
  {
    line: 15,
    part: "p2",
    significado:
      "Cria o método `emprestar`, responsável por alterar a situação do exemplar.",
    python:
      "Registra o método na classe. Nada muda ainda: a alteração só acontece quando `emprestar()` for chamado.",
    conceito: "Método",
    nota: {
      rotulo: "Observação",
      texto: "Este método existe apenas na classe filha. A classe `Livro` não possui `emprestar`.",
    },
  },
  {
    line: 16,
    part: "p2",
    significado: "Altera o atributo `situacao` do objeto para “Emprestado”.",
    python:
      "O sinal `=` atribui um novo valor: “Disponível” é substituído por “Emprestado” somente neste objeto.",
    conceito: "Alteração do estado",
    nota: {
      rotulo: "Atenção",
      texto: "`=` atribui um valor. Já `==` apenas compara dois valores.",
    },
  },
  {
    line: 18,
    part: "p2",
    significado:
      "A classe filha cria o seu próprio `consultar`, com o mesmo nome do método da classe mãe.",
    python:
      "Quando `consultar()` é chamado em um exemplar, o Python usa esta versão, e não a da classe `Livro`.",
    conceito: "Sobrescrita de método",
    nota: {
      rotulo: "Analogia",
      texto: "Mesma pergunta, resposta mais completa: a filha redefine o comportamento herdado.",
    },
  },
  {
    line: 19,
    part: "p2",
    significado: "Apresenta o título do livro.",
    python: "Troca `{self.titulo}` pelo valor guardado no objeto e exibe a linha na tela.",
    conceito: "print · f-string",
    nota: {
      rotulo: "Observação",
      texto: "O atributo `titulo` foi criado pelo construtor da classe mãe, chamado com `super()`.",
    },
  },
  {
    line: 20,
    part: "p2",
    significado: "Apresenta o número que diferencia aquele exemplar dos demais.",
    python: "Troca `{self.numero_exemplar}` pelo número guardado no objeto e exibe a linha.",
    conceito: "print · f-string",
    nota: {
      rotulo: "Exemplo",
      texto: "Para o objeto `livro2`, a saída será `Número do exemplar: 2`.",
    },
  },
  {
    line: 21,
    part: "p2",
    significado: "Apresenta a situação atual do exemplar: “Disponível” ou “Emprestado”.",
    python: "Lê o valor de `self.situacao` no momento da chamada e exibe a linha.",
    conceito: "print · f-string · estado",
    nota: {
      rotulo: "Observação",
      texto:
        "Agora `consultar` mostra três informações. O método da classe mãe mostrava somente o título.",
    },
  },
  {
    line: 24,
    part: "p3",
    significado:
      "É um comentário: avisa que as próximas linhas criam dois exemplares do mesmo livro.",
    python: "Ignora tudo o que vem depois do `#`. Comentários não são executados.",
    conceito: "Comentário",
    nota: {
      rotulo: "Analogia",
      texto: "É uma anotação a lápis na margem: orienta quem lê, sem mudar o texto.",
    },
  },
  {
    line: 25,
    part: "p3",
    significado:
      "Cria o primeiro objeto da classe `LivroParaEmprestimo`: título “Dom Casmurro”, exemplar 1.",
    python:
      "Cria o objeto, executa o construtor (linhas 10 a 13) e guarda o resultado na variável `livro1`.",
    conceito: "Objeto · Instanciação",
    nota: {
      rotulo: "Analogia",
      texto: "A classe é o molde; `livro1` é um exemplar real criado a partir dele.",
    },
  },
  {
    line: 26,
    part: "p3",
    significado: "Cria outro objeto, com o mesmo título, mas com o número de exemplar 2.",
    python:
      "Executa o construtor de novo e guarda um segundo objeto, separado do primeiro, em `livro2`.",
    conceito: "Objetos independentes",
    nota: {
      rotulo: "Analogia",
      texto: "Duas cópias do mesmo livro na estante: título igual, objetos diferentes.",
    },
  },
  {
    line: 29,
    part: "p4",
    significado: "Comentário que marca o início das consultas, antes de qualquer empréstimo.",
    python: "Ignora a linha, como todo comentário iniciado por `#`.",
    conceito: "Comentário",
    nota: {
      rotulo: "Analogia",
      texto: "Funciona como um título de seção dentro do código.",
    },
  },
  {
    line: 30,
    part: "p4",
    significado: "Mostra um título para identificar a primeira etapa da saída do programa.",
    python:
      "Exibe na tela exatamente o texto entre aspas. Os sinais `===` são apenas um enfeite visual.",
    conceito: "print · String",
    nota: { rotulo: "Exemplo", texto: "Saída: `=== ANTES DO EMPRÉSTIMO ===`" },
  },
  {
    line: 32,
    part: "p4",
    significado: "Identifica, na saída, que os próximos dados são do primeiro exemplar.",
    python:
      "O `\\n` representa uma quebra de linha: o Python pula uma linha e depois escreve `Exemplar 1:`.",
    conceito: "print · Quebra de linha \\n",
    nota: { rotulo: "Analogia", texto: "É como apertar Enter antes de começar a escrever." },
  },
  {
    line: 33,
    part: "p4",
    significado: "Chama o método `consultar()` do primeiro objeto, exibindo os seus dados.",
    python:
      "Executa as linhas 19 a 21 com `self` valendo `livro1`: mostra título, número e situação.",
    conceito: "Chamada de método",
    nota: {
      rotulo: "Analogia",
      texto: "O ponto significa “deste objeto”: `livro1`, mostre os seus dados.",
    },
  },
  {
    line: 35,
    part: "p4",
    significado: "Identifica o segundo exemplar na saída do programa.",
    python: "Pula uma linha por causa do `\\n` e escreve `Exemplar 2:`.",
    conceito: "print · Quebra de linha \\n",
    nota: {
      rotulo: "Observação",
      texto: "A linha pulada separa, na tela, os dados dos dois exemplares.",
    },
  },
  {
    line: 36,
    part: "p4",
    significado: "Chama o método `consultar()` do segundo objeto.",
    python:
      "Executa as mesmas linhas 19 a 21, mas agora `self` é `livro2`: os dados exibidos são os do exemplar 2.",
    conceito: "Chamada de método",
    nota: {
      rotulo: "Observação",
      texto: "O mesmo método, aplicado a outro objeto, mostra outros dados.",
    },
  },
  {
    line: 39,
    part: "p5",
    significado: "Comentário que avisa: apenas o primeiro exemplar será emprestado.",
    python: "Ignora a linha. Ela não é executada.",
    conceito: "Comentário",
    nota: {
      rotulo: "Observação",
      texto: "A palavra “apenas” antecipa o ponto principal do programa.",
    },
  },
  {
    line: 40,
    part: "p5",
    significado: "Chama o método `emprestar()` somente do objeto `livro1`.",
    python:
      "Executa a linha 16 com `self` valendo `livro1`: a situação desse objeto passa a ser “Emprestado”.",
    conceito: "Alteração do estado",
    nota: {
      rotulo: "Atenção",
      texto: "O `livro2` não é alterado. Cada objeto tem o seu próprio estado e os seus próprios atributos.",
    },
  },
  {
    line: 43,
    part: "p6",
    significado: "Comentário que marca a etapa final: a consulta depois do empréstimo.",
    python: "Ignora a linha. Ela não é executada.",
    conceito: "Comentário",
    nota: { rotulo: "Observação", texto: "Marca a divisão entre o “antes” e o “depois”." },
  },
  {
    line: 44,
    part: "p6",
    significado: "Mostra o título da etapa final, indicando que o empréstimo já foi realizado.",
    python: "Pula uma linha por causa do `\\n` e exibe o texto entre aspas.",
    conceito: "print · Quebra de linha \\n",
    nota: { rotulo: "Exemplo", texto: "Saída: `=== DEPOIS DO EMPRÉSTIMO ===`" },
  },
  {
    line: 46,
    part: "p6",
    significado: "Identifica o primeiro exemplar na saída.",
    python: "Pula uma linha e escreve `Exemplar 1:`.",
    conceito: "print · Quebra de linha \\n",
    nota: { rotulo: "Observação", texto: "É a mesma instrução da linha 32, agora na etapa final." },
  },
  {
    line: 47,
    part: "p6",
    significado: "Consulta novamente o primeiro objeto e mostra que a sua situação mudou.",
    python:
      "Executa as linhas 19 a 21 com `self` valendo `livro1`. A situação lida agora é “Emprestado”.",
    conceito: "Chamada de método · Estado",
    nota: {
      rotulo: "Observação",
      texto: "A linha é igual à 33. O resultado é diferente porque o objeto mudou.",
    },
  },
  {
    line: 49,
    part: "p6",
    significado: "Identifica o segundo exemplar.",
    python: "Pula uma linha e escreve `Exemplar 2:`.",
    conceito: "print · Quebra de linha \\n",
    nota: { rotulo: "Observação", texto: "É a mesma instrução da linha 35." },
  },
  {
    line: 50,
    part: "p6",
    significado: "Consulta o segundo objeto e mostra que ele continua disponível.",
    python:
      "Executa as linhas 19 a 21 com `self` valendo `livro2`. A situação lida ainda é “Disponível”.",
    conceito: "Objetos independentes",
    nota: {
      rotulo: "Observação",
      texto: "O empréstimo do exemplar 1 não mexeu no exemplar 2.",
    },
  },
];

// Visual simulation of the Python logic (the browser never runs the Python code).
export type Situacao = "Disponível" | "Emprestado";
export type Estado = Record<1 | 2, Situacao>;

export const ESTADO_INICIAL: Estado = { 1: "Disponível", 2: "Disponível" };

export function emprestar(estado: Estado, numero: 1 | 2): Estado {
  return { ...estado, [numero]: "Emprestado" };
}

export function saidaConsulta(estado: Estado, titulo: string): string[] {
  const out = [titulo];
  for (const n of [1, 2] as const) {
    out.push(
      "",
      `Exemplar ${n}:`,
      "Título: Dom Casmurro",
      `Número do exemplar: ${n}`,
      `Situação: ${estado[n]}`,
    );
  }
  return out;
}
