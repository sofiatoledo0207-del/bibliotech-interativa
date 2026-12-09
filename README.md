# BiblioTech Interativa

CRIAÇÃO DE APRESENTAÇÃO INTERATIVA — BIBLIOTECH



Crie um site que funcione como uma apresentação de slides interativa, moderna e profissional para um trabalho do curso de Tecnologia da Informação do Senac.



O tema é a explicação detalhada de um código Python que utiliza Programação Orientada a Objetos (POO) para representar livros e exemplares disponíveis para empréstimo em uma biblioteca.



ATENÇÃO: o site deve ser uma apresentação completa, com explicação de TODAS as linhas do código, e não apenas uma apresentação resumida sobre o assunto.



1. IDENTIDADE DO PROJETO



Nome: BIBLIOTECH — Gerenciamento de Exemplares



Apresentadoras: Sofia e Thayla



Instituição: Senac



Na capa, apresentar:



- BIBLIOTECH

- Gerenciamento de Exemplares

- Apresentado por Sofia e Thayla

- Senac — Tecnologia da Informação



O projeto deve transmitir a ideia de um sistema tecnológico de gerenciamento de biblioteca, com aparência de software profissional.



2. IDENTIDADE VISUAL



A apresentação deve seguir a identidade visual do Senac.



Utilizar como cores principais:



- Azul Senac: #004A8D

- Laranja Senac: #F7941D

- Laranja claro: #FDC180

- Branco: #FFFFFF

- Cinza muito claro: #F4F7FA



Orientações visuais:



- Usar o azul como cor predominante.

- Utilizar o laranja para destaques, palavras importantes, botões e linhas de código selecionadas.

- Criar telas com aparência tecnológica, elegante e sofisticada.

- Usar elementos visuais relacionados à programação, livros, bibliotecas, bancos de dados e sistemas.

- Utilizar ícones discretos e animações suaves.

- Trabalhar com cards, painéis, linhas de conexão e elementos que lembrem interfaces de software.

- Evitar aparência infantil, excesso de elementos ou cores aleatórias.

- Manter boa legibilidade, principalmente porque a apresentação será projetada em uma sala de aula.



LOGO: utilizar o arquivo oficial do logotipo do Senac que será enviado como imagem. Não recriar, redesenhar, deformar ou modificar a marca.



3. FORMATO DA APRESENTAÇÃO



O site deve funcionar como uma apresentação de slides em tela cheia, e não como um site convencional com várias seções compridas.



Criar:



- Botão de avançar e voltar.

- Indicador de progresso da apresentação.

- Numeração dos slides.

- Menu para navegar entre as seções.

- Navegação pelas setas do teclado.

- Transições suaves entre os slides.

- Layout responsivo.

- Botões funcionais.



A apresentação deve ser organizada, dinâmica e fácil de controlar durante a exposição oral.



4. ESTRUTURA DOS SLIDES



SLIDE 01 — CAPA



Título: BIBLIOTECH



Subtítulo: Gerenciamento de Exemplares



Apresentado por: Sofia e Thayla



Identificação: Senac — Tecnologia da Informação.



Criar uma capa impactante, com identidade tecnológica, elementos gráficos relacionados a livros e programação e uma composição visual profissional.



SLIDE 02 — APRESENTAÇÃO DO PROJETO



Explicar brevemente o que o código representa.



O código simula uma parte de um sistema de biblioteca, permitindo representar livros, identificar exemplares individuais e alterar a situação de empréstimo de cada exemplar.



Deixar claro que o objetivo é demonstrar conceitos de Programação Orientada a Objetos em Python.



SLIDE 03 — OBJETIVO DO CÓDIGO



Apresentar os objetivos:



- Criar uma classe que represente um livro.

- Criar uma classe filha que represente exemplares para empréstimo.

- Utilizar herança.

- Criar objetos independentes.

- Consultar as informações de cada exemplar.

- Alterar a situação de empréstimo de apenas um exemplar.



Incluir uma representação visual mostrando que um mesmo título pode possuir vários exemplares, cada um com seu próprio número e situação.



SLIDE 04 — CONCEITOS QUE SERÃO UTILIZADOS



Apresentar os principais conceitos de POO presentes no código:



- Classe.

- Objeto.

- Atributo.

- Método.

- Construtor "__init__".

- Parâmetro "self".

- Herança.

- "super()".

- Sobrescrita de método.

- Alteração do estado de um objeto.



Cada conceito deve ter uma explicação simples e objetiva, adequada para alunos que estão aprendendo Python.



5. EXPLICAÇÃO COMPLETA DO CÓDIGO, LINHA POR LINHA



Esta é a parte MAIS IMPORTANTE da apresentação.



Criar slides específicos para explicar cada trecho do código. Não resumir blocos inteiros sem explicar suas linhas individualmente.



Em cada explicação, apresentar:



1. O trecho original do código.

2. A linha que está sendo explicada destacada em laranja.

3. O que aquela linha significa.

4. O que o Python faz ao executar aquela linha.

5. Qual conceito de programação está sendo utilizado.

6. Um exemplo ou analogia simples, quando ajudar na compreensão.



Manter a numeração das linhas e a ordem original do código.



O código deve aparecer exatamente como foi fornecido, sem alterações.



CÓDIGO ORIGINAL — NÃO MODIFICAR



class Livro:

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

livro2.consultar()



PARTE 1 — CLASSE LIVRO



Explicar as linhas:



"class Livro:"



Apresentar o conceito de classe. Explicar que ela funciona como um molde para criar objetos e que, nesse caso, representa um livro.



"def __init__(self, titulo):"



Explicar que "__init__" é o método construtor, executado quando um objeto é criado. O parâmetro "titulo" recebe o nome do livro e "self" representa a própria instância.



"self.titulo = titulo"



Explicar que essa linha cria e armazena o atributo "titulo" dentro do objeto. O valor recebido pelo parâmetro é guardado na instância.



"def consultar(self):"



Explicar que cria um método chamado "consultar", responsável por apresentar informações do livro.



"print(f"Título: {self.titulo}")"



Explicar o funcionamento do "print", da f-string e do acesso ao atributo por meio de "self".



Explicar também a linha em branco entre os métodos como organização visual do código.



PARTE 2 — CLASSE LIVRO PARA EMPRÉSTIMO



"class LivroParaEmprestimo(Livro):"



Explicar que essa é uma classe filha de "Livro". O uso de "(Livro)" indica herança, ou seja, a classe filha aproveita características da classe mãe.



"def __init__(self, titulo, numero_exemplar):"



Explicar que esse construtor recebe o título e também o número que identifica cada exemplar individual.



"super().__init__(titulo)"



Explicar detalhadamente o "super()": ele permite acessar métodos da classe mãe. Nessa situação, chama o construtor de "Livro" para inicializar o atributo "titulo".



"self.numero_exemplar = numero_exemplar"



Explicar a criação do atributo que identifica cada exemplar individualmente.



"self.situacao = "Disponível""



Explicar que define a situação inicial de cada exemplar como disponível para empréstimo.



"def emprestar(self):"



Explicar que cria um método responsável por realizar a alteração da situação do exemplar.



"self.situacao = "Emprestado""



Explicar que altera o atributo "situacao" do objeto para "Emprestado". Destacar que o sinal "=" atribui um novo valor.



"def consultar(self):"



Explicar que a classe filha possui seu próprio método "consultar", com o mesmo nome do método existente na classe mãe.



Apresentar o conceito de sobrescrita de método (method overriding): a classe filha redefine o comportamento de um método herdado.



Explicar as três linhas de impressão:



"print(f"Título: {self.titulo}")"



Apresenta o título do livro.



"print(f"Número do exemplar: {self.numero_exemplar}")"



Apresenta o número que diferencia aquele exemplar dos demais.



"print(f"Situação: {self.situacao}")"



Apresenta a situação atual do exemplar, que pode ser "Disponível" ou "Emprestado".



Explicar que o método agora apresenta três informações, enquanto o método da classe mãe apresentava somente o título.



PARTE 3 — CRIAÇÃO DOS OBJETOS



Explicar o comentário:



"# Criando dois exemplares do mesmo livro"



Explicar que linhas iniciadas por "#" são comentários. Servem para orientar quem está lendo o código e não são executadas pelo Python.



Explicar:



"livro1 = LivroParaEmprestimo("Dom Casmurro", 1)"



Essa linha cria o primeiro objeto da classe "LivroParaEmprestimo", com título "Dom Casmurro" e número de exemplar 1.



"livro2 = LivroParaEmprestimo("Dom Casmurro", 2)"



Essa linha cria outro objeto, com o mesmo título, mas número de exemplar 2.



Destacar a diferença entre classe e objeto.



Mostrar visualmente dois cards:



- Dom Casmurro — Exemplar 01.

- Dom Casmurro — Exemplar 02.



Os dois possuem o mesmo título, mas são objetos diferentes, com atributos próprios.



PARTE 4 — DADOS ANTES DO EMPRÉSTIMO



Explicar o comentário:



"# Dados antes do empréstimo"



Explicar:



"print("=== ANTES DO EMPRÉSTIMO ===")"



Mostra um título para identificar a primeira etapa da saída do programa.



"print("\nExemplar 1:")"



Explicar que "\n" representa uma quebra de linha e que o texto identifica o primeiro exemplar.



"livro1.consultar()"



Explicar que chama o método "consultar()" do primeiro objeto, exibindo seus dados.



"print("\nExemplar 2:")"



Explicar que identifica o segundo exemplar na saída do programa.



"livro2.consultar()"



Explicar que chama o método "consultar()" do segundo objeto.



Mostrar uma prévia visual do resultado:



Exemplar 1:



- Título: Dom Casmurro

- Número do exemplar: 1

- Situação: Disponível



Exemplar 2:



- Título: Dom Casmurro

- Número do exemplar: 2

- Situação: Disponível



Explicar que os dois começam com a situação "Disponível", porque esse é o valor definido no construtor.



PARTE 5 — REALIZANDO O EMPRÉSTIMO



Explicar o comentário:



"# Emprestando apenas o primeiro exemplar"



Explicar a linha:



"livro1.emprestar()"



Essa linha chama o método "emprestar()" somente do objeto "livro1".



O método altera o atributo "situacao" desse objeto para "Emprestado".



Destacar o ponto mais importante: o objeto "livro2" não é alterado. Cada objeto possui seu próprio estado e seus próprios atributos.



Criar uma animação ou representação visual mostrando o primeiro exemplar mudando de "Disponível" para "Emprestado", enquanto o segundo continua "Disponível".



PARTE 6 — DADOS DEPOIS DO EMPRÉSTIMO



Explicar o comentário:



"# Dados depois do empréstimo"



Explicar:



"print("\n=== DEPOIS DO EMPRÉSTIMO ===")"



Mostra o título da etapa final, indicando que o empréstimo já foi realizado.



"print("\nExemplar 1:")"



Identifica o primeiro exemplar na saída.



"livro1.consultar()"



Consulta novamente o primeiro objeto e mostra que sua situação mudou.



"print("\nExemplar 2:")"



Identifica o segundo exemplar.



"livro2.consultar()"



Consulta o segundo objeto e mostra que ele continua disponível.



Apresentar o resultado final:



Exemplar 1:



- Título: Dom Casmurro

- Número do exemplar: 1

- Situação: Emprestado



Exemplar 2:



- Título: Dom Casmurro

- Número do exemplar: 2

- Situação: Disponível



Destacar visualmente a diferença entre os dois objetos.



SLIDE DE COMPARAÇÃO — ANTES E DEPOIS



Criar uma comparação visual:



ANTES DO EMPRÉSTIMO



Exemplar 01: Disponível.



Exemplar 02: Disponível.



DEPOIS DO EMPRÉSTIMO



Exemplar 01: Emprestado.



Exemplar 02: Disponível.



Explicar que o código demonstra como objetos diferentes podem pertencer à mesma classe e possuir estados independentes.



6. DEMONSTRAÇÃO INTERATIVA



Criar um slide chamado "TESTE O SISTEMA".



Mostrar dois cards interativos:



- Dom Casmurro — Exemplar 01 — Disponível.

- Dom Casmurro — Exemplar 02 — Disponível.



Adicionar um botão "EMPRESTAR EXEMPLAR 01".



Ao clicar, o primeiro card deve mudar para "Emprestado", enquanto o segundo permanece "Disponível".



Adicionar um botão "REINICIAR DEMONSTRAÇÃO" para voltar ao estado inicial.



A demonstração pode ser feita com JavaScript no próprio site, reproduzindo visualmente a lógica do código Python.



Importante: identificar essa parte como uma simulação visual da lógica do Python, sem afirmar que o navegador está executando diretamente o código Python original.



7. DIVISÃO DA APRESENTAÇÃO ENTRE SOFIA E THAYLA



Organizar a apresentação para duas pessoas, dividindo a explicação por blocos de conteúdo.



Sofia — primeira parte:



- Apresentação do projeto.

- Objetivo do código.

- Conceitos iniciais de POO.

- Explicação da classe "Livro".

- Explicação da criação dos dois objetos.

- Dados antes do empréstimo.



Thayla — segunda parte:



- Explicação da classe "LivroParaEmprestimo".

- Herança e utilização de "super()".

- Atributos e métodos.

- Sobrescrita do método "consultar()".

- Realização do empréstimo.

- Dados depois do empréstimo.



As duas podem participar da demonstração e do quiz, alternando a leitura das perguntas e a revelação das respostas.



Identificar discretamente nos slides quem apresenta cada parte, sem deixar a tela poluída.



8. QUIZ PRESENCIAL — DESAFIO BIBLIOTECH



Criar uma seção especial chamada:



DESAFIO BIBLIOTECH — VOCÊ SABE PYTHON?



O quiz será realizado AO VIVO com os alunos da sala, durante a apresentação.



Não criar um questionário para cada aluno responder pelo celular ou computador. A ideia é que Sofia e Thayla conduzam a dinâmica presencialmente, projetando as perguntas para todos.



Criar cinco perguntas de múltipla escolha, cada uma com quatro alternativas (A, B, C e D).



Perguntas:



PERGUNTA 01 — ENCONTRE O ERRO



Observe o código:



def emprestar(self):

    self.situacao == "Emprestado"



Qual é o problema?



A) O método deveria se chamar consultar.



B) Foi usado "==" em vez de "=".



C) A variável deveria se chamar livro.



D) Está faltando um print.



Resposta correta: B.



Explicação: "==" é utilizado para comparar valores, enquanto "=" é utilizado para atribuir um valor a uma variável ou atributo.



PERGUNTA 02 — HERANÇA



O que significa "class LivroParaEmprestimo(Livro)"?



A) Que a classe foi apagada.



B) Que LivroParaEmprestimo herda de Livro.



C) Que Livro é um objeto.



D) Que as duas classes são iguais.



Resposta correta: B.



Explicação: a classe LivroParaEmprestimo é uma classe filha que herda características da classe Livro.



PERGUNTA 03 — SUPER()



Para que serve "super().__init__(titulo)"?



A) Criar um novo arquivo.



B) Chamar o construtor da classe mãe.



C) Emprestar o livro automaticamente.



D) Excluir o título.



Resposta correta: B.



Explicação: o "super()" permite acessar métodos da classe mãe. Nesse caso, chama o construtor de Livro para inicializar o título.



PERGUNTA 04 — OBJETOS



Depois de executar "livro1.emprestar()", o que acontece?



A) Os dois exemplares ficam emprestados.



B) Os dois exemplares ficam disponíveis.



C) Apenas o exemplar 1 fica emprestado.



D) O exemplar 2 é excluído.



Resposta correta: C.



Explicação: o método é chamado apenas no objeto livro1, então somente a situação do primeiro exemplar é alterada.



PERGUNTA 05 — SOBRESCRITA



Quando a classe filha cria seu próprio método "consultar()", com o mesmo nome do método da classe mãe, isso é chamado de:



A) Herança múltipla.



B) Encapsulamento.



C) Sobrescrita de método.



D) Instanciação.



Resposta correta: C.



Explicação: a sobrescrita acontece quando uma classe filha redefine um método que já existe na classe mãe.



FUNCIONAMENTO DO QUIZ AO VIVO



Cada pergunta deve ocupar uma tela própria.



- Exibir uma pergunta por vez.

- Apresentar quatro alternativas grandes e legíveis.

- Permitir que Sofia e Thayla leiam a pergunta e convidem a turma a responder oralmente ou levantando a mão.

- Não revelar a resposta automaticamente.

- Criar um botão "REVELAR RESPOSTA".

- Ao clicar, destacar a alternativa correta e mostrar uma explicação curta.

- Criar um botão "PRÓXIMA PERGUNTA".

- Após a quinta pergunta, mostrar uma tela de encerramento com uma mensagem divertida, como "DESAFIO CONCLUÍDO!".



Não exigir cadastro, login, respostas digitais ou participação pelo celular.



O quiz deve ser controlado pelas apresentadoras no computador conectado ao projetor.



9. SLIDE FINAL — CONCLUSÃO



Apresentar uma conclusão explicando que, por meio desse código, foi possível compreender na prática conceitos importantes da Programação Orientada a Objetos em Python.



Destacar:



- Como criar classes e objetos.

- Como utilizar herança.

- Como trabalhar com atributos e métodos.

- Como modificar o estado de um objeto.

- Como criar objetos independentes.



Finalizar com a frase:



"Mais do que organizar livros, aprendemos a organizar ideias por meio da programação."



Encerrar com os nomes Sofia e Thayla e a identificação do Senac.



10. REQUISITOS IMPORTANTES DE DESENVOLVIMENTO



- Não resumir nem remover a explicação de nenhuma linha do código.

- Não modificar o código Python original.

- Não inventar funcionalidades que o código não possui.

- Explicar os comentários, as quebras de linha e os comandos de impressão.

- Garantir que todos os slides tenham conteúdo suficiente para apoiar a explicação oral.

- Não colocar parágrafos enormes em uma única tela: distribuir as explicações em slides organizados.

- Destacar visualmente a linha de código que está sendo explicada.

- Manter o código legível, com fonte monoespaçada.

- Usar laranja para destacar a linha atual.

- Garantir que o texto seja legível em um projetor.

- Fazer todos os botões funcionarem.

- Testar a navegação entre os slides.

- Testar a demonstração interativa.

- Testar o funcionamento do quiz e dos botões de revelar resposta e avançar.

- Garantir que o site funcione em computador e celular.



PRIORIDADE MÁXIMA: a apresentação precisa ensinar o funcionamento do código de verdade. A estética deve ser bonita e tecnológica, mas não pode prejudicar a clareza nem substituir as explicações linha por linha.



O resultado final deve parecer uma apresentação de TI profissional, criativa, bem planejada e visualmente marcante, adequada para ser apresentada por Sofia e Thayla em uma sala de aula do Senac.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4b4340c7-09e4-49e8-abc7-5f80b0116aa6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
