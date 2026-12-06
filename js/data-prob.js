(function () {
  var r = String.raw;
  window.STAT_DATA = window.STAT_DATA || {};

  window.STAT_DATA.prob = {
    key: 'prob',
    code: 'CE308',
    title: 'Probabilidade 2',
    subtitle: 'Vetores Aleatórios, Estatísticas de Ordem, Condicional, Função Característica e Teoremas Limite',
    modules: [
      // =========================================================================
      // P1 — VETORES ALEATÓRIOS
      // =========================================================================
      {
        id: 'p1',
        title: 'Vetores Aleatórios: FDC, Marginais e Suportes',
        listRef: 'Vetores Contínuos e Discretos',
        description: 'Avance da FDC conjunta às marginais, domine regiões de integração não-retangulares e teste independência sem cair em pegadinhas de suporte.',
        steps: [
          {
            id: 'p1_d1',
            shortTitle: 'FDC e Marginais',
            title: 'Degrau 1 · FDC Conjunta, Marginais e Densidade Mista',
            concept: {
              body: r`<p>A <strong>Função de Distribuição Conjunta (FDC)</strong> é $F(x,y) = P(X \le x, Y \le y)$. Para ser válida, deve tender a $0$ nos extremos negativos, a $1$ quando $x,y \to +\infty$, ser contínua à direita e satisfazer a condição do retângulo $\Delta F \ge 0$.</p>
              <p>Para extrair as <strong>FDCs marginais</strong>, levamos a outra variável para $+\infty$: $F_X(x) = \lim_{y\to+\infty} F(x,y)$ e $F_Y(y) = \lim_{x\to+\infty} F(x,y)$. Quando $F$ é suave no suporte, a <strong>densidade conjunta</strong> sai pela derivada mista: $f(x,y) = \frac{\partial^2 F(x,y)}{\partial x \partial y}$.</p>`,
              intuition: r`Pense em $F(x,y)$ como o volume acumulado até o canto $(x,y)$. Mandar $y \to +\infty$ significa somar toda a altura vertical, sobrando apenas a distribuição acumulada de $X$.`,
              shortcut: r`<strong>Teste relâmpago para $F(x,y)$ e $f(x,y)$:</strong> cheque 2 coisas: (1) $f(x,y) \ge 0$; (2) $\iint f = 1$. Para achar $f$ de $F$, derive $\frac{\partial^2 F}{\partial x\partial y}$ só nos ramos onde $F$ depende de $x$ e $y$ juntos!`
            },
            example: {
              title: 'Exemplo Guiado · De F(x,y) para f(x,y) e F_X(x)',
              body: r`<p>Considere $F(x,y) = (1-e^{-2x})(1-e^{-3y})$ para $x \ge 0, y \ge 0$ (e $0$ fora).</p>
              <p><strong>1) Marginal $F_X(x)$:</strong> fazendo $y \to +\infty$, $e^{-3y} \to 0$, logo $F_X(x) = 1 - e^{-2x}$ para $x \ge 0$.</p>
              <p><strong>2) Densidade $f(x,y)$:</strong> $\frac{\partial}{\partial x}F = 2e^{-2x}(1-e^{-3y})$; derivando em $y$, obtemos $f(x,y) = 6e^{-2x}e^{-3y}$ ($x,y > 0$).</p>`
            },
            fixations: [
              {
                id: 'p1_d1_f1',
                level: 1,
                source: 'Aquecimento · Derivada Mista',
                prompt: r`Se $F(x,y) = x^2 y^3$ para $0 \le x \le 1$ e $0 \le y \le 1$, qual é a densidade conjunta $f(x,y)$ nesse quadrado?`,
                hints: [
                  r`Derive primeiro em $x$ tratando $y$ como constante, e depois derive o resultado em $y$.`
                ],
                options: [
                  r`$f(x,y) = 2x y^3$`,
                  r`$f(x,y) = 6x y^2$`,
                  r`$f(x,y) = 3x^2 y^2$`,
                  r`$f(x,y) = 6x^2 y^3$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A densidade conjunta contínua é obtida pela derivada parcial mista de segunda ordem de $F(x,y)$.`,
                  steps: [
                    r`Derivamos primeiro em relação a $x$: $\frac{\partial}{\partial x}(x^2 y^3) = 2x y^3$.`,
                    r`Em seguida derivamos em relação a $y$: $\frac{\partial}{\partial y}(2x y^3) = 6x y^2$.`,
                    r`Conferindo a integral no quadrado $[0,1]^2$: $\int_0^1 2x\,dx \int_0^1 3y^2\,dy = 1 \cdot 1 = 1$.`
                  ],
                  pitfalls: r`$2xy^3$ e $3x^2y^2$ são apenas as derivadas parciais de 1ª ordem; esquecer uma das derivadas deixa a função sem integrar $1$.`,
                  shortcut: r`Em FDA retangular $F(x,y) = x^a y^b$, derive parcialmente em $x$ e $y$ na hora: $ab\, x^{a-1} y^{b-1}$!`
                }
              },
              {
                id: 'p1_d1_f2',
                level: 2,
                source: 'Aplicação · FDC por Partes',
                prompt: r`Considere $F(x,y) = \frac{x}{3}(1 - e^{-y})$ para $0 \le x < 3, y \ge 0$ (e $1 - e^{-y}$ para $x \ge 3, y \ge 0$). Qual é a densidade $f(x,y)$ na faixa $0 \le x < 3, y \ge 0$ e o que concluímos sobre independência?`,
                hints: [
                  r`Derive $\frac{x}{3}(1-e^{-y})$ em $x$ e em $y$.`,
                  r`Verifique se o suporte ativo $[0,3)\times[0,\infty)$ é um retângulo cartesiano.`
                ],
                options: [
                  r`$f(x,y) = \frac{x}{3}e^{-y}$; $X$ e $Y$ são dependentes.`,
                  r`$f(x,y) = \frac{1}{3}(1 - e^{-y})$; $X$ e $Y$ são independentes.`,
                  r`$f(x,y) = \frac{1}{3}e^{-y}$; $X$ e $Y$ são independentes ($X \sim U(0,3)$ e $Y \sim \text{Exp}(1)$).`,
                  r`$f(x,y) = e^{-y}$; $X$ e $Y$ são dependentes.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Derivamos a FDC no ramo ativo para achar $f(x,y)$ e checamos fatoração em suporte retangular.`,
                  steps: [
                    r`Derivando em $x$: $\frac{\partial}{\partial x}\left[\frac{x}{3}(1-e^{-y})\right] = \frac{1}{3}(1-e^{-y})$.`,
                    r`Derivando em $y$: $\frac{\partial}{\partial y}\left[\frac{1}{3}(1-e^{-y})\right] = \frac{1}{3}e^{-y}$ para $0 \le x < 3, y \ge 0$.`,
                    r`Como o suporte é o retângulo $[0,3) \times [0,\infty)$ e $f(x,y) = \frac{1}{3}\cdot e^{-y}$, temos $X \sim U(0,3)$ e $Y \sim \text{Exp}(1)$ independentes.`
                  ],
                  pitfalls: r`Não confunda $\frac{\partial F}{\partial y} = \frac{x}{3}e^{-y}$ com a densidade conjunta — falta ainda derivar em $x$!`,
                  shortcut: r`Viu $F(x,y) = g(x)h(y)$ em suporte retangular? Derive cada fator separado ($g'(x)h'(y)$) e já conclua independência!`
                }
              }
            ]
          },
          {
            id: 'p1_d2',
            shortTitle: 'Suportes 2D',
            title: 'Degrau 2 · Normalização e Suportes Não-Retangulares',
            concept: {
              body: r`<p>Quando o suporte $R$ é um triângulo ou região curva, encontramos a constante $k$ impondo $\iint_R f(x,y)\,dx\,dy = 1$.</p>
              <p>Para achar a marginal $f_X(x)$, <strong>fixamos $x$</strong> e integramos em $y$ dentro dos limites que dependem de $x$ (fatia vertical). Para $f_Y(y)$, <strong>fixamos $y$</strong> e integramos em $x$ (fatia horizontal).</p>`,
              warning: r`Sempre verifique se a integral converge! Densidades polinomiais em regiões ilimitadas (como $kx^2+y^2$ para $x,y \ge 30$) divergem para $+\infty$ qualquer que seja $k \ge 0$.`,
              shortcut: r`<strong>Regra das fatias em 2D:</strong> para achar $f_X(x)$ (integra em $dy$), trace uma linha vertical em $x$ fixo para ler piso e teto de $y$; para $f_Y(y)$ (integra em $dx$), trace uma linha horizontal!`
            },
            visualizer: { type: 'region2d', preset: 'q2' },
            example: {
              title: 'Exemplo Guiado · Fatia Vertical vs Horizontal',
              body: r`<p>Seja $f(x,y) = 2$ no triângulo $0 \le x \le y \le 1$.</p>
              <p><strong>Para $f_X(x)$ (fatia vertical):</strong> fixando $x \in [0,1]$, $y$ vai da diagonal $y=x$ até o teto $y=1$, logo $f_X(x) = \int_x^1 2\,dy = 2(1-x)$.</p>
              <p><strong>Para $f_Y(y)$ (fatia horizontal):</strong> fixando $y \in [0,1]$, $x$ vai de $0$ até $y$, logo $f_Y(y) = \int_0^y 2\,dx = 2y$.</p>`
            },
            fixations: [
              {
                id: 'p1_d2_f1',
                level: 1,
                source: 'Aquecimento · Normalização Simples',
                prompt: r`Se $f(x,y) = k$ (constante) no triângulo $x \ge 0,\; y \ge 0,\; x + y \le 2$, qual deve ser o valor de $k$?`,
                hints: [
                  r`Como $f$ é constante no triângulo, $\iint_R k\,dx\,dy = k \cdot \text{Área}(R) = 1$.`
                ],
                options: [
                  r`$k = 1/2$`,
                  r`$k = 1/4$`,
                  r`$k = 2$`,
                  r`$k = 1$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Em densidades uniformes numa região 2D, a constante normalizadora é simplesmente $1/\text{Área}(R)$.`,
                  steps: [
                    r`O triângulo limitado pelos eixos e pela reta $x+y=2$ tem base $2$ e altura $2$.`,
                    r`Sua área é $\text{Área} = \frac{2 \times 2}{2} = 2$.`,
                    r`Logo $k \cdot 2 = 1 \implies k = 1/2$.`
                  ],
                  pitfalls: r`Um erro comum é usar a área do quadrado $2\times 2 = 4$ (que daria $k=1/4$) esquecendo de dividir por $2$ no triângulo.`,
                  shortcut: r`Densidade constante $k$ em região simples = $1/\text{Área}(R)$! Triângulo de base $2$ e altura $2$ tem área $2 \implies k = 1/2$.`
                }
              },
              {
                id: 'p1_d2_f2',
                level: 2,
                source: 'Aplicação · Triângulo com Produto',
                prompt: r`Em um modelo de mistura de pesos, $f(x,y) = kxy$ no triângulo $x \ge 0,\; y \ge 0,\; x+y \le 1$. Qual é o valor de $k$?`,
                hints: [
                  r`Monte $\int_0^1 \int_0^{1-x} kxy\,dy\,dx = 1$.`,
                  r`Integre primeiro em $y$ de $0$ até $1-x$, obtendo $\frac{k}{2}x(1-x)^2$.`
                ],
                options: [
                  r`$k = 12$`,
                  r`$k = 6$`,
                  r`$k = 8$`,
                  r`$k = 24$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como $f(x,y)$ não é constante, precisamos calcular a integral dupla iterada sobre o triângulo $0 \le y \le 1-x$.`,
                  steps: [
                    r`Integral interna em $y$: $\int_0^{1-x} kxy\,dy = kx\left[\frac{y^2}{2}\right]_0^{1-x} = \frac{k}{2}x(1 - 2x + x^2)$.`,
                    r`Integral externa em $x$: $\frac{k}{2}\int_0^1 (x - 2x^2 + x^3)\,dx = \frac{k}{2}\left(\frac{1}{2} - \frac{2}{3} + \frac{1}{4}\right)$.`,
                    r`Somando as frações: $\frac{6 - 8 + 3}{12} = \frac{1}{12}$, logo $\frac{k}{24} = 1 \implies k = 24$.`
                  ],
                  pitfalls: r`Integrar até $1$ nos dois limites (como se fosse o quadrado $[0,1]^2$) daria $k/4 = 1 \implies k=4$, errando a região triangular.`,
                  shortcut: r`Em $f(x,y) = kxy$ no triângulo $x+y \le 1$, use o truque Beta/polinomial: $\int_0^1 x\frac{(1-x)^2}{2}dx = \frac{1}{24} \implies k = 24$.`
                }
              }
            ]
          },
          {
            id: 'p1_d3',
            shortTitle: 'Discretos e Independência',
            title: 'Degrau 3 · Vetores Discretos, Independência e Geometria',
            concept: {
              body: r`<p>No caso discreto, normalizamos somando $p(x,y)$ em todos os pares do suporte: $\sum_{x,y} p(x,y) = 1$, e obtemos marginais somando linhas ou colunas.</p>
              <p>Para eventos com duas variáveis contínuas uniformes no quadrado, a <strong>probabilidade geométrica</strong> (razão de áreas) economiza páginas de integrais duplas!</p>`,
              intuition: r`Dois testes rápidos de independência: (1) se $f(x,y) = g(x)h(y)$ em suporte retangular $A \times B$, são independentes; (2) se o suporte tem "buracos" ou bordas inclinadas (quadrantes opostos, $x < y$), nunca são independentes.`,
              shortcut: r`<strong>Independência em 3 segundos:</strong> suporte não-retangular (triângulo $0 < x < y$ ou $x+y \le 1$) $\implies$ <strong>NÃO são independentes</strong> na hora! Se for retângulo, veja se $f(x,y)$ fatora em $g(x)h(y)$.`
            },
            example: {
              title: 'Exemplo Guiado · P(X = Y) para Geométricas iid',
              body: r`<p>Se $X, Y \stackrel{\text{iid}}{\sim} \text{Geo}(p)$ em $\{0,1,2,\dots\}$, então $P(X=k)=p(1-p)^k$.</p>
              <p>Pela independência, $P(X=Y) = \sum_{k=0}^\infty p^2(1-p)^{2k} = \frac{p^2}{1 - (1-p)^2} = \frac{p^2}{2p - p^2} = \frac{p}{2-p}$.</p>`
            },
            fixations: [
              {
                id: 'p1_d3_f1',
                level: 1,
                source: 'Aquecimento · Suporte vs Independência',
                prompt: r`Considere dois casos: (I) $f(x,y) = 1/4$ em $[-2,0)\times[0,1]$ e em $[0,1]\times[-2,0)$ (e $0$ fora); (II) $f(x,y) = \frac{1}{2\pi^2} e^{-\frac{1}{\pi}\left(\frac{x^2}{4}+y\right)}$ para $x \in \mathbb{R}, y \ge 0$. Sobre independência:`,
                hints: [
                  r`Cheque se o suporte de (I) forma um único retângulo $A \times B$.`
                ],
                options: [
                  r`Em (I) NÃO são independentes (suporte em dois quadrantes desconexos); em (II) são independentes.`,
                  r`Em (I) são independentes (densidade constante); em (II) são dependentes.`,
                  r`Ambas são independentes porque $f(x,y)$ fatora nos dois casos.`,
                  r`Nenhuma das duas é independente.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Independência exige DUAS coisas simultâneas: fatoração da fórmula e suporte retangular $A \times B$.`,
                  steps: [
                    r`Em (I), o suporte é a união de dois retângulos em quadrantes opostos: $f(0{,}5;\; 0{,}5) = 0$, mas $f_X(0{,}5) > 0$ e $f_Y(0{,}5) > 0$, logo $f \neq f_X f_Y$.`,
                    r`Em (II), o suporte é o retângulo $\mathbb{R} \times [0,\infty)$ e $e^{-\frac{1}{\pi}(\frac{x^2}{4}+y)} = e^{-\frac{x^2}{4\pi}} \cdot e^{-\frac{y}{\pi}}$ fatora perfeitamente.`
                  ],
                  pitfalls: r`Olhar só para "$f(x,y) = \text{constante}$" em (I) engana: se a região não for um retângulo único, não há independência.`,
                  shortcut: r`Olhou para suportes em blocos desconexos nos quadrantes opostos? Já descarte independência sem fazer uma integral!`
                }
              },
              {
                id: 'p1_d3_f2',
                level: 2,
                source: 'Aplicação · Vetor Discreto',
                prompt: r`Sejam $X, Y \in \{-2,-1,0,1,2\}$ com $p(x,y) = c|x+y|$. Sabendo que $\sum_{x,y} |x+y| = 40$, quanto valem $c$ e $P(X < 0, Y \ge 0)$?`,
                hints: [
                  r`Como a soma total vale $40$, temos $40c = 1$.`,
                  r`Liste os 6 pares com $x \in \{-2,-1\}$ e $y \in \{0,1,2\}$ e some $|x+y|$.`
                ],
                options: [
                  r`$c = 1/40$ e $P(X < 0, Y \ge 0) = 9/40$.`,
                  r`$c = 1/20$ e $P(X < 0, Y \ge 0) = 5/20$.`,
                  r`$c = 1/40$ e $P(X < 0, Y \ge 0) = 5/40 = 1/8$.`,
                  r`$c = 1/32$ e $P(X < 0, Y \ge 0) = 5/32$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Normalizamos pela soma total da tabela e depois somamos apenas os pares que satisfazem $X < 0$ e $Y \ge 0$.`,
                  steps: [
                    r`Da condição $\sum_{x,y} c|x+y| = 40c = 1$, obtemos $c = 1/40$.`,
                    r`Para $x=-2$ e $y \in \{0,1,2\}$: $|{-2}+0| + |{-2}+1| + |{-2}+2| = 2 + 1 + 0 = 3$.`,
                    r`Para $x=-1$ e $y \in \{0,1,2\}$: $|{-1}+0| + |{-1}+1| + |{-1}+2| = 1 + 0 + 1 = 2$.`,
                    r`Somando os dois blocos: $P(X < 0, Y \ge 0) = \frac{3 + 2}{40} = \frac{5}{40} = \frac{1}{8}$.`
                  ],
                  pitfalls: r`Um erro frequente é incluir $x=0$ em $X < 0$ (que é estrito) ou esquecer $y=0$ em $Y \ge 0$.`,
                  shortcut: r`Em tabela discreta com soma dada ($\sum |x+y| = 40$), $c = 1/40$ imediato; depois conte só as células onde $x < 0$ e $y \ge 0$.`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p1_cx1',
            title: 'FDC Não-Retangular, Marginais e Densidade',
            represents: 'Arquétipo: FDC por partes → marginais e densidade',
            statement: r`Considere a FDC conjunta:
            $$F(x,y) = \begin{cases} 0, & x < 0 \text{ ou } y < 0 \text{ ou } x \ge y \\ \dfrac{2x^2y^2 - x^4}{16}, & 0 \le x < y,\; 0 \le y < 2 \\ \dfrac{8x^2 - x^4}{16}, & 0 \le x < 2,\; y \ge 2 \\ 1, & x \ge 2,\; y \ge 2 \end{cases}$$`,
            checkpoints: [
              {
                id: 'p1_cx1_s1',
                title: 'Etapa 1: Obter as FDCs marginais F_X(x) e F_Y(y)',
                prompt: r`Aplicando a definição $F_X(x) = \lim_{y\to+\infty} F(x,y)$ e $F_Y(y) = \lim_{x\to+\infty} F(x,y)$, quais expressões obtemos para $x, y \in [0, 2)$?`,
                hints: [
                  r`Quando $y \to +\infty$ com $x \in [0,2)$ fixo, você entra no terceiro ramo ($y \ge 2$).`,
                  r`Para $F_Y(y)$ com $y \in [0,2)$ fixo, toda a massa de probabilidade com $Y \le y$ está em $0 \le x < y$.`,
                  r`Na fronteira $x = y$, avalie $\frac{2x^2y^2 - x^4}{16}$ em $x = y$.`
                ],
                options: [
                  r`$F_X(x) = \frac{x^4}{16}$ e $F_Y(y) = \frac{8y^2 - y^4}{16}$`,
                  r`$F_X(x) = \frac{8x^2 - x^4}{16}$ e $F_Y(y) = \frac{y^4}{16}$`,
                  r`$F_X(x) = \frac{8x^2 - x^4}{16}$ e $F_Y(y) = 0$`,
                  r`$F_X(x) = \frac{2x^2 - x^4}{16}$ e $F_Y(y) = \frac{y^2}{4}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Marginais a partir da FDC exigem enviar a outra variável para $+\infty$ respeitando os ramos do suporte.`,
                  steps: [
                    r`Fixando $x \in [0,2)$ e fazendo $y \to +\infty$, entramos no ramo $y \ge 2$, logo $F_X(x) = \frac{8x^2 - x^4}{16}$.`,
                    r`Fixando $y \in [0,2)$, o suporte ativo só existe até $x = y$; após $x = y$, a probabilidade acumulada estaciona no valor da borda: $F_Y(y) = \frac{2y^2 \cdot y^2 - y^4}{16} = \frac{y^4}{16}$.`
                  ],
                  pitfalls: r`Olhar para o ramo $x \ge y$ e dizer que $F_Y(y) = 0$ é um erro clássico: na região $0 \le y < 2$ o ramo $0$ só se refere a pontos fora do suporte onde $F$ já deveria valer $F(y,y)$ — o valor estaciona em $y^4/16$.`,
                  shortcut: r`Marginal pela FDC: mande a outra variável para $+\infty$ substituindo pelo limite superior do suporte ($y \to 2$).`
                }
              },
              {
                id: 'p1_cx1_s2',
                title: 'Etapa 2: Densidade conjunta f(x,y)',
                prompt: r`Derivando $F(x,y)$ na região ativa $0 \le x < y < 2$, qual é a densidade conjunta $f(x,y)$?`,
                hints: [
                  r`Calcule $f(x,y) = \frac{\partial^2}{\partial x \partial y}\left(\frac{2x^2y^2 - x^4}{16}\right)$.`,
                  r`Note que $-x^4/16$ não depende de $y$, então some na primeira derivada em $y$.`,
                  r`$\frac{\partial}{\partial y}\left(\frac{2x^2y^2}{16}\right) = \frac{x^2 y}{4}$. Agora derive em $x$.`
                ],
                options: [
                  r`$f(x,y) = \frac{x^2 y}{4}$ para $0 \le x < y < 2$.`,
                  r`$f(x,y) = \frac{xy - x^3}{4}$ para $0 \le x < y < 2$.`,
                  r`$f(x,y) = \frac{xy}{2}$ para $0 \le x < y < 2$.`,
                  r`$f(x,y) = \frac{x+y}{8}$ para $0 \le x < y < 2$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Aplicamos a derivada parcial mista $\frac{\partial^2 F}{\partial x \partial y}$ no interior da região ativa.`,
                  steps: [
                    r`Em $y$: $\frac{\partial}{\partial y}\left(\frac{2x^2y^2 - x^4}{16}\right) = \frac{4x^2 y}{16} = \frac{x^2 y}{4}$.`,
                    r`Em $x$: $\frac{\partial}{\partial x}\left(\frac{x^2 y}{4}\right) = \frac{2xy}{4} = \frac{xy}{2}$ para $0 \le x < y < 2$.`
                  ],
                  pitfalls: r`Derivar primeiro em $x$ mantém o termo $-4x^3/16$, que desaparece quando derivamos em $y$ logo em seguida.`,
                  shortcut: r`No ramo ativo $0 \le x < y < 2$, derive $\frac{\partial^2 F}{\partial x\partial y}$ só nos termos que contêm $x$ e $y$ juntos ($2x^2y^2/16$).`
                }
              },
              {
                id: 'p1_cx1_s3',
                title: 'Etapa 3: Marginais e Independência',
                prompt: r`Calculando $f_X(x)$ e $f_Y(y)$ (derivando $F_X, F_Y$ ou integrando $f(x,y)$), o que obtemos e $X, Y$ são independentes?`,
                hints: [
                  r`Derive $F_X(x) = \frac{8x^2-x^4}{16}$ e $F_Y(y) = \frac{y^4}{16}$.`,
                  r`Confira pelas integrais: $\int_x^2 \frac{xy}{2}\,dy$ e $\int_0^y \frac{xy}{2}\,dx$.`,
                  r`Observe a forma do suporte $0 \le x < y < 2$.`
                ],
                options: [
                  r`$f_X(x) = x - \frac{x^3}{4}$, $f_Y(y) = \frac{y^3}{4}$ em $(0,2)$; NÃO são independentes.`,
                  r`$f_X(x) = \frac{x^3}{4}$, $f_Y(y) = y - \frac{y^3}{4}$ em $(0,2)$; NÃO são independentes.`,
                  r`$f_X(x) = x - \frac{x^3}{4}$, $f_Y(y) = \frac{y^3}{4}$; SÃO independentes pois $f(x,y)$ é um produto.`,
                  r`$f_X(x) = \frac{x}{2}$, $f_Y(y) = \frac{y}{2}$; SÃO independentes.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Tanto derivar as FDCs marginais quanto integrar $f(x,y)$ nos limites do triângulo deve produzir exatamente as mesmas funções.`,
                  steps: [
                    r`$f_X(x) = F_X'(x) = \frac{16x - 4x^3}{16} = x - \frac{x^3}{4}$ para $x \in (0,2)$.`,
                    r`$f_Y(y) = F_Y'(y) = \frac{4y^3}{16} = \frac{y^3}{4}$ para $y \in (0,2)$.`,
                    r`Como $f_X(x)f_Y(y) \neq \frac{xy}{2}$ e o suporte é triangular ($x < y$), $X$ e $Y$ não são independentes.`
                  ],
                  pitfalls: r`Ver $f(x,y) = xy/2$ e concluir independência ignora que o suporte $x < y$ acopla os valores possíveis de $X$ e $Y$.`,
                  shortcut: r`Como $0 \le x < y < 2$ é um triângulo (não retângulo), $X$ e $Y$ já são dependentes antes mesmo de derivar $F_X$ e $F_Y$!`
                }
              }
            ]
          },
          {
            id: 'p1_cx2',
            title: 'Suporte Parabólico 0 <= y <= 1 - x^2',
            represents: 'Arquétipo: Normalização e marginais em suporte curvo',
            statement: r`Suponha que a densidade conjunta de $(X,Y)$ seja:
            $$f(x,y) = \begin{cases} k(x^2 + y), & 0 \le y \le 1 - x^2 \\ 0, & \text{caso contrário.} \end{cases}$$`,
            checkpoints: [
              {
                id: 'p1_cx2_s1',
                title: 'Etapa 1: Encontrar a constante k',
                prompt: r`Para $0 \le y \le 1 - x^2$, os limites de $x$ vão de $-1$ a $1$. Qual é o valor exato de $k$?`,
                hints: [
                  r`O suporte $[0,60]\times[0,60]$ tem área $60^2 = 3600$.`,
                  r`A faixa $|X - Y| < 10$ deixa fora dois triângulos retângulos idênticos nos cantos, cada um com cateto $60 - 10 = 50$.`
                ],
                options: [
                  r`$k = 15/16$`,
                  r`$k = 5/8$`,
                  r`$k = 3/4$`,
                  r`$k = 5/4$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Impondo $\iint_R f(x,y)\,dy\,dx = 1$, integramos primeiro em $y$ (de $0$ até a parábola $1-x^2$) e depois em $x \in [-1,1]$.`,
                  steps: [
                    r`$\int_0^{1-x^2} (x^2+y)\,dy = x^2(1-x^2) + \frac{(1-x^2)^2}{2} = \frac{2x^2 - 2x^4 + 1 - 2x^2 + x^4}{2} = \frac{1-x^4}{2}$.`,
                    r`Integrando em $x \in [-1,1]$ (função par): $k\int_0^1 (1-x^4)\,dx = k\left(1 - \frac{1}{5}\right) = \frac{4k}{5}$.`,
                    r`Logo $\frac{4k}{5} = 1 \implies k = \frac{5}{4}$.`
                  ],
                  pitfalls: r`Um erro algébrico clássico é esquecer de multiplicar por $2$ ao trocar $\int_{-1}^1$ por $\int_0^1$, o que dobraria $k$ incorretamente para $5/2$.`,
                  shortcut: r`Para $0 \le y \le 1-x^2$, integre primeiro em $y$ (dá polinômio par em $x$) e use simetria $2\int_0^1 (\dots)\,dx$!`
                }
              },
              {
                id: 'p1_cx2_s2',
                title: 'Etapa 2: Densidades marginais f_X(x) e f_Y(y)',
                prompt: r`Substituindo $k = 5/4$, quais são as densidades marginais $f_X(x)$ (em $[-1,1]$) e $f_Y(y)$ (em $[0,1]$)?`,
                hints: [
                  r`Para $f_X(x)$, basta multiplicar o resultado da integral interna da Etapa 1 por $k = 5/4$.`,
                  r`Para $f_Y(y)$, inverta a parábola: $x$ varia de $-\sqrt{1-y}$ até $+\sqrt{1-y}$.`,
                  r`Como $x^2+y$ é par em $x$, use $2 \cdot \frac{5}{4} \int_0^{\sqrt{1-y}} (x^2+y)\,dx$.`
                ],
                options: [
                  r`$f_X(x) = \frac{5}{4}(1-x^4)$ e $f_Y(y) = \frac{5}{3}(1+y)\sqrt{1-y}$`,
                  r`$f_X(x) = \frac{5}{8}(1-x^4)$ e $f_Y(y) = \frac{5}{6}(1+2y)\sqrt{1-y}$`,
                  r`$f_X(x) = \frac{5}{8}(1-x^2)^2$ e $f_Y(y) = \frac{5}{6}(1-y)^{3/2}$`,
                  r`$f_X(x) = \frac{3}{4}(1-x^2)$ e $f_Y(y) = \frac{5}{6}(1+2y)\sqrt{1-y}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Cada marginal vem da fatia correspondente: vertical ($dy$) para $f_X$ e horizontal ($dx$) para $f_Y$.`,
                  steps: [
                    r`$f_X(x) = \frac{5}{4}\cdot \frac{1-x^4}{2} = \frac{5}{8}(1-x^4)$ para $x \in [-1,1]$.`,
                    r`Para $f_Y(y)$, com $y \in [0,1]$, $x \in [-\sqrt{1-y}, \sqrt{1-y}]$: $f_Y(y) = \frac{5}{2}\int_0^{\sqrt{1-y}} (x^2+y)\,dx$.`,
                    r`Calculando: $\frac{5}{2}\left[\frac{(1-y)^{3/2}}{3} + y(1-y)^{1/2}\right] = \frac{5}{6}\sqrt{1-y}(1-y+3y) = \frac{5}{6}(1+2y)\sqrt{1-y}$.`
                  ],
                  pitfalls: r`Na fatia horizontal, esquecer o ramo negativo $-\sqrt{1-y} \le x \le 0$ perde um fator $2$ em $f_Y(y)$.`,
                  shortcut: r`Fatia vertical ($dy$) dá $f_X(x)$ polinomial; fatia horizontal ($dx$) dá $f_Y(y)$ usando $x \in [-\sqrt{1-y}, +\sqrt{1-y}]$.`
                }
              },
              {
                id: 'p1_cx2_s3',
                title: 'Etapa 3: Probabilidade P(0 <= X < 1/2)',
                prompt: r`Usando a marginal $f_X(x)$ obtida na Etapa 2, quanto vale $P(0 \le X < 1/2)$?`,
                hints: [
                  r`Integre $f_X(x) = \frac{5}{8}(1-x^4)$ de $0$ até $1/2$.`,
                  r`A primitiva de $1 - x^4$ é $x - x^5/5$.`,
                  r`Avalie $\frac{5}{8}\left(\frac{1}{2} - \frac{1}{5 \cdot 32}\right)$.`
                ],
                options: [
                  r`$31/64$`,
                  r`$15/32$`,
                  r`$79/256$`,
                  r`$81/256$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como o evento envolve apenas $X$, integramos diretamente a densidade marginal $f_X(x)$.`,
                  steps: [
                    r`$P(0 \le X < 1/2) = \frac{5}{8}\int_0^{1/2} (1-x^4)\,dx = \frac{5}{8}\left[x - \frac{x^5}{5}\right]_0^{1/2}$.`,
                    r`Substituindo $1/2$: $\frac{5}{8}\left(\frac{1}{2} - \frac{1}{160}\right) = \frac{5}{8}\cdot \frac{79}{160} = \frac{79}{256}$.`
                  ],
                  pitfalls: r`Trocar $(1/2)^5 = 1/32$ por $1/16$ ou esquecer de dividir por $5$ altera o numerador final.`,
                  shortcut: r`Evento só em $X$ ($P(0 \le X < 1/2)$)? Integre direto a marginal $f_X(x)$ — nunca volte para a integral dupla!`
                }
              }
            ]
          },
          {
            id: 'p1_cx3',
            title: 'Vetor Discreto em 3 Lançamentos de Moeda',
            represents: 'Arquétipo: Tabela conjunta discreta e eventos combinados',
            statement: r`Uma moeda honesta é jogada três vezes ($8$ resultados equiprováveis de probabilidade $1/8$). Seja $X$ o número total de caras e $Y$ o número do lançamento em que aparece a primeira cara (se não sair nenhuma cara, $Y = 0$).`,
            checkpoints: [
              {
                id: 'p1_cx3_s1',
                title: 'Etapa 1: Identificar os pares (x, y) possíveis',
                prompt: r`Qual alternativa descreve corretamente o suporte e as probabilidades conjuntas $p(x,y)$?`,
                hints: [
                  r`Liste os 8 resultados: $\{CCC, CCK, CKC, KCC, CKK, KCK, KKC, KKK\}$.`,
                  r`Se $Y = 0$ (nenhuma cara), só existe $KKK \to (0,0)$.`,
                  r`Se $Y = 1$ (1ª cara no 1º lance), os dois últimos lances variam livremente entre $C$ e $K$.`
                ],
                options: [
                  r`Todos os pares com $x, y \in \{0,1,2,3\}$ têm probabilidade $1/16$.`,
                  r`$p(0,0)=1/8$; para $Y=1$: $p(1,1)=1/8, p(2,1)=2/8, p(3,1)=1/8$; para $Y=2$: $p(1,2)=1/8, p(2,2)=1/8$; para $Y=3$: $p(1,3)=1/8$.`,
                  r`$p(0,0)=1/8$ e $p(3,3)=1/8$ porque 3 caras significa $Y=3$.`,
                  r`Para $Y=2$, $p(1,2)=1/8$ e $p(2,2)=2/8$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como o espaço amostral tem apenas $8$ resultados equiprováveis, mapeamos cada sequência para $(X, Y)$ diretamente.`,
                  steps: [
                    r`$KKK \to (0,0)$ ($1/8$); $CKK \to (1,1)$ ($1/8$); $CCK, CKC \to (2,1)$ ($2/8$); $CCC \to (3,1)$ ($1/8$).`,
                    r`$KCK \to (1,2)$ ($1/8$); $KCC \to (2,2)$ ($1/8$); $KKC \to (1,3)$ ($1/8$).`,
                    r`Soma total: $(1+1+2+1+1+1+1)/8 = 1$.`
                  ],
                  pitfalls: r`Note que $Y$ é o lançamento da <em>primeira</em> cara: se saem 3 caras ($CCC$), a primeira já saiu no lance $1$, logo $(3,1)$ e nunca $(3,3)$!`,
                  shortcut: r`Com 3 moedas ($2^3 = 8$ casos), liste os 8 resultados em 10 segundos e agrupe os pares $(X, Y)$ idênticos.`
                }
              },
              {
                id: 'p1_cx3_s2',
                title: 'Etapa 2: Marginais de X e Y',
                prompt: r`Somando a tabela conjunta, quais são as marginais de $X$ ($x=0,1,2,3$) e de $Y$ ($y=0,1,2,3$)?`,
                hints: [
                  r`$X$ é o total de caras em 3 lances honestos: $\text{Bin}(3, 1/2)$.`,
                  r`Para $Y=1$, some $p(1,1)+p(2,1)+p(3,1) = 4/8 = 1/2$.`,
                  r`Para $Y=2$, $p(1,2)+p(2,2) = 2/8$; para $Y=3$, $1/8$; para $Y=0$, $1/8$.`
                ],
                options: [
                  r`$p_X = (1/8, 1/2, 1/4, 1/8)$ e $p_Y = (1/8, 3/8, 3/8, 1/8)$`,
                  r`Ambas são uniformes $(1/4, 1/4, 1/4, 1/4)$`,
                  r`$p_X = (1/8, 3/8, 3/8, 1/8)$ e $p_Y = (0, 1/2, 1/4, 1/4)$`,
                  r`$p_X = (1/8, 3/8, 3/8, 1/8)$ e $p_Y = (1/8, 1/2, 1/4, 1/8)$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Somamos sobre $y$ para obter $p_X(x)$ e sobre $x$ para obter $p_Y(y)$.`,
                  steps: [
                    r`<strong>Passo 1 (Marginal de $X$ — somar sobre $y$):</strong> Somando as colunas para cada $x$: $p_X(0)=1/8$, $p_X(1)=1/8+1/8+1/8=3/8$, $p_X(2)=2/8+1/8=3/8$ e $p_X(3)=1/8$ (exatamente $\text{Bin}(3, 1/2)$).`,
                    r`<strong>Passo 2 (Marginal de $Y$ — somar sobre $x$):</strong> Somando as linhas para cada $y$: $p_Y(0)=1/8$, $p_Y(1)=(1+2+1)/8=1/2$, $p_Y(2)=(1+1)/8=1/4$ e $p_Y(3)=1/8$.`
                  ],
                  pitfalls: r`Não confunda $p_Y(0)=0$: o evento "nenhuma cara" ($KKK$) ocorre com probabilidade $1/8$ e foi mapeado para $Y=0$.`,
                  shortcut: r`Some cada coluna para achar $p_X(x)$ (Binomial$(3, 1/2)$) e cada linha para achar $p_Y(y)$, conferindo que ambas somam $1$.`
                }
              },
              {
                id: 'p1_cx3_s3',
                title: 'Etapa 3: Probabilidades combinadas',
                prompt: r`Quanto valem respectivamente $P(X \le 2, Y = 1)$, $P(X \le 2, Y \le 1)$ e $P(X \le 2 \text{ ou } Y \le 1)$?`,
                hints: [
                  r`$P(X \le 2, Y = 1) = p(1,1) + p(2,1) = 3/8$.`,
                  r`Para $Y \le 1$, inclua também o par $(0,0)$.`,
                  r`Para a união, veja o complementar: o único par com $X > 2$ é $(3,1)$, que já tem $Y = 1 \le 1$!`
                ],
                options: [
                  r`$3/8,\; 1/2,\; 1$`,
                  r`$3/8,\; 3/8,\; 7/8$`,
                  r`$1/2,\; 5/8,\; 7/8$`,
                  r`$3/8,\; 1/2,\; 7/8$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Em tabelas discretas pequenas, identificamos diretamente as células que satisfazem cada desigualdade.`,
                  steps: [
                    r`$P(X \le 2, Y=1) = p(1,1)+p(2,1) = 1/8 + 2/8 = 3/8$.`,
                    r`$P(X \le 2, Y \le 1) = P(X \le 2, Y=1) + p(0,0) = 3/8 + 1/8 = 4/8 = 1/2$.`,
                    r`Para $P(X \le 2 \text{ ou } Y \le 1)$, todo resultado com $X \le 2$ entra, e o único caso com $X=3$ é $(3,1)$, que satisfaz $Y \le 1$. Logo a união cobre todos os $8$ resultados: probabilidade $1$.`
                  ],
                  pitfalls: r`Muita gente marca $7/8$ na união esquecendo que o par $(3,1)$ satisfaz $Y \le 1$, então também entra na união.`,
                  shortcut: r`Para $P(X \le 2 \text{ ou } Y \le 1)$, cheque se sobrou algum ponto fora da união: aqui apenas $(3, 0)$ seria fora, mas $p(3,0)=0$, logo soma $1$!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // P2 — FUNÇÕES DE VAs E MÉTODO DO JACOBIANO
      // =========================================================================
      {
        id: 'p2',
        title: 'Funções de VAs e Método do Jacobiano',
        listRef: 'Transformações e Jacobiano',
        description: 'Domine transformações 1D, a receita em 4 passos do Jacobiano 2D, novos suportes e FGM para somas independentes.',
        steps: [
          {
            id: 'p2_d1',
            shortTitle: 'Transformação 1D',
            title: 'Degrau 1 · Caso 1D: Técnica da FDC e Jacobiano Unidimensional',
            concept: {
              body: r`<p>Se $Y = g(X)$ é estritamente monótona e diferenciável, podemos usar a <strong>técnica da FDC</strong> ($F_Y(y) = P(g(X) \le y)$ e depois derivar) ou direto a fórmula do <strong>Jacobiano 1D</strong>:</p>
              $$f_Y(y) = f_X\big(g^{-1}(y)\big)\left|\frac{d}{dy}g^{-1}(y)\right|,$$
              <p>sempre traduzindo o suporte de $x$ para $y$.</p>`,
              intuition: r`O fator $\left|\frac{dx}{dy}\right|$ garante que a probabilidade em um intervalo pequeno $f_X(x)\,dx$ seja preservada como $f_Y(y)\,dy$.`,
              shortcut: r`<strong>Transformação 1D linear $Y = aX + b$:</strong> não perca tempo montando Jacobiano — $U(c, d)$ vira Uniforme em $(ac+b, ad+b)$ e $N(\mu, \sigma^2)$ vira $N(a\mu+b, a^2\sigma^2)$!`
            },
            example: {
              title: 'Exemplo Guiado · Lognormal a partir da Normal Padrão',
              body: r`<p>Seja $X \sim N(0,1)$ e $Y = e^X$ ($y > 0$).</p>
              <p><strong>1) Inversa:</strong> $x = \ln y$, logo $\frac{dx}{dy} = \frac{1}{y}$.</p>
              <p><strong>2) Densidade:</strong> $f_Y(y) = \frac{1}{\sqrt{2\pi}} e^{-(\ln y)^2/2} \cdot \frac{1}{y}$ para $y > 0$.</p>`
            },
            fixations: [
              {
                id: 'p2_d1_f1',
                level: 1,
                source: 'Aquecimento · Transformação Linear',
                prompt: r`Se $X \sim U(0, 2)$ (logo $f_X(x) = 1/2$ em $(0,2)$) e $Y = 3X + 1$, qual é a densidade $f_Y(y)$ e seu suporte?`,
                hints: [
                  r`Isole $x = (y-1)/3$, calcule $|dx/dy| = 1/3$ e mapeie $x \in (0,2)$ para $y$.`
                ],
                options: [
                  r`$f_Y(y) = 1/6$ para $1 < y < 7$`,
                  r`$f_Y(y) = 1/2$ para $1 < y < 7$`,
                  r`$f_Y(y) = 3/2$ para $0 < y < 2$`,
                  r`$f_Y(y) = 1/6$ para $0 < y < 6$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Transformações lineares de uma Uniforme continuam Uniformes, com densidade dividida pelo fator de escala $|3|$.`,
                  steps: [
                    r`Invertendo: $x = \frac{y-1}{3} \implies \left|\frac{dx}{dy}\right| = \frac{1}{3}$.`,
                    r`Novo suporte: $0 < x < 2 \implies 1 < 3x+1 < 7$.`,
                    r`Logo $f_Y(y) = \frac{1}{2}\cdot\frac{1}{3} = \frac{1}{6}$ para $y \in (1,7)$.`
                  ],
                  pitfalls: r`Esquecer de multiplicar por $|dx/dy| = 1/3$ deixaria $f_Y(y)=1/2$ num intervalo de comprimento $6$ (integral daria $3$).`,
                  shortcut: r`Transformação afim $Y = aX + b$ de Uniforme $U(0,2)$: $Y$ continua Uniforme no novo intervalo $(1, 7)$ com densidade $1/6$!`
                }
              },
              {
                id: 'p2_d1_f2',
                level: 2,
                source: 'Aplicação · Weibull 1D',
                prompt: r`Se $X \sim \text{Exp}(1/2)$ ($f_X(x) = \frac{1}{2}e^{-x/2}$ para $x > 0$), qual é a densidade de $Y = X^{1/2}$ para $y > 0$?`,
                hints: [
                  r`Isole $x = y^2$ e calcule $dx/dy$.`,
                  r`Substitua $x = y^2$ em $f_X(x)$ e multiplique por $|dx/dy|$.`
                ],
                options: [
                  r`$f_Y(y) = \frac{1}{2} e^{-y^2/2}$, $y > 0$`,
                  r`$f_Y(y) = 2y e^{-y^2}$, $y > 0$`,
                  r`$f_Y(y) = y e^{-y^2/2}$, $y > 0$`,
                  r`$f_Y(y) = \frac{1}{2\sqrt{y}} e^{-\sqrt{y}/2}$, $y > 0$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Aplicamos o Jacobiano 1D com $g^{-1}(y) = y^2$ no suporte $y > 0$.`,
                  steps: [
                    r`Como $y = \sqrt{x} > 0$, a inversa é $x = y^2$ e $\frac{dx}{dy} = 2y$.`,
                    r`Substituindo: $f_Y(y) = f_X(y^2)\cdot 2y = \frac{1}{2}e^{-y^2/2}\cdot 2y = y e^{-y^2/2}$ para $y > 0$.`
                  ],
                  pitfalls: r`Substituir $x = y^2$ sem multiplicar por $2y$ dá $\frac{1}{2}e^{-y^2/2}$, que não integra $1$.`,
                  shortcut: r`Para $Y = \sqrt{X}$ ($y > 0$), $x = y^2$ e $dx = 2y\,dy$: troque $x$ por $y^2$ na densidade de $\text{Exp}(1/2)$ e multiplique por $2y$.`
                }
              }
            ]
          },
          {
            id: 'p2_d2',
            shortTitle: 'Jacobiano 2D',
            title: 'Degrau 2 · Método do Jacobiano em 4 Passos',
            concept: {
              body: r`<p>Para transformar $(X,Y)$ em $(U,V) = (g_1(X,Y), g_2(X,Y))$:</p>
              <ol>
                <li><strong>Inverter</strong>: isole $x = h_1(u,v)$ e $y = h_2(u,v)$.</li>
                <li><strong>Jacobiano</strong>: $J = \det \begin{pmatrix} \partial x/\partial u & \partial x/\partial v \\ \partial y/\partial u & \partial y/\partial v \end{pmatrix}$.</li>
                <li><strong>Novo suporte</strong>: traduza TODAS as desigualdades de $(x,y)$ para $(u,v)$.</li>
                <li><strong>Densidade</strong>: $f_{U,V}(u,v) = f_{X,Y}(h_1, h_2) \cdot |J|$ no novo suporte.</li>
              </ol>`,
              warning: r`Se o problema pede só 1 variável (como $Z = X+Y$), crie uma variável auxiliar simples (ex: $W = X$), faça o Jacobiano 2D e depois integre $W$ fora para achar a marginal de $Z$.`,
              shortcut: r`<strong>Jacobiano 2D sem errar o sinal:</strong> use sempre o <strong>módulo</strong> $|\det J|$; se for mais fácil derivar $(u,v)$ em $(x,y)$, calcule $\det\frac{\partial(u,v)}{\partial(x,y)}$ e inverta $1/|\det|$ no final!`
            },
            example: {
              title: 'Exemplo Guiado · Suporte de (Z, W) = (X + Y, X)',
              body: r`<p>Com $0 < x < 1$ e $0 < y < 1$, definimos $Z = X+Y$ e $W = X$ ($x=w, y=z-w$, $|J|=1$).</p>
              <p>Traduzindo as desigualdades: $0 < w < 1$ e $0 < z - w < 1 \iff z - 1 < w < z$.</p>
              <p>Logo, para $z$ fixo em $(0,2)$, $w$ varia em $\max(0, z-1) < w < \min(1, z)$!</p>`
            },
            fixations: [
              {
                id: 'p2_d2_f1',
                level: 1,
                source: 'Aquecimento · Cálculo de |J|',
                prompt: r`Na transformação $U = X + Y$ e $V = X - Y$, invertendo obtemos $x = \frac{u+v}{2}$ e $y = \frac{u-v}{2}$. Quanto vale $|J| = \left|\det \frac{\partial(x,y)}{\partial(u,v)}\right|$?`,
                hints: [
                  r`Monte a matriz $2\times 2$ das derivadas parciais de $x$ e $y$ em relação a $u$ e $v$.`
                ],
                options: [
                  r`$|J| = 2$`,
                  r`$|J| = 1/2$`,
                  r`$|J| = 1/4$`,
                  r`$|J| = 1$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Calculamos o determinante da matriz Jacobiana das inversas $x(u,v)$ e $y(u,v)$ e tomamos o módulo.`,
                  steps: [
                    r`<strong>Passo 1 (Calcular $\det\frac{\partial(u,v)}{\partial(x,y)}$):</strong> $\det\begin{pmatrix}1 & 1 \\ 1 & -1\end{pmatrix} = (1)(-1) - (1)(1) = -2$.`,
                    r`<strong>Passo 2 (Inverter e tirar módulo para $\det J$):</strong> $|J| = \left|\frac{1}{-2}\right| = \frac{1}{2}$.`,
                    r`<strong>Passo 3 (Substituir na conjunta):</strong> Como $x = \frac{u+v}{2}$ e $y = \frac{u-v}{2}$, $x+y = u$, logo $f_{U,V}(u,v) = \frac{1}{2}e^{-u}$ no suporte $u > 0, -u < v < u$.`
                  ],
                  pitfalls: r`O erro mais comum é esquecer o módulo (deixando $-1/2$) ou calcular o Jacobiano direto $\det \frac{\partial(u,v)}{\partial(x,y)} = -2$ e esquecer de inverter ($1/|-2| = 1/2$).`,
                  shortcut: r`Para $U = X+Y, V = X-Y$, o Jacobiano direto tem $|\det| = 2$, então o Jacobiano inverso tem sempre $|J| = 1/2$!`
                }
              },
              {
                id: 'p2_d2_f2',
                level: 2,
                source: 'Aplicação · Soma de Uniformes',
                prompt: r`Se $X, Y \stackrel{\text{iid}}{\sim} U(0,1)$, qual é a densidade de $Z = X + Y$?`,
                hints: [
                  r`Use a variável auxiliar $W = X$ ($|J|=1$).`,
                  r`Integre $1$ em $w$ de $\max(0, z-1)$ até $\min(1, z)$ separando $0 < z \le 1$ e $1 < z < 2$.`
                ],
                options: [
                  r`Uniforme $U(0,2)$: $f_Z(z) = 1/2$ para $0 < z < 2$`,
                  r`$f_Z(z) = z$ para $0 < z < 2$`,
                  r`$f_Z(z) = 1 - |z|$ para $-1 < z < 1$`,
                  r`Triangular: $f_Z(z) = z$ para $0 < z \le 1$ e $f_Z(z) = 2 - z$ para $1 < z < 2$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A soma de duas uniformes independentes concentra mais maneiras de cair perto de $1$ do que perto de $0$ ou $2$, gerando uma densidade triangular.`,
                  steps: [
                    r`Com $Z=X+Y$ e $W=X$, $|J|=1$ e $f_{Z,W}(z,w)=1$ para $\max(0,z-1) < w < \min(1,z)$.`,
                    r`Se $0 < z \le 1$: $0 < w < z \implies f_Z(z) = \int_0^z 1\,dw = z$.`,
                    r`Se $1 < z < 2$: $z-1 < w < 1 \implies f_Z(z) = \int_{z-1}^1 1\,dw = 2 - z$.`
                  ],
                  pitfalls: r`Achar que a soma de duas uniformes dá outra uniforme é uma das armadilhas mais clássicas de Probabilidade.`,
                  shortcut: r`Soma de duas $U(0,1)$ independentes = clássico chapéu triangular em $(0,2)$: $z$ em $(0,1]$ e $2-z$ em $(1,2)$.`
                }
              }
            ]
          },
          {
            id: 'p2_d3',
            shortTitle: 'Armadilhas e FGM',
            title: 'Degrau 3 · Dependência Funcional e FGM para Somas',
            concept: {
              body: r`<p>Duas lições rápidas que evitam contas longas:</p>
              <ul>
                <li><strong>Dependência funcional ≠ dependência probabilística</strong>: mesmo se $U$ e $V$ usam a mesma variável $X$, só são dependentes se $P(U=u,V=v) \neq P(U=u)P(V=v)$.</li>
                <li><strong>FGM para somas</strong>: se $X_1, \dots, X_n$ são independentes, $M_{X_1+\dots+X_n}(t) = \prod_{i=1}^n M_{X_i}(t)$. Se você reconhecer a FGM resultante, já sabe a distribuição pela unicidade!</li>
              </ul>`,
              intuition: r`Em sistemas de reserva (standby), onde um componente entra em operação assim que o anterior falha, o tempo total é a soma $X_1 + \dots + X_n$.`,
              shortcut: r`<strong>Soma de independentes via FGM:</strong> nunca faça integral de convolução para somar Exponenciais ou Normais iid — multiplique $M_X(t)M_Y(t)$ e reconheça a família pelo expoente!`
            },
            example: {
              title: 'Exemplo Guiado · Soma de Poissons por FGM',
              body: r`<p>Se $X \sim \text{Poisson}(\lambda_1)$ e $Y \sim \text{Poisson}(\lambda_2)$ independentes, então $M_X(t) = e^{\lambda_1(e^t-1)}$ e $M_Y(t) = e^{\lambda_2(e^t-1)}$.</p>
              <p>Logo $M_{X+Y}(t) = e^{(\lambda_1+\lambda_2)(e^t-1)}$, provando imediatamente que $X+Y \sim \text{Poisson}(\lambda_1+\lambda_2)$.</p>`
            },
            fixations: [
              {
                id: 'p2_d3_f1',
                level: 1,
                source: 'Aquecimento · FGM de Somas',
                prompt: r`Em um sistema standby, três componentes idênticos com tempos de vida $X_1, X_2, X_3 \stackrel{\text{iid}}{\sim} \text{Exp}(\lambda)$ entram em operação em sucessão ($T = X_1 + X_2 + X_3$). Usando FGM, qual é a distribuição de $T$?`,
                hints: [
                  r`Para $\text{Exp}(\lambda)$, a FGM é $M(t) = \frac{\lambda}{\lambda - t}$ ($t < \lambda$). Multiplique as três.`
                ],
                options: [
                  r`$\text{Exp}(3\lambda)$, pois as taxas se somam`,
                  r`$\text{Gama}(3, \lambda)$, pois $M_T(t) = \left(\frac{\lambda}{\lambda - t}\right)^3$`,
                  r`$\text{Exp}(\lambda/3)$, pois os tempos médios se somam`,
                  r`Normal com média $3/\lambda$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Pela independência, a FGM da soma é o produto das FGMs individuais.`,
                  steps: [
                    r`$M_{X_i}(t) = \frac{\lambda}{\lambda - t}$ para $t < \lambda$.`,
                    r`$M_T(t) = \left(\frac{\lambda}{\lambda - t}\right)^3$, que é exatamente a FGM da $\text{Gama}(\alpha=3, \lambda)$.`
                  ],
                  pitfalls: r`Não confunda sistema em <strong>série</strong> (mínimo $\to \text{Exp}(3\lambda)$) com sistema em <strong>reserva/standby</strong> (soma $\to \text{Gama}(3,\lambda)$).`,
                  shortcut: r`Soma de $n$ $\text{Exp}(\lambda)$ iid: multiplique as FGMs $\left(\frac{\lambda}{\lambda - t}\right)^n \implies \text{Gama}(n, \lambda)$ sem nenhuma integral!`
                }
              },
              {
                id: 'p2_d3_f2',
                level: 2,
                source: 'Aplicação · Dependência Funcional',
                prompt: r`Sejam $X, Y$ iid com $P(-1) = P(1) = 1/2$. Definimos $U = X$ e $V = XY$. Podem $U$ e $V$ ser independentes mesmo ambas dependendo de $X$?`,
                hints: [
                  r`Calcule $P(U=u, V=v)$ para cada um dos 4 pares $(u,v) \in \{-1,1\}^2$.`,
                  r`Note que $U=u$ e $V=v$ equivale a $X=u$ e $Y=v/u$.`
                ],
                options: [
                  r`NÃO, porque $V$ contém $X$, logo saber $U$ sempre altera a distribuição de $V$.`,
                  r`SIM, mas apenas se $U$ e $V$ tiverem média diferente de zero.`,
                  r`NÃO, pois $\text{Cov}(U,V) \neq 0$.`,
                  r`SIM! Para todo $u,v \in \{-1,1\}$, $P(U=u, V=v) = P(X=u)P(Y=v/u) = \frac{1}{4} = P(U=u)P(V=v)$.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Dependência funcional na fórmula não impede independência probabilística se o sinal de $X$ apenas permutar valores equiprováveis de $Y$.`,
                  steps: [
                    r`Temos $P(U=1) = P(U=-1) = 1/2$ e $P(V=1) = P(V=-1) = 1/2$.`,
                    r`Para qualquer par $(u,v) \in \{-1,1\}^2$, o evento $\{U=u, V=v\}$ equivale a $\{X=u, Y=v/u\}$.`,
                    r`Como $X \perp Y$, $P(X=u, Y=v/u) = \frac{1}{2}\cdot\frac{1}{2} = \frac{1}{4} = P(U=u)P(V=v)$.`
                  ],
                  pitfalls: r`Assumir que "compartilhar uma variável = dependência" é uma falácia comum.`,
                  shortcut: r`Mesmo dependendo da mesma $X$, se $P(U=u, V=v) = 1/4 = P(U=u)P(V=v)$ para todo par, $U$ e $V$ são independentes!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p2_cx1',
            title: 'Independência de X+Y e X/Y na Exponencial',
            represents: 'Arquétipo: Jacobiano 2D e fatoração em produto',
            statement: r`Sejam $X, Y \stackrel{\text{iid}}{\sim} \text{Exp}(\theta)$, isto é, $f(x,y) = \theta^2 e^{-\theta(x+y)}$ para $x > 0, y > 0$. Prove que $U = X + Y$ e $V = X/Y$ são independentes (e note o que ocorre com $Z = \frac{X}{X+Y} = \frac{V}{1+V}$).`,
            checkpoints: [
              {
                id: 'p2_cx1_s1',
                title: 'Etapa 1: Inversão e Suporte de (U, V)',
                prompt: r`Resolvendo $U = X + Y$ e $V = X/Y$, quais são as inversas $x(u,v), y(u,v)$ e o novo suporte?`,
                hints: [
                  r`Substitua $x = vy$ em $u = x + y$: $u = y(v + 1)$.`,
                  r`Isole $y = \frac{u}{1+v}$ e depois $x = vy$.`,
                  r`Como $x > 0$ e $y > 0$, tanto a soma $u$ quanto a razão $v$ variam em $(0,\infty)$.`
                ],
                options: [
                  r`$x = \frac{u}{1+v}$, $y = \frac{uv}{1+v}$, com suporte $0 < u < 1, v > 0$.`,
                  r`$x = \frac{uv}{1+v}$, $y = \frac{u}{1+v}$, com suporte $u > 0, v > 0$.`,
                  r`$x = u - v$, $y = v$, com suporte $u > v > 0$.`,
                  r`$x = \frac{uv}{1+v}$, $y = \frac{u}{1+v}$, com suporte $0 < v < 1, u > 0$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Usamos $x = vy$ para eliminar $x$ na equação da soma e obter $y$ em função de $(u,v)$.`,
                  steps: [
                    r`$u = x + y = vy + y = y(1+v) \implies y = \frac{u}{1+v}$.`,
                    r`Substituindo de volta: $x = vy = \frac{uv}{1+v}$.`,
                    r`Como $x > 0, y > 0$, a soma $u > 0$ e a razão $v > 0$ não têm restrição cruzada.`
                  ],
                  pitfalls: r`Inverter $x$ e $y$ nas fórmulas (colocando $v$ em $y$ em vez de $x$) troca a razão para $Y/X$.`,
                  shortcut: r`Em $U = X+Y, V = X/Y$, substitua $x = vy$ na soma: $u = y(1+v) \implies y = \frac{u}{1+v}$ e $x = \frac{uv}{1+v}$.`
                }
              },
              {
                id: 'p2_cx1_s2',
                title: 'Etapa 2: Cálculo do determinante Jacobiano |J|',
                prompt: r`Calculando $J = \det \frac{\partial(x,y)}{\partial(u,v)}$, qual é o valor de $|J|$?`,
                hints: [
                  r`$\partial x/\partial u = \frac{v}{1+v}$, $\partial x/\partial v = \frac{u}{(1+v)^2}$.`,
                  r`$\partial y/\partial u = \frac{1}{1+v}$, $\partial y/\partial v = \frac{-u}{(1+v)^2}$.`,
                  r`Calcule $ad - bc$ e simplifique $-(uv+u) = -u(1+v)$.`
                ],
                options: [
                  r`$|J| = \frac{u}{1+v}$`,
                  r`$|J| = \frac{uv}{(1+v)^2}$`,
                  r`$|J| = \frac{u}{(1+v)^2}$`,
                  r`$|J| = u(1+v)^2$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Aplicamos a regra do quociente nas derivadas em $v$ e simplificamos o determinante $2\times 2$.`,
                  steps: [
                    r`$J = \frac{v}{1+v}\cdot\frac{-u}{(1+v)^2} - \frac{u}{(1+v)^2}\cdot\frac{1}{1+v} = \frac{-u(v+1)}{(1+v)^3} = -\frac{u}{(1+v)^2}$.`,
                    r`Tomando o módulo: $|J| = \frac{u}{(1+v)^2}$.`
                  ],
                  pitfalls: r`Esquecer a regra do quociente em $\frac{\partial}{\partial v}\left(\frac{uv}{1+v}\right) = \frac{u(1+v)-uv}{(1+v)^2} = \frac{u}{(1+v)^2}$ é um erro comum.`,
                  shortcut: r`Na transformação $(x,y) = \left(\frac{uv}{1+v}, \frac{u}{1+v}\right)$, um truque rápido é fatorar $u$ de uma coluna: $|J| = \frac{u}{(1+v)^2}$.`
                }
              },
              {
                id: 'p2_cx1_s3',
                title: 'Etapa 3: Densidade conjunta e conclusão',
                prompt: r`Substituindo $x+y = u$ em $f_{X,Y}(x,y)\cdot |J|$, o que obtemos para $f_{U,V}(u,v)$?`,
                hints: [
                  r`Observe que $f_{X,Y}(x,y) = \theta^2 e^{-\theta(x+y)} = \theta^2 e^{-\theta u}$.`,
                  r`Multiplique por $|J| = \frac{u}{(1+v)^2}$.`,
                  r`Note que $\int_0^\infty \frac{1}{(1+v)^2}\,dv = 1$ e o suporte é o retângulo $(0,\infty)^2$.`
                ],
                options: [
                  r`$f_{U,V}(u,v) = \theta^2 u e^{-\theta u v}$, logo dependem uma da outra.`,
                  r`$f_{U,V}(u,v) = \frac{\theta^2 e^{-\theta u}}{(1+v)^2}$, logo $U \sim \text{Exp}(\theta)$.`,
                  r`Não é possível concluir independência sem integrar em $u$ e $v$.`,
                  r`$f_{U,V}(u,v) = (\theta^2 u e^{-\theta u}) \cdot \frac{1}{(1+v)^2}$ para $u>0, v>0$; logo $U \sim \text{Gama}(2,\theta)$ e $V$ são independentes.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como o suporte de $(U,V)$ é um retângulo e a densidade fatora em função só de $u$ vezes função só de $v$, temos independência imediata.`,
                  steps: [
                    r`$f_{U,V}(u,v) = \theta^2 e^{-\theta u} \cdot \frac{u}{(1+v)^2} = \big(\theta^2 u e^{-\theta u}\big)\cdot \frac{1}{(1+v)^2}$ para $u>0, v>0$.`,
                    r`O primeiro fator é $\text{Gama}(2,\theta)$ e o segundo integra $1$ em $(0,\infty)$.`,
                    r`Além disso, para $Z = \frac{V}{1+V}$, $f_Z(z) = 1$ em $(0,1)$, ou seja, $Z \sim U[0,1]$.`
                  ],
                  pitfalls: r`Sem o fator $u$ vindo do Jacobiano, a marginal de $U$ pareceria $\text{Exp}(\theta)$ em vez de $\text{Gama}(2,\theta)$.`,
                  shortcut: r`Densidade fatora em $g(u)h(v)$ sobre o retângulo $u > 0, v > 0$ $\implies U$ e $V$ são independentes de imediato!`
                }
              }
            ]
          },
          {
            id: 'p2_cx2',
            title: 'Normais Padrão: Z = X² + Y² e W = X/Y',
            represents: 'Arquétipo: Transformação 2-para-1 / coordenadas polares',
            statement: r`Sejam $X, Y \stackrel{\text{iid}}{\sim} N(0,1)$. Prove que $Z = X^2 + Y^2$ e $W = X/Y$ são independentes e encontre suas distribuições.`,
            checkpoints: [
              {
                id: 'p2_cx2_s1',
                title: 'Etapa 1: Lidar com transformação não-injetora (2-para-1)',
                prompt: r`Como $(x,y)$ e $(-x,-y)$ geram o mesmo $(z,w)$, qual é a forma correta de montar a transformação?`,
                hints: [
                  r`Divida $\mathbb{R}^2$ em dois semiplanos ($Y > 0$ e $Y < 0$) ou use coordenadas polares $(R,\Theta)$.`,
                  r`Em cada semiplano a transformação é bijetora; somamos as contribuições dos dois ramos.`,
                  r`Em polares, $R > 0$ e $\Theta \in (-\pi,\pi)$ são independentes.`
                ],
                options: [
                  r`Usar coordenadas polares ($Z=R^2$, $\Theta$ uniforme) ou somar os dois ramos simétricos ($y > 0$ e $y < 0$) ao inverter $(Z, W)$.`,
                  r`Aplicar o Jacobiano ignorando o sinal de $Y$, pois $X^2+Y^2 > 0$.`,
                  r`Calcular a FGM conjunta de $(Z, W)$.`,
                  r`Derivar diretamente a FDC conjunta sem mudança de variáveis.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Quando dois pontos distintos do domínio levam ao mesmo ponto imagem, a densidade resultante é a soma das contribuições de cada ramo.`,
                  steps: [
                    r`<strong>Passo 1 (Identificar os dois ramos):</strong> Como $Z = X^2 + Y^2$ e $W = X/Y$, temos $X = WY$, logo $Z = Y^2(1 + W^2) \implies Y = \pm \sqrt{\frac{Z}{1+W^2}}$. O ramo $y > 0$ dá $x = \frac{w\sqrt{z}}{\sqrt{1+w^2}}, y = \frac{\sqrt{z}}{\sqrt{1+w^2}}$ e o ramo $y < 0$ dá os sinais opostos.`,
                    r`<strong>Passo 2 (Somar os ramos no Jacobiano):</strong> Cada ramo é bijetor e possui o mesmo módulo $|J| = \frac{1}{2(1+w^2)}$, então a densidade conjunta soma as duas contribuições (fator $2$).`,
                    r`<strong>Passo 3 (Alternativa via coordenadas polares):</strong> Escrevendo $X = R\cos\Theta$ e $Y = R\sin\Theta$ com $R^2 = Z \sim \text{Exp}(1/2)$ e $\Theta \sim U(-\pi,\pi)$ independentes, temos $W = \cot\Theta$, provando a independência imediatamente.`
                  ],
                  pitfalls: r`Ignorar o ramo $y < 0$ faz perder exatamente metade da probabilidade total ($1/2$ em vez de $1$).`,
                  shortcut: r`Transformação 2-para-1 ($Z = X^2+Y^2, W = X/Y$): some os dois ramos simétricos ($y > 0$ e $y < 0$) ou passe para polares $(R, \Theta)$!`
                }
              },
              {
                id: 'p2_cx2_s2',
                title: 'Etapa 2: Densidade conjunta e independência',
                prompt: r`Somando os dois ramos (com $|J| = \frac{1}{2(1+w^2)}$ em cada ramo), qual densidade conjunta $f_{Z,W}(z,w)$ obtemos?`,
                hints: [
                  r`$f_{X,Y}(x,y) = \frac{1}{2\pi} e^{-(x^2+y^2)/2} = \frac{1}{2\pi} e^{-z/2}$.`,
                  r`Multiplique por $2$ ramos e pelo Jacobiano $\frac{1}{2(1+w^2)}$.`,
                  r`Veja que o suporte é $(0,\infty) \times \mathbb{R}$.`
                ],
                options: [
                  r`$f_{Z,W}(z,w) = e^{-z/2} \cdot \frac{1}{2\pi(1+w^2)}$ para $z > 0, w > 0$`,
                  r`$f_{Z,W}(z,w) = \left(\frac{1}{2}e^{-z/2}\right) \cdot \frac{1}{\pi(1+w^2)}$ para $z > 0, w \in \mathbb{R}$; logo são independentes.`,
                  r`$f_{Z,W}(z,w) = \frac{1}{2\pi} e^{-z(1+w^2)/2}$, logo são dependentes.`,
                  r`$f_{Z,W}(z,w) = \frac{z}{2}e^{-z/2} \cdot \frac{1}{\pi(1+w^2)}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`O fator $2$ dos dois ramos cancela o $1/2$ do Jacobiano, deixando o produto exato das densidades marginais.`,
                  steps: [
                    r`$f_{Z,W}(z,w) = 2 \cdot \frac{1}{2\pi}e^{-z/2} \cdot \frac{1}{2(1+w^2)} = \left(\frac{1}{2}e^{-z/2}\right) \cdot \frac{1}{\pi(1+w^2)}$.`,
                    r`Como $z > 0$ e $w \in \mathbb{R}$ formam um retângulo, a fatoração prova independência.`
                  ],
                  pitfalls: r`Restringir $w > 0$ está errado porque $X$ e $Y$ podem ter sinais opostos ($W < 0$).`,
                  shortcut: r`Os $2$ ramos cancelam o $1/2$ do Jacobiano $\frac{1}{2(1+w^2)}$, deixando exatamente $\frac{1}{2}e^{-z/2}\cdot\frac{1}{\pi(1+w^2)}$.`
                }
              },
              {
                id: 'p2_cx2_s3',
                title: 'Etapa 3: Identificar as distribuições marginais',
                prompt: r`Quais são os nomes das distribuições de $Z = X^2+Y^2$ e $W = X/Y$?`,
                hints: [
                  r`Compare $\frac{1}{2}e^{-z/2}$ ($z>0$) com $\text{Exp}(\lambda)$ e $\chi^2_\nu$.`,
                  r`Compare $\frac{1}{\pi(1+w^2)}$ ($w \in \mathbb{R}$) com as distribuições contínuas clássicas.`
                ],
                options: [
                  r`$Z \sim \text{Exp}(2)$ e $W \sim t_2$`,
                  r`$Z \sim \chi^2_1$ e $W \sim N(0,1)$`,
                  r`$Z \sim \text{Exp}(1/2) \equiv \chi^2_2$ e $W \sim \text{Cauchy}(0, 1)$`,
                  r`$Z \sim \text{Gama}(2, 1/2)$ e $W \sim \text{Cauchy}(0,1)$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Reconhecemos as duas densidades clássicas diretamente pelas suas formas funcionais.`,
                  steps: [
                    r`$f_Z(z) = \frac{1}{2}e^{-z/2}$ ($z>0$) é $\text{Exp}(1/2)$, que equivale a $\chi^2_2$ (soma de quadrados de $2$ Normais padrão independentes).`,
                    r`$f_W(w) = \frac{1}{\pi(1+w^2)}$ ($w \in \mathbb{R}$) é a distribuição $\text{Cauchy}(0,1)$.`
                  ],
                  pitfalls: r`Não confunda $\text{Exp}(1/2)$ com $\text{Exp}(2)$: o parâmetro na frente do $z$ no expoente é $\lambda = 1/2$.`,
                  shortcut: r`$\frac{1}{2}e^{-z/2}$ é $\text{Exp}(1/2) \equiv \chi^2_2$, e $\frac{1}{\pi(1+w^2)}$ é a clássica $\text{Cauchy}(0,1)$!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // P3 — ESTATÍSTICAS DE ORDEM
      // =========================================================================
      {
        id: 'p3',
        title: 'Estatísticas de Ordem',
        listRef: 'Mínimo, Máximo e Conjunta',
        description: 'Construa passo a passo as distribuições do mínimo Y₁, do máximo Yₙ e da conjunta (Y₁, Yₙ), com aplicações em confiabilidade.',
        steps: [
          {
            id: 'p3_d1',
            shortTitle: 'Mínimo e Máximo',
            title: 'Degrau 1 · FDC e Densidade do Máximo Yₙ e Mínimo Y₁',
            concept: {
              body: r`<p>Para uma amostra iid $X_1, \dots, X_n$ com FDC $F(x)$ e densidade $f(x)$:</p>
              <ul>
                <li><strong>Máximo $Y_n = \max X_i$</strong>: $\{Y_n \le y\} \iff \{\text{todos } X_i \le y\}$, logo $F_{Y_n}(y) = [F(y)]^n$ e $f_{Y_n}(y) = n[F(y)]^{n-1}f(y)$.</li>
                <li><strong>Mínimo $Y_1 = \min X_i$</strong>: $\{Y_1 > y\} \iff \{\text{todos } X_i > y\}$, logo $F_{Y_1}(y) = 1 - [1-F(y)]^n$ e $f_{Y_1}(y) = n[1-F(y)]^{n-1}f(y)$.</li>
              </ul>`,
              intuition: r`Nunca use $P(Y_1 \le y)$ diretamente! Para o mínimo, passe sempre pelo complementar $P(Y_1 > y) = \prod P(X_i > y)$, porque "o menor ser maior que $y$" significa "todos serem maiores que $y$".`,
              shortcut: r`<strong>Máximo e Mínimo em 1 linha:</strong> para o máximo $Y_n$, eleve a FDC à $n$: $F_{Y_n}(y) = [F(y)]^n$. Para o mínimo $Y_1$, use a sobrevivência: $1 - F_{Y_1}(y) = [1 - F(y)]^n$!`
            },
            example: {
              title: 'Exemplo Guiado · Máximo e Mínimo na Uniforme U(0, 1)',
              body: r`<p>Sejam $X_1, X_2, X_3 \stackrel{\text{iid}}{\sim} U(0,1)$, logo $F(x) = x$ e $f(x) = 1$ em $(0,1)$.</p>
              <p><strong>Passo 1 (FDC e densidade do máximo $Y_3$):</strong> $F_{Y_3}(y) = [F(y)]^3 = y^3$ para $y \in (0,1)$, e derivando temos $f_{Y_3}(y) = 3y^2$.</p>
              <p><strong>Passo 2 (Sobrevivência e densidade do mínimo $Y_1$):</strong> $1 - F_{Y_1}(y) = [1 - F(y)]^3 = (1-y)^3$, logo $F_{Y_1}(y) = 1 - (1-y)^3$ e $f_{Y_1}(y) = 3(1-y)^2$.</p>
              <p><strong>Passo 3 (Checar médias):</strong> $E[Y_1] = \int_0^1 3y(1-y)^2\,dy = 1/4$ e $E[Y_3] = \int_0^1 3y^3\,dy = 3/4$.</p>`
            },
            fixations: [
              {
                id: 'p3_d1_f1',
                level: 1,
                source: 'Aquecimento · FDC do Máximo',
                prompt: r`Se $X_1, X_2, X_3 \stackrel{\text{iid}}{\sim} U(0, 2)$ (onde $F(x) = x/2$ em $[0,2]$), quanto vale $P(Y_3 \le 1)$, onde $Y_3 = \max(X_1, X_2, X_3)$?`,
                hints: [
                  r`$Y_3 \le 1$ ocorre se e somente se $X_1 \le 1$, $X_2 \le 1$ e $X_3 \le 1$.`
                ],
                options: [
                  r`$1/2$`,
                  r`$3/8$`,
                  r`$1/8$`,
                  r`$7/8$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A FDC do máximo é simplesmente a potência $n$ da FDC individual.`,
                  steps: [
                    r`Para cada $X_i \sim U(0,2)$, $F(1) = 1/2$.`,
                    r`Pela independência, $P(Y_3 \le 1) = [F(1)]^3 = (1/2)^3 = 1/8$.`
                  ],
                  pitfalls: r`$7/8$ seria $P(Y_3 > 1)$ (pelo menos um maior que $1$), não $P(Y_3 \le 1)$.`,
                  shortcut: r`FDC do máximo $Y_n$: eleve a FDC individual à potência $n$ — aqui $F_{Y_3}(1) = (1/2)^3 = 1/8$ em 2 segundos!`
                }
              },
              {
                id: 'p3_d1_f2',
                level: 2,
                source: 'Aplicação · Mínimo da Pareto',
                prompt: r`Se $X_1, \dots, X_n \stackrel{\text{iid}}{\sim} \text{Pareto}(1,c)$ com $F(x) = 1 - x^{-c}$ ($x \ge 1, c > 0$), qual é a distribuição do mínimo $Y_1$?`,
                hints: [
                  r`Calcule a função de sobrevivência $P(Y_1 > y) = [1 - F(y)]^n$.`,
                  r`Compare o resultado com $1 - F(y) = y^{-c}$.`
                ],
                options: [
                  r`$Y_1 \sim \text{Pareto}(1, c/n)$`,
                  r`$Y_1 \sim \text{Pareto}(1, nc)$, com $F_{Y_1}(y) = 1 - y^{-nc}$ ($y \ge 1$)`,
                  r`$Y_1 \sim \text{Pareto}(n, c)$`,
                  r`$Y_1 \sim \text{Exp}(nc)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Na Pareto, $1 - F(y)$ é uma potência simples $y^{-c}$, o que fecha perfeitamente quando elevado a $n$.`,
                  steps: [
                    r`$1 - F(y) = P(X_1 > y) = y^{-c}$ para $y \ge 1$.`,
                    r`$P(Y_1 > y) = (y^{-c})^n = y^{-nc} \implies F_{Y_1}(y) = 1 - y^{-nc}$.`,
                    r`Reconhecemos a FDC de $\text{Pareto}(1, nc)$.`
                  ],
                  pitfalls: r`Tentar fazer $[F(y)]^n = (1-y^{-c})^n$ dá a distribuição do <em>máximo</em> $Y_n$, que não é Pareto.`,
                  shortcut: r`Na Pareto($1,c$), $1 - F(x) = x^{-c}$; para o mínimo $Y_1$, basta multiplicar o expoente por $n$: $1 - F_{Y_1}(y) = y^{-nc}$!`
                }
              }
            ]
          },
          {
            id: 'p3_d2',
            shortTitle: 'Sistema em Série',
            title: 'Degrau 2 · Mínimo de Exponenciais e Sistemas em Série',
            concept: {
              body: r`<p>Um resultado central em confiabilidade: se $X_1, \dots, X_n$ são independentes com $X_i \sim \text{Exp}(\lambda_i)$, então o mínimo $Y_1 = \min X_i$ satisfaz:</p>
              $$P(Y_1 > t) = \prod_{i=1}^n e^{-\lambda_i t} = e^{-(\lambda_1 + \dots + \lambda_n)t} \implies Y_1 \sim \text{Exp}(\lambda_1 + \dots + \lambda_n).$$`,
              intuition: r`Em um sistema em <strong>série</strong> (funciona somente enquanto todos os componentes funcionam), a taxa de falha total é a soma das taxas individuais — por isso a vida média diminui!`,
              shortcut: r`<strong>Mínimo de Exponenciais / Série:</strong> se $X_i \sim \text{Exp}(\lambda_i)$ são independentes, o mínimo $Y_1 = \min X_i$ é $\text{Exp}(\sum \lambda_i)$ com média $1/\sum \lambda_i$. Em $n$ iid $\text{Exp}(\lambda)$, a taxa vira $n\lambda$!`
            },
            example: {
              title: 'Exemplo Guiado · Sistema em Série com Exponenciais',
              body: r`<p>Um equipamento tem dois módulos independentes em série com tempos de falha $X_1 \sim \text{Exp}(0{,}2)$ e $X_2 \sim \text{Exp}(0{,}3)$.</p>
              <p><strong>Passo 1 (Evento de sobrevivência):</strong> O sistema funciona até o instante $t$ se ambos funcionarem: $\{T > t\} = \{X_1 > t\} \cap \{X_2 > t\}$.</p>
              <p><strong>Passo 2 (Multiplicar por independência):</strong> $P(T > t) = e^{-0{,}2 t} \cdot e^{-0{,}3 t} = e^{-0{,}5 t}$ para $t > 0$.</p>
              <p><strong>Passo 3 (Identificar modelo e média):</strong> Logo $T \sim \text{Exp}(0{,}5)$, e o tempo médio até a primeira falha é $E[T] = \frac{1}{0{,}5} = 2$ unidades de tempo.</p>`
            },
            fixations: [
              {
                id: 'p3_d2_f1',
                level: 1,
                source: 'Aquecimento · Taxa do Mínimo',
                prompt: r`Se $X_1 \sim \text{Exp}(2)$ e $X_2 \sim \text{Exp}(5)$ são independentes, qual é a distribuição de $Y = \min(X_1, X_2)$ e sua média $E[Y]$?`,
                hints: [
                  r`Some as taxas $\lambda_1 + \lambda_2$ e lembre que a média da $\text{Exp}(\lambda)$ é $1/\lambda$.`
                ],
                options: [
                  r`$Y \sim \text{Exp}(7)$ com $E[Y] = 1/7$`,
                  r`$Y \sim \text{Exp}(3{,}5)$ com $E[Y] = 2/7$`,
                  r`$Y \sim \text{Exp}(10)$ com $E[Y] = 1/10$`,
                  r`$Y \sim \text{Gama}(2, 7)$ com $E[Y] = 2/7$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`O mínimo de exponenciais independentes permanece exponencial com taxa igual à soma das taxas.`,
                  steps: [
                    r`<strong>Passo 1 (Sobrevivência do mínimo):</strong> Para $y > 0$, $\{Y > y\} = \{\min(X_1, X_2) > y\} \iff \{X_1 > y \text{ e } X_2 > y\}$.`,
                    r`<strong>Passo 2 (Multiplicar por independência):</strong> $P(Y > y) = P(X_1 > y)P(X_2 > y) = e^{-2y}\cdot e^{-5y} = e^{-(2+5)y} = e^{-7y}$.`,
                    r`<strong>Passo 3 (Identificar modelo e média):</strong> Logo $Y \sim \text{Exp}(7)$, cuja média é $E[Y] = \frac{1}{7}$.`
                  ],
                  pitfalls: r`Não confunda $E[\min(X_1,X_2)]$ com $\min(E[X_1], E[X_2]) = 1/5$ — o mínimo aleatório tem média menor que ambos os componentes.`,
                  shortcut: r`Mínimo de Exponenciais independentes soma as taxas: $\min(\text{Exp}(2), \text{Exp}(5)) \sim \text{Exp}(7)$, com média $1/7$!`
                }
              },
              {
                id: 'p3_d2_f2',
                level: 2,
                source: 'Aplicação · Baterias em Série',
                prompt: r`Duas baterias com tempos de vida iid $\text{Exp}(\lambda)$ estão ligadas em série (o sistema funciona se e somente se ambas estão funcionando). Se $\lambda = 1/3$, qual é $P(T > t)$ e o tempo de vida esperado $E[T]$?`,
                hints: [
                  r`O sistema funciona por mais de $t$ horas sse ambas as baterias duram mais de $t$ horas.`,
                  r`Use $\lambda_1 = \lambda_2 = 1/3$ para achar a taxa de $T = \min(X_1, X_2)$.`
                ],
                options: [
                  r`$P(T > t) = e^{-t/3}$ e $E[T] = 3$ horas`,
                  r`$P(T > t) = 1 - (1 - e^{-t/3})^2$ e $E[T] = 4{,}5$ horas`,
                  r`$P(T > t) = e^{-t/6}$ e $E[T] = 6$ horas`,
                  r`$P(T > t) = e^{-2t/3}$ e $E[T] = 3/2 = 1{,}5$ horas`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Ligação em série corresponde ao mínimo dos tempos de vida, cuja taxa é $2\lambda$.`,
                  steps: [
                    r`Taxa resultante: $\lambda + \lambda = 2\lambda = 2/3$, logo $T \sim \text{Exp}(2/3)$.`,
                    r`Sobrevivência: $P(T > t) = e^{-2t/3}$ ($t > 0$).`,
                    r`Vida esperada: $E[T] = \frac{1}{2/3} = 1{,}5$ horas.`
                  ],
                  pitfalls: r`$1 - (1 - e^{-t/3})^2$ seria para baterias em <strong>paralelo</strong> (basta uma funcionar).`,
                  shortcut: r`Sistema em série = mínimo dos tempos de vida! Duas $\text{Exp}(1/3)$ em série viram $\text{Exp}(2/3)$, com média $3/2 = 1{,}5$.`
                }
              }
            ]
          },
          {
            id: 'p3_d3',
            shortTitle: 'Conjunta (Y₁, Yₙ)',
            title: 'Degrau 3 · Densidade Conjunta do Mínimo e do Máximo',
            concept: {
              body: r`<p>Para $y_1 < y_n$, a densidade conjunta de $(Y_1, Y_n)$ em uma amostra iid de tamanho $n$ é:</p>
              $$f_{Y_1, Y_n}(y_1, y_n) = n(n-1)\, [F(y_n) - F(y_1)]^{n-2}\, f(y_1) f(y_n).$$`,
              intuition: r`Leitura combinatória da fórmula: $n$ escolhas para quem é o mínimo ($f(y_1)$), $(n-1)$ escolhas para quem é o máximo ($f(y_n)$), e as outras $n-2$ observações devem cair no intervalo $[y_1, y_n]$, cada uma com probabilidade $F(y_n)-F(y_1)$.`,
              shortcut: r`<strong>Conjunta de $(Y_1, Y_n)$ sem decorar:</strong> $1$ obs. em $y_1$, $1$ obs. em $y_n$, e as outras $n-2$ presas no meio $[y_1, y_n]$ $\implies n(n-1)[F(y_n)-F(y_1)]^{n-2}f(y_1)f(y_n)$ para $y_1 < y_n$!`
            },
            example: {
              title: 'Exemplo Guiado · Conjunta de (Y₁, Y₃) na U(0, 1)',
              body: r`<p>Para $X_1, X_2, X_3 \stackrel{\text{iid}}{\sim} U(0,1)$ ($n = 3$, $F(x)=x$, $f(x)=1$), ache $f_{Y_1, Y_3}(y_1, y_3)$.</p>
              <p><strong>Passo 1 (Identificar o expoente $n - 2$):</strong> Como $n = 3$, resta apenas $3 - 2 = 1$ observação entre $y_1$ e $y_3$.</p>
              <p><strong>Passo 2 (Substituir na fórmula geral):</strong> $f_{Y_1, Y_3}(y_1, y_3) = 3\cdot 2\,[F(y_3) - F(y_1)]^{1}\,f(y_1)f(y_3) = 6(y_3 - y_1)$ para $0 < y_1 < y_3 < 1$.</p>
              <p><strong>Passo 3 (Checar normalização):</strong> $\int_0^1 \int_{y_1}^1 6(y_3 - y_1)\,dy_3\,dy_1 = \int_0^1 3(1-y_1)^2\,dy_1 = 1$.</p>`
            },
            fixations: [
              {
                id: 'p3_d3_f1',
                level: 1,
                source: 'Aquecimento · Estrutura da Conjunta',
                prompt: r`Na fórmula de $f_{Y_1, Y_n}(y_1, y_n)$ para $y_1 < y_n$, qual é o expoente de $[F(y_n) - F(y_1)]$ quando temos uma amostra de tamanho $n = 5$?`,
                hints: [
                  r`Quantas observações sobram além do mínimo e do máximo?`
                ],
                options: [
                  r`$5$`,
                  r`$4$`,
                  r`$3$`,
                  r`$2$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como duas observações ocupam as posições $Y_1$ e $Y_5$, as outras $n-2$ precisam ficar entre $y_1$ e $y_5$.`,
                  steps: [
                    r`<strong>Passo 1 (Contar as posições fixadas):</strong> Na fórmula da conjunta $(Y_1, Y_n)$, uma observação assume o mínimo $y_1$ e outra assume o máximo $y_n$.`,
                    r`<strong>Passo 2 (Calcular $n - 2$):</strong> As restantes $n - 2$ observações precisam cair no intervalo $(y_1, y_n)$, cada uma com probabilidade $[F(y_n) - F(y_1)]$. Para $n = 5$, o expoente é $5 - 2 = 3$.`,
                    r`<strong>Passo 3 (Fórmula resultante):</strong> $f_{Y_1, Y_5}(y_1, y_5) = 5\cdot 4\,[F(y_5) - F(y_1)]^3 f(y_1)f(y_5) = 20\,[F(y_5)-F(y_1)]^3 f(y_1)f(y_5)$.`
                  ],
                  pitfalls: r`Usar $n-1 = 4$ confundiria a conjunta com a fórmula marginal de $Y_1$ ou $Y_n$.`,
                  shortcut: r`Em $f_{Y_1, Y_n}(y_1, y_n)$, o expoente de $[F(y_n)-F(y_1)]$ é sempre $n - 2$ (as $n-2$ observações do meio)!`
                }
              },
              {
                id: 'p3_d3_f2',
                level: 2,
                source: 'Aplicação · Amplitude na Uniforme',
                prompt: r`Para $X_1, X_2, X_3 \stackrel{\text{iid}}{\sim} U(0,1)$, temos $f_{Y_1, Y_3}(y_1, y_3) = 6(y_3 - y_1)$ para $0 < y_1 < y_3 < 1$. Seja a amplitude $R = Y_3 - Y_1$. Sabendo que $E[Y_1] = 1/4$ e $E[Y_3] = 3/4$, quanto vale $E[R]$?`,
                hints: [
                  r`Use simplesmente a linearidade da esperança: $E[Y_3 - Y_1] = E[Y_3] - E[Y_1]$.`
                ],
                options: [
                  r`$E[R] = 1/2$`,
                  r`$E[R] = 1/4$`,
                  r`$E[R] = 3/4$`,
                  r`$E[R] = 1$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A esperança da diferença é sempre a diferença das esperanças, mesmo que $Y_1$ e $Y_3$ sejam dependentes!`,
                  steps: [
                    r`Para $U(0,1)$ com $n=3$: $E[Y_1] = \frac{1}{n+1} = \frac{1}{4}$ e $E[Y_3] = \frac{n}{n+1} = \frac{3}{4}$.`,
                    r`$E[R] = E[Y_3] - E[Y_1] = \frac{3}{4} - \frac{1}{4} = \frac{1}{2}$.`
                  ],
                  pitfalls: r`Não confunda esperança (linearidade vale sempre) com variância (onde dependência exige covariância).`,
                  shortcut: r`Linearidade da esperança sempre vale mesmo com dependência: $E[Y_3 - Y_1] = E[Y_3] - E[Y_1] = 3/4 - 1/4 = 1/2$ direto!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p3_cx1',
            title: 'Conjunta de (Y₁, Yₙ) na Uniforme e Covariância',
            represents: 'Arquétipo: Densidade conjunta de extremos e covariância',
            statement: r`Sejam $Y_1$ e $Y_n$ o mínimo e o máximo de uma amostra aleatória $X_1, \dots, X_n \stackrel{\text{iid}}{\sim} U(a,b)$.`,
            checkpoints: [
              {
                id: 'p3_cx1_s1',
                title: 'Etapa 1: Densidade conjunta para n geral',
                prompt: r`Aplicando a fórmula da conjunta $(Y_1, Y_n)$ para $U(a,b)$ (onde $f(x)=\frac{1}{b-a}$ e $F(x)=\frac{x-a}{b-a}$), o que obtemos para $a < y_1 < y_n < b$?`,
                hints: [
                  r`Substitua $F(y_n) - F(y_1) = \frac{y_n - y_1}{b-a}$.`,
                  r`Multiplique por $f(y_1)f(y_n) = \frac{1}{(b-a)^2}$.`,
                  r`Junte $(b-a)^{n-2} \cdot (b-a)^2 = (b-a)^n$ no denominador.`
                ],
                options: [
                  r`$f(y_1, y_n) = \frac{n}{(b-a)^n}(y_n - y_1)^{n-1}$`,
                  r`$f(y_1, y_n) = \frac{n(n-1)}{(b-a)^{n-2}}(y_n - y_1)^n$`,
                  r`$f(y_1, y_n) = \frac{n(n-1)}{(b-a)^n}(y_n - y_1)^{n-2}$ para $a < y_1 < y_n < b$`,
                  r`$f(y_1, y_n) = \frac{6}{(b-a)^2}(y_n - y_1)^{n-2}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Substituímos $F$ e $f$ da Uniforme na fórmula geral da conjunta $(Y_1, Y_n)$ e agrupamos as potências de $(b-a)$.`,
                  steps: [
                    r`$F(y_n) - F(y_1) = \frac{y_n - a}{b-a} - \frac{y_1 - a}{b-a} = \frac{y_n - y_1}{b-a}$.`,
                    r`$f(y_1, y_n) = n(n-1)\left(\frac{y_n - y_1}{b-a}\right)^{n-2}\frac{1}{(b-a)^2} = \frac{n(n-1)}{(b-a)^n}(y_n - y_1)^{n-2}$ (para $n=3$, dá $\frac{6}{(b-a)^3}(y_3-y_1)$).`
                  ],
                  pitfalls: r`Esquecer os dois fatores $(b-a)$ vindos de $f(y_1)f(y_n)$ deixa o expoente errado em $(b-a)^{n-2}$.`,
                  shortcut: r`Na $U(a,b)$, $f(x) = \frac{1}{b-a}$ aparece $2$ vezes e $F(y_n)-F(y_1) = \frac{y_n-y_1}{b-a}$ aparece $n-2$ vezes, somando $(b-a)^n$ no denominador!`
                }
              },
              {
                id: 'p3_cx1_s2',
                title: 'Etapa 2: Esperanças marginais em U(0,1)',
                prompt: r`Para o caso $U(0,1)$, usando $f_{Y_1}(y) = n(1-y)^{n-1}$ e $f_{Y_n}(y) = n y^{n-1}$, quanto valem $E[Y_1]$ e $E[Y_n]$?`,
                hints: [
                  r`Com $X=x$ fixo, $Y$ varia uniformemente no intervalo simétrico $(-x, x)$.`,
                  r`Divida $f(x,y) = 1$ por $f_X(x) = 2x$: dá $\frac{1}{2x}$, independente de $y$!`
                ],
                options: [
                  r`$E[Y_1] = \frac{1}{n}$ e $E[Y_n] = \frac{n-1}{n}$`,
                  r`$E[Y_1] = \frac{1}{n+2}$ e $E[Y_n] = \frac{n+1}{n+2}$`,
                  r`$E[Y_1] = \frac{1}{2}$ e $E[Y_n] = \frac{1}{2}$`,
                  r`$E[Y_1] = \frac{1}{n+1}$ e $E[Y_n] = \frac{n}{n+1}$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`As estatísticas de ordem da $U(0,1)$ dividem o intervalo $[0,1]$ em $n+1$ partes de igual comprimento esperado $\frac{1}{n+1}$.`,
                  steps: [
                    r`$E[Y_n] = \int_0^1 n y^n\,dy = \left[\frac{n y^{n+1}}{n+1}\right]_0^1 = \frac{n}{n+1}$.`,
                    r`Por simetria ($1 - X_i \sim U(0,1)$), $E[Y_1] = 1 - E[Y_n] = \frac{1}{n+1}$.`
                  ],
                  pitfalls: r`Confundir o denominador $n+1$ com $n$ daria $E[Y_n] = 1$, o que é impossível para $Y_n < 1$ quase certamente.`,
                  shortcut: r`Regra de ouro da $U(0,1)$: as $n$ estatísticas de ordem dividem $[0,1]$ em $n+1$ fatias iguais, logo $E[Y_k] = \frac{k}{n+1}$ ($Y_1 \to \frac{1}{n+1}$, $Y_n \to \frac{n}{n+1}$).`
                }
              },
              {
                id: 'p3_cx1_s3',
                title: 'Etapa 3: Calcular E[Y₁ Yₙ] e Cov(Y₁, Yₙ)',
                prompt: r`Integrando com a substituição $u = y_n - y_1$, obtemos $E[Y_1 Y_n] = \frac{1}{n+2}$. Subtraindo $E[Y_1]E[Y_n]$, quanto vale $\text{Cov}(Y_1, Y_n)$?`,
                hints: [
                  r`Para achar $f_Y(y)$, trace uma fatia <strong>horizontal</strong> na região $-x < y < x$ ($0 < x < 1$).`,
                  r`A condição $-x < y < x$ equivale a $x > |y|$! Logo $x$ varia de $|y|$ até $1$.`
                ],
                options: [
                  r`$\text{Cov}(Y_1, Y_n) = \frac{1}{n+2} - \frac{n}{(n+1)^2} = \frac{1}{(n+1)^2(n+2)}$`,
                  r`$\text{Cov}(Y_1, Y_n) = \frac{n}{(n+1)(n+2)} - \frac{n}{(n+1)^2}$`,
                  r`$\text{Cov}(Y_1, Y_n) = 0$ porque máximo e mínimo são independentes`,
                  r`$\text{Cov}(Y_1, Y_n) = -\frac{1}{(n+1)^2(n+2)}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Aplicamos a definição $\text{Cov}(Y_1, Y_n) = E[Y_1 Y_n] - E[Y_1]E[Y_n]$ e simplificamos as frações algébricas.`,
                  steps: [
                    r`Com $u = y_n - y_1$: $\int_0^{y_n}(y_n-u)u^{n-2}\,du = \frac{y_n^n}{n(n-1)}$, donde $E[Y_1Y_n] = \int_0^1 y_n^{n+1}\,dy_n = \frac{1}{n+2}$.`,
                    r`Subtraindo $E[Y_1]E[Y_n] = \frac{n}{(n+1)^2}$: $\frac{(n+1)^2 - n(n+2)}{(n+1)^2(n+2)} = \frac{n^2+2n+1 - n^2-2n}{(n+1)^2(n+2)} = \frac{1}{(n+1)^2(n+2)} > 0$.`
                  ],
                  pitfalls: r`A covariância é positiva (embora vá a $0$ como $O(1/n^3)$): se o mínimo $Y_1$ cresce, ele empurra o máximo $Y_n$ para cima (já que $Y_n > Y_1$).`,
                  shortcut: r`$\text{Cov}(Y_1, Y_n) = E[Y_1 Y_n] - E[Y_1]E[Y_n] > 0$: quando o mínimo sobe, ele empurra o máximo para cima!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // P4 — CONDICIONAL, TORRE, EVA E COVARIÂNCIA
      // =========================================================================
      {
        id: 'p4',
        title: 'Condicional, Lei da Torre, EVA e Covariância',
        listRef: 'Condicional, Torre e EVA',
        description: 'Identifique modelos condicionais, domine o afinamento de Poisson e aplique Torre e EVA em experimentos em duas etapas.',
        steps: [
          {
            id: 'p4_d1',
            shortTitle: 'Condicional f(y|x)',
            title: 'Degrau 1 · Distribuição Condicional e Reconhecimento de Modelos',
            concept: {
              body: r`<p>Definimos $f(y|x) = \frac{f(x,y)}{f_X(x)}$ (para $f_X(x) > 0$). Ao fixar $x$, olhe <strong>apenas</strong> para os termos que dependem de $y$ e para os novos limites de $y$: você quase sempre reconhece um modelo conhecido sem precisar decorar fórmulas extras.</p>`,
              intuition: r`Fixar $X=x$ transforma $x$ em uma constante numérica qualquer. Tudo que só depende de $x$ faz parte da constante normalizadora da condicional!`,
              shortcut: r`<strong>Condicional em 1 olho:</strong> ao fixar $x$ em $f(y|x) = f(x,y)/f_X(x)$, trate $x$ como constante! Tudo que só tem $x$ cancela ou vira constante normalizadora de $y$ nos limites do suporte.`
            },
            example: {
              title: 'Exemplo Guiado · Condicional Contínua em Triângulo',
              body: r`<p>Seja $(X,Y)$ uniforme no triângulo $0 < y < x < 1$ ($f(x,y) = 2$).</p>
              <p><strong>Passo 1 (Marginal de $X$):</strong> Para $x \in (0,1)$ fixo, $y$ varia de $0$ até $x$, logo $f_X(x) = \int_0^x 2\,dy = 2x$.</p>
              <p><strong>Passo 2 (Dividir conjunta pela marginal):</strong> $f_{Y|X}(y \mid x) = \frac{f(x,y)}{f_X(x)} = \frac{2}{2x} = \frac{1}{x}$ para $0 < y < x$.</p>
              <p><strong>Passo 3 (Reconhecer):</strong> Como não depende de $y$, $Y \mid X=x \sim U(0, x)$ (logo $E[Y \mid X=x] = x/2$).</p>`
            },
            fixations: [
              {
                id: 'p4_d1_f1',
                level: 1,
                source: 'Aquecimento · Condicional Uniforme',
                prompt: r`Para $f(x,y) = \frac{1}{x}$ em $0 \le y \le x \le 1$ (e $f_X(x) = 1$ em $(0,1)$), qual é a condicional $f(y|x)$ e que distribuição ela representa?`,
                hints: [
                  r`Divida $f(x,y)$ por $f_X(x)$ e observe o intervalo em que $y$ varia quando $x$ está fixo.`
                ],
                options: [
                  r`$f(y|x) = \frac{1}{x}$ para $0 \le y \le x$: é $U(0, x)$`,
                  r`$f(y|x) = 1$ para $0 \le y \le 1$: é $U(0, 1)$`,
                  r`$f(y|x) = \frac{1}{1-x}$ para $x \le y \le 1$: é $U(x, 1)$`,
                  r`$f(y|x) = \frac{y}{x}$ para $0 \le y \le x$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como $f_X(x) = 1$, $f(y|x)$ tem a mesma fórmula de $f(x,y)$, mas agora vista como função de $y \in [0, x]$.`,
                  steps: [
                    r`$f_X(x) = \int_0^x \frac{1}{x}\,dy = 1$ para $0 < x \le 1$.`,
                    r`$f(y|x) = \frac{1/x}{1} = \frac{1}{x}$ para $0 \le y \le x$, que é a densidade de $U(0,x)$.`
                  ],
                  pitfalls: r`Não diga $U(0,1)$! O limite superior de $y$ é $x$, então a distribuição condicional muda conforme $x$.`,
                  shortcut: r`Se $f(y|x) = 1/x$ em $0 \le y \le x$, é constante em $y$ no intervalo $[0,x]$, logo $Y \mid X=x \sim U(0,x)$ na hora!`
                }
              },
              {
                id: 'p4_d1_f2',
                level: 2,
                source: 'Aplicação · Exponencial Deslocada',
                prompt: r`Considere $f(x,y) = \lambda^2 e^{-\lambda y}$ para $0 \le x \le y$. Sabendo que $f_X(x) = \lambda e^{-\lambda x}$ ($x \ge 0$), qual é $f(y|x)$?`,
                hints: [
                  r`Divida $\lambda^2 e^{-\lambda y}$ por $\lambda e^{-\lambda x}$ e simplifique as potências de $e$.`,
                  r`Preste atenção ao suporte de $y$ dado $x$: $y \ge x$.`
                ],
                options: [
                  r`$f(y|x) = \lambda e^{-\lambda y}$ para $y \ge 0$ ($Y$ independe de $X$)`,
                  r`$f(y|x) = \lambda e^{-\lambda(y-x)}$ para $y \ge x$: Exponencial($\lambda$) deslocada para $x$`,
                  r`$f(y|x) = \frac{1}{x}$ para $0 \le y \le x$`,
                  r`$f(y|x) = \lambda^2 y e^{-\lambda y}$ para $y \ge 0$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Dividimos a conjunta pela marginal e mantemos a desigualdade $y \ge x$ que define o suporte condicional.`,
                  steps: [
                    r`<strong>Passo 1 (Dividir pela marginal):</strong> Para $0 \le x \le y$, fazemos $f(y|x) = \frac{f(x,y)}{f_X(x)} = \frac{\lambda^2 e^{-\lambda y}}{\lambda e^{-\lambda x}}$.`,
                    r`<strong>Passo 2 (Simplificar o expoente):</strong> Cancelando um $\lambda$ e usando $e^{-\lambda y}/e^{-\lambda x} = e^{-\lambda(y-x)}$, obtemos $f(y|x) = \lambda e^{-\lambda(y-x)}$ para $y \ge x$.`,
                    r`<strong>Passo 3 (Interpretação):</strong> Isso significa que $Y - x \mid (X=x) \sim \text{Exp}(\lambda)$ — é a Exponencial($\lambda$) deslocada a partir de $x$.`
                  ],
                  pitfalls: r`Escrever $y \ge 0$ em vez de $y \ge x$ faria a integral em $y$ dar $e^{\lambda x} > 1$.`,
                  shortcut: r`Em $f(x,y) = \lambda^2 e^{-\lambda y}$ ($0 \le x \le y$), dividir por $\lambda e^{-\lambda x}$ dá $\lambda e^{-\lambda(y-x)}$: falta de memória da Exponencial!`
                }
              }
            ]
          },
          {
            id: 'p4_d2',
            shortTitle: '2 Etapas e Afinamento',
            title: 'Degrau 2 · Afinamento de Poisson e Condicionais Discretas',
            concept: {
              body: r`<p>Em modelos hierárquicos discretos:</p>
              <ul>
                <li><strong>Afinamento de Poisson</strong>: se $Y \sim \text{Poisson}(\lambda)$ e cada evento é mantido independentemente com probabilidade $p$ ($X|Y=n \sim \text{Bin}(n,p)$), então $X \sim \text{Poisson}(\lambda p)$!</li>
                <li><strong>Condicional dada a soma</strong>: se $X_1, X_2 \stackrel{\text{iid}}{\sim} \text{Geo}(p)$ em $\{0,1,\dots\}$, então $X_1 \mid (X_1+X_2=k) \sim \text{Uniforme Discreta em } \{0,\dots,k\}$.</li>
              </ul>`,
              intuition: r`No afinamento de Poisson, o total aleatório $Y$ de ocorrências é filtrado por moedas independentes de probabilidade $p$, produzindo um novo processo de Poisson de taxa $\lambda p$.`,
              shortcut: r`<strong>Afinamento de Poisson:</strong> $Y \sim \text{Poisson}(\lambda)$ filtrado com probabilidade $p$ gera $X \sim \text{Poisson}(\lambda p)$ e $Y - X \sim \text{Poisson}(\lambda(1-p))$ <strong>independentes</strong>!`
            },
            visualizer: { type: 'region2d', preset: 'q9_l2' },
            example: {
              title: 'Exemplo Guiado · Condicional da Soma de Geométricas',
              body: r`<p>Para $X_1, X_2 \stackrel{\text{iid}}{\sim} \text{Geo}(p)$ em $\{0,1,\dots\}$: $P(X_1=j, X_1+X_2=k) = p(1-p)^j \cdot p(1-p)^{k-j} = p^2(1-p)^k$.</p>
              <p>Como esse produto NÃO depende de $j$, todos os $k+1$ valores $j \in \{0,\dots,k\}$ são igualmente prováveis, dando probabilidade $\frac{1}{k+1}$!</p>`
            },
            fixations: [
              {
                id: 'p4_d2_f1',
                level: 1,
                source: 'Aquecimento · Afinamento de Poisson',
                prompt: r`Em um bolo inglês, o número de passas é $Y \sim \text{Poisson}(60)$ e cada passa vai para a sua fatia com probabilidade $1/2$ (moeda honesta). Qual é a distribuição e a esperança do número $X$ de passas na sua fatia?`,
                hints: [
                  r`Use a regra do afinamento de Poisson: $X \sim \text{Poisson}(\lambda p)$.`
                ],
                options: [
                  r`$X \sim \text{Bin}(60, 1/2)$, com $E[X] = 30$`,
                  r`$X \sim \text{Poisson}(60)$, com $E[X] = 60$`,
                  r`$X \sim \text{Poisson}(30)$, com $E[X] = 30$`,
                  r`$X \sim \text{Poisson}(120)$, com $E[X] = 120$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como o total $Y$ não é fixo em $60$ (é aleatório $\text{Poisson}(60)$), $X$ não é Binomial — $X$ segue outra Poisson com taxa multiplicada por $p$.`,
                  steps: [
                    r`<strong>Passo 1 (Identificar parâmetros do afinamento):</strong> O total de passas é aleatório $Y \sim \text{Poisson}(\lambda = 60)$, e cada passa vai para a sua fatia com probabilidade $p = 1/2$.`,
                    r`<strong>Passo 2 (Aplicar o Afinamento de Poisson):</strong> Pelo teorema do afinamento, o número $X$ de passas na fatia segue $X \sim \text{Poisson}(\lambda p) = \text{Poisson}(60 \cdot 1/2) = \text{Poisson}(30)$.`,
                    r`<strong>Passo 3 (Esperança):</strong> Como a média da Poisson é o próprio parâmetro, $E[X] = 30$ passas.`
                  ],
                  pitfalls: r`Marcar $\text{Bin}(60, 1/2)$ confunde a média $\lambda=60$ com um número fixo $n=60$ de passas.`,
                  shortcut: r`Afinamento de Poisson: $Y \sim \text{Poisson}(60)$ com seleção $p=1/2 \implies X \sim \text{Poisson}(30)$ direto, sem somatório!`
                }
              },
              {
                id: 'p4_d2_f2',
                level: 2,
                source: 'Aplicação · Soma de Geométricas',
                prompt: r`Se $X_1, X_2 \stackrel{\text{iid}}{\sim} \text{Geo}(p)$ em $\{0,1,2,\dots\}$, qual é a distribuição condicional de $X_1$ dado $X_1 + X_2 = k$ (e quanto vale $E[X_1 \mid X_1 + X_2 = k]$)?`,
                hints: [
                  r`Escreva $P(X_1 = j \mid X_1+X_2 = k) = \frac{P(X_1=j)P(X_2=k-j)}{P(X_1+X_2=k)}$.`,
                  r`Note que $j$ desaparece no numerador: $(1-p)^j(1-p)^{k-j} = (1-p)^k$.`
                ],
                options: [
                  r`$\text{Bin}(k, p)$, com esperança $kp$`,
                  r`$\text{Bin}(k, 1-p)$, com esperança $k(1-p)$`,
                  r`$\text{Geo}(p)$ truncada em $k$`,
                  r`Uniforme Discreta em $\{0, 1, \dots, k\}$ (prob. $\frac{1}{k+1}$), com esperança $k/2$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A probabilidade conjunta de $(X_1=j, X_2=k-j)$ depende apenas da soma $k$ e não de $j$, tornando todos os valores de $j \in \{0,\dots,k\}$ equiprováveis.`,
                  steps: [
                    r`$P(X_1=j, X_1+X_2=k) = p(1-p)^j \cdot p(1-p)^{k-j} = p^2(1-p)^k$ para $j=0,\dots,k$.`,
                    r`Somando nos $k+1$ valores possíveis, $P(X_1+X_2=k) = (k+1)p^2(1-p)^k$.`,
                    r`Dividindo, $P(X_1=j \mid X_1+X_2=k) = \frac{1}{k+1}$, logo $E[X_1 \mid X_1+X_2=k] = \frac{k}{2}$.`
                  ],
                  pitfalls: r`Contar de $1$ a $k$ em vez de $0$ a $k$ daria $1/k$ em vez de $1/(k+1)$ — sempre cheque o suporte $\{0,1,\dots\}$.`,
                  shortcut: r`Duas Geométricas($p$) iid condicionadas na soma $X_1+X_2 = k$: a conjunta não depende de $X_1$, logo $X_1 \mid (X_1+X_2=k)$ é Uniforme em $\{0,\dots,k\}$!`
                }
              }
            ]
          },
          {
            id: 'p4_d3',
            shortTitle: 'Torre, EVA e Cov',
            title: 'Degrau 3 · Lei da Esperança Iterada (Torre), EVA e Correlação',
            concept: {
              body: r`<p>Duas identidades fundamentais para variáveis ligadas por condicionamento:</p>
              $$E[Y] = E\big[E[Y|X]\big] \qquad \text{e} \qquad \text{Var}(Y) = E\big[\text{Var}(Y|X)\big] + \text{Var}\big(E[Y|X]\big).$$
              <p>E para qualquer par com relação linear exata $\text{Var}(aX+bY) = 0$, a correlação assume o extremo $|\rho_{X,Y}| = 1$.</p>`,
              intuition: r`Na <strong>Fórmula EVA</strong>, a variância total é a média das variâncias internas ($E[\text{Var}]$) mais a variância entre as médias condicionais ($\text{Var}(E)$).`,
              shortcut: r`<strong>Torre & EVA em modelos de 2 etapas:</strong> $E[Y] = E[E[Y|X]]$ e $\text{Var}(Y) = E[\text{Var}(Y|X)] + \text{Var}(E[Y|X])$. Em $U(0, X)$, já use $E[Y|X] = X/2$ e $\text{Var}(Y|X) = X^2/12$ direto!`
            },
            example: {
              title: 'Exemplo Guiado · Combinação Linear na Normal Bivariada',
              body: r`<p>Seja $(X, Y)$ Normal Bivariada com $\mu_X=1, \mu_Y=2, \sigma_X^2=4, \sigma_Y^2=9$ e $\text{Cov}(X,Y) = 3$. Qual a distribuição de $W = X - Y$?</p>
              <p><strong>Passo 1 (Média):</strong> $E[W] = E[X] - E[Y] = 1 - 2 = -1$.</p>
              <p><strong>Passo 2 (Variância — atenção ao $-2\,\text{Cov}$!):</strong> $\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y) - 2\,\text{Cov}(X,Y) = 4 + 9 - 2(3) = 7$.</p>
              <p><strong>Passo 3 (Normalidade conjunta):</strong> Como $(X,Y)$ é Normal Bivariada, $W \sim N(-1,\; 7)$.</p>`
            },
            fixations: [
              {
                id: 'p4_d3_f1',
                level: 1,
                source: 'Aquecimento · Correlação Extrema',
                prompt: r`Se duas variáveis aleatórias $X$ e $Y$ (com variâncias positivas) satisfazem $\text{Var}(X + Y) = 0$, quanto vale o coeficiente de correlação $\rho_{X,Y}$?`,
                hints: [
                  r`Se $\text{Var}(X+Y) = 0$, então $X + Y = c$ (constante) quase certamente.`
                ],
                options: [
                  r`$\rho_{X,Y} = -1$`,
                  r`$\rho_{X,Y} = 0$`,
                  r`$\rho_{X,Y} = +1$`,
                  r`Não é possível determinar sem as médias`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Variância nula significa variável constante; logo $Y = -X + c$ é uma reta perfeita com inclinação negativa.`,
                  steps: [
                    r`<strong>Passo 1 (Variância zero = constante q.c.):</strong> Se $\text{Var}(X + Y) = 0$, então $X + Y = c$ quase certamente, isto é, $Y = -X + c$.`,
                    r`<strong>Passo 2 (Sinal da correlação linear):</strong> Como $Y = aX + c$ é uma relação linear perfeita com inclinação negativa ($a = -1 < 0$), o coeficiente de correlação é $\rho_{X,Y} = -1$.`
                  ],
                  pitfalls: r`Não confunda $\text{Var}(X+Y)=0$ (relação negativa perfeita, $\rho=-1$) com $\text{Var}(X-Y)=0$ ($\rho=+1$).`,
                  shortcut: r`$\text{Var}(X+Y) = 0 \implies Y = -X + c$ (reta decrescente perfeita) $\implies \rho_{X,Y} = -1$ imediato!`
                }
              },
              {
                id: 'p4_d3_f2',
                level: 2,
                source: 'Aplicação · Torre com Esperança Linear',
                prompt: r`Seja $Y \sim N(0, 4)$ e seja $X$ tal que $E[X|Y] = aY + b$. Se $E[X] = 1$ e $E[XY] = 2$, quanto valem $a$ e $b$?`,
                hints: [
                  r`Aplique a Lei da Torre em $E[X] = E[E[X|Y]]$ para achar $b$.`,
                  r`Depois aplique $E[XY] = E[Y \cdot E[X|Y]]$ usando $E[Y^2] = \text{Var}(Y) = 4$.`
                ],
                options: [
                  r`$b = 1$ e $a = 2$`,
                  r`$b = 1$ e $a = 1/2$`,
                  r`$b = 0$ e $a = 1/2$`,
                  r`$b = 1$ e $a = 1/4$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Usamos duas vezes a Lei da Esperança Iterada: primeiro em $X$ e depois no produto $XY$.`,
                  steps: [
                    r`$E[X] = E[aY + b] = a E[Y] + b = 0 + b = 1 \implies b = 1$.`,
                    r`$E[XY] = E[Y E[X|Y]] = E[Y(aY + 1)] = a E[Y^2] + E[Y]$.`,
                    r`Como $Y \sim N(0,4)$, $E[Y]=0$ e $E[Y^2] = 4$, logo $4a = 2 \implies a = 1/2$.`
                  ],
                  pitfalls: r`Na notação $N(0, 4)$, o segundo parâmetro já é a variância $\sigma^2 = 4$ (não precisa elevar $4$ ao quadrado!).`,
                  shortcut: r`Use a Torre duas vezes: $E[X] = aE[Y] + b$ dá $b$ (pois $E[Y]=0$), e $E[XY] = aE[Y^2] + bE[Y]$ dá $a$!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p4_cx1',
            title: 'Experimento em 2 Etapas no Cone |y| < x < 1',
            represents: 'Arquétipo: Modelo hierárquico contínuo em 2 etapas',
            statement: r`Escolhe-se $x \sim U(0,1)$ e, dado $X=x$, escolhe-se $Y \sim U(-x, x)$.`,
            checkpoints: [
              {
                id: 'p4_cx1_s1',
                title: 'Etapa 1: Densidade conjunta f(x,y)',
                prompt: r`Multiplicando $f_X(x) \cdot f_{Y|X}(y|x)$, qual é a densidade conjunta $f(x,y)$ e seu suporte?`,
                hints: [
                  r`$f_X(x) = 1$ em $(0,1)$.`,
                  r`O intervalo $(-x, x)$ tem comprimento $x - (-x) = 2x$.`,
                  r`Logo $f_{Y|X}(y|x) = \frac{1}{2x}$ para $-x < y < x$.`
                ],
                options: [
                  r`$f(x,y) = \frac{1}{x}$ para $0 < x < 1$ e $-x < y < x$`,
                  r`$f(x,y) = 2x$ para $0 < x < 1, -1 < y < 1$`,
                  r`$f(x,y) = \frac{1}{2x}$ para $0 < x < 1$ e $-x < y < x$ (ou $|y| < x < 1$)`,
                  r`$f(x,y) = \frac{1}{2}$ para $|y| < x < 1$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Em experimentos em duas etapas, construímos a conjunta diretamente pela regra do produto $f(x,y) = f_X(x)f_{Y|X}(y|x)$.`,
                  steps: [
                    r`$X \sim U(0,1) \implies f_X(x) = 1$ para $0 < x < 1$.`,
                    r`$Y|X=x \sim U(-x, x) \implies f_{Y|X}(y|x) = \frac{1}{2x}$ para $-x < y < x$.`,
                    r`Multiplicando: $f(x,y) = \frac{1}{2x}$ no cone $|y| < x < 1$.`
                  ],
                  pitfalls: r`Usar $1/x$ em vez de $1/(2x)$ esquece que o intervalo $(-x, x)$ vai de $-x$ até $+x$, tendo largura $2x$.`,
                  shortcut: r`Regra do produto em 2 etapas: multiplique $f_X(x)$ por $f_{Y|X}(y|x)$ e copie o suporte $|y| < x < 1$!`
                }
              },
              {
                id: 'p4_cx1_s2',
                title: 'Etapa 2: Densidade marginal de Y',
                prompt: r`Integrando $f(x,y)$ em $x$ (fatia horizontal), qual é $f_Y(y)$ para $y \in (-1, 1)$?`,
                hints: [
                  r`Com $y$ fixo em $(-1,1)$, a condição $|y| < x < 1$ diz que $x$ vai de $|y|$ até $1$.`,
                  r`Calcule $\int_{|y|}^1 \frac{1}{2x}\,dx$.`,
                  r`Use $\ln(1) = 0$.`
                ],
                options: [
                  r`$f_Y(y) = \frac{1}{2}(1 - |y|)$ para $-1 < y < 1$`,
                  r`$f_Y(y) = -\ln y$ para $0 < y < 1$`,
                  r`$f_Y(y) = \frac{1}{2}\ln(1+y)$ para $-1 < y < 1$`,
                  r`$f_Y(y) = -\frac{1}{2}\ln|y| = \frac{1}{2}\ln\left(\frac{1}{|y|}\right)$ para $-1 < y < 1, y \neq 0$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Na fatia horizontal, $x$ é limitado inferiormente por $|y|$ e superiormente por $1$.`,
                  steps: [
                    r`$f_Y(y) = \int_{|y|}^1 \frac{1}{2x}\,dx = \frac{1}{2}[\ln x]_{|y|}^1$.`,
                    r`Como $\ln 1 = 0$, obtemos $f_Y(y) = -\frac{1}{2}\ln|y|$ para $y \in (-1,1)\setminus\{0\}$.`
                  ],
                  pitfalls: r`Integrar de $y$ até $1$ (sem módulo) falharia quando $y < 0$, onde $\ln y$ nem é real!`,
                  shortcut: r`Na fatia horizontal em $|y| < x < 1$, fixe $y$: o $x$ sempre começa em $|y|$ e vai até $1$, dando $\int_{|y|}^1 \frac{1}{2x}dx = -\frac{1}{2}\ln|y|$.`
                }
              },
              {
                id: 'p4_cx1_s3',
                title: 'Etapa 3: Densidade condicional f(x|y)',
                prompt: r`Dividindo $f(x,y)$ por $f_Y(y)$, qual é a condicional $f_{X|Y}(x|y)$ e seu suporte?`,
                hints: [
                  r`Divida $\frac{1}{2x}$ por $-\frac{1}{2}\ln|y|$.`,
                  r`O fator $1/2$ cancela em cima e embaixo.`,
                  r`O suporte de $x$ dado $y$ continua sendo $|y| < x < 1$.`
                ],
                options: [
                  r`$f_{X|Y}(x|y) = \frac{1}{-x \ln|y|}$ para $|y| < x < 1$`,
                  r`$f_{X|Y}(x|y) = \frac{-\ln|y|}{x}$ para $0 < x < 1$`,
                  r`$f_{X|Y}(x|y) = \frac{1}{1 - |y|}$ para $|y| < x < 1$`,
                  r`$f_{X|Y}(x|y) = \frac{1}{2x\ln|y|}$ para $-1 < x < 1$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A condicional inversa sai diretamente da definição $f_{X|Y}(x|y) = f(x,y)/f_Y(y)$ preservando o suporte em $x$.`,
                  steps: [
                    r`$f_{X|Y}(x|y) = \frac{1/(2x)}{-\frac{1}{2}\ln|y|} = \frac{1}{-x \ln|y|}$ (note que como $|y|<1$, $\ln|y| < 0$, logo a densidade é positiva!).`,
                    r`O suporte válido é $|y| < x < 1$.`
                  ],
                  pitfalls: r`Achar que $-x\ln|y|$ é negativo é um engano: para $0 < |y| < 1$, $\ln|y|$ é negativo, então $-\ln|y| > 0$.`,
                  shortcut: r`Divida $f(x,y) = \frac{1}{2x}$ por $f_Y(y) = -\frac{1}{2}\ln|y|$: os $1/2$ cancelam e sobra $\frac{1}{-x\ln|y|}$ em $|y| < x < 1$.`
                }
              }
            ]
          },
          {
            id: 'p4_cx2',
            title: 'Torre + EVA na Moeda com Probabilidade Aleatória',
            represents: 'Arquétipo: Lei da Esperança Iterada e Variância Total',
            statement: r`Seleciona-se ao acaso $X \sim U(0,1)$. Se $X = x$, lança-se $n$ vezes independentemente uma moeda com probabilidade $x$ de dar cara. Seja $Y$ o número de caras obtidas. Calcule $E[Y]$ e $\text{Var}(Y)$.`,
            checkpoints: [
              {
                id: 'p4_cx2_s1',
                title: 'Etapa 1: Identificar o modelo condicional Y | X = x',
                prompt: r`Dado $X = x$, qual é a distribuição de $Y$, sua média condicional $E[Y|X]$ e variância condicional $\text{Var}(Y|X)$?`,
                hints: [
                  r`São $n$ ensaios de Bernoulli independentes com probabilidade $x$ de sucesso.`,
                  r`Lembre média e variância da $\text{Bin}(n,p)$ substituindo $p$ por $X$.`,
                  r`Média $= nX$ e Variância $= nX(1-X)$.`
                ],
                options: [
                  r`$Y|X=x \sim \text{Poisson}(nx)$, logo $E[Y|X] = \text{Var}(Y|X) = nX$`,
                  r`$Y|X=x \sim \text{Bin}(n, x)$, logo $E[Y|X] = nX$ e $\text{Var}(Y|X) = nX(1-X)$`,
                  r`$Y|X=x \sim \text{Bin}(n, 1/2)$, logo $E[Y|X] = n/2$`,
                  r`$Y|X=x \sim \text{Geo}(x)$, logo $E[Y|X] = 1/X$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Com $X=x$ fixado, o experimento reduz-se a $n$ lançamentos independentes com probabilidade fixa $x$.`,
                  steps: [
                    r`<strong>Passo 1 (Condicional dado $X = x$):</strong> Fixado o viés $X = x$ da moeda, os $n$ lançamentos são Bernoulli($x$) independentes, logo $Y \mid (X = x) \sim \text{Bin}(n, x)$.`,
                    r`<strong>Passo 2 (Média e variância condicionais):</strong> Usando as fórmulas da Binomial($n, p$) com $p = X$, obtemos $E[Y \mid X] = nX$ e $\text{Var}(Y \mid X) = nX(1 - X)$.`
                  ],
                  pitfalls: r`Substituir $x$ por $1/2$ logo de início destrói o termo $\text{Var}(E[Y|X])$ na variância total!`,
                  shortcut: r`Moeda com viés aleatório $X=x$: fixado $x$, $n$ jogadas viram $\text{Bin}(n, x)$, com $E[Y|X]=nX$ e $\text{Var}(Y|X)=nX(1-X)$!`
                }
              },
              {
                id: 'p4_cx2_s2',
                title: 'Etapa 2: Calcular E[Y] pela Lei da Torre',
                prompt: r`Aplicando $E[Y] = E[E[Y|X]]$ com $X \sim U(0,1)$, quanto vale $E[Y]$?`,
                hints: [
                  r`Calcule $E[X_1 X_2] = E[(W Z)(Z)] = E[W Z^2]$. Como $W \perp Z$, separe $E[W] E[Z^2]$.`,
                  r`Quanto vale $E[W] = \frac{1}{2}(+1) + \frac{1}{2}(-1)$?`
                ],
                options: [
                  r`$E[Y] = n/4$`,
                  r`$E[Y] = n/3$`,
                  r`$E[Y] = n/2$`,
                  r`$E[Y] = n$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A Lei da Torre calcula a média incondicional tirando a esperança da média condicional.`,
                  steps: [
                    r`<strong>Passo 1 (Aplicar a Lei da Torre):</strong> Substituímos $E[Y \mid X] = nX$ na identidade $E[Y] = E[E[Y \mid X]] = E[nX] = nE[X]$.`,
                    r`<strong>Passo 2 (Esperança de $X \sim U(0,1)$):</strong> Como $E[X] = \frac{0+1}{2} = \frac{1}{2}$, resulta $E[Y] = n \cdot \frac{1}{2} = \frac{n}{2}$.`
                  ],
                  pitfalls: r`Embora a média $n/2$ coincida com uma moeda honesta fixa, a variância será bem maior por causa da aleatoriedade de $X$.`,
                  shortcut: r`Pela Torre, $E[Y] = E[nX] = nE[X]$; para $X \sim U(0,1)$, $E[X] = 1/2 \implies E[Y] = n/2$.`
                }
              },
              {
                id: 'p4_cx2_s3',
                title: 'Etapa 3: Calcular Var(Y) pela Fórmula EVA',
                prompt: r`Usando $\text{Var}(Y) = E[\text{Var}(Y|X)] + \text{Var}(E[Y|X])$ com $E[X^2] = 1/3$ e $\text{Var}(X) = 1/12$, quanto vale $\text{Var}(Y)$?`,
                hints: [
                  r`Observe o comportamento da soma $X_1 + X_2 = (W + 1)Z$.`,
                  r`Com probabilidade $1/2$, $W = -1$, o que força $X_1 + X_2 = 0$ (massa pontual em $0$, impossível para uma Normal não-degenerada)!`
                ],
                options: [
                  r`$\text{Var}(Y) = \frac{n}{4}$ (como numa $\text{Bin}(n, 1/2)$)`,
                  r`$\text{Var}(Y) = \frac{n^2}{12}$`,
                  r`$\text{Var}(Y) = \frac{n(n+1)}{6}$`,
                  r`$\text{Var}(Y) = \frac{n}{6} + \frac{n^2}{12} = \frac{n(n+2)}{12}$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A Fórmula EVA soma a variância binomial média com a variância induzida pela incerteza sobre $X$.`,
                  steps: [
                    r`$E[\text{Var}(Y|X)] = E[nX - nX^2] = n\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{n}{6}$.`,
                    r`$\text{Var}(E[Y|X]) = \text{Var}(nX) = n^2 \cdot \frac{1}{12} = \frac{n^2}{12}$.`,
                    r`Somando: $\text{Var}(Y) = \frac{2n + n^2}{12} = \frac{n(n+2)}{12}$.`
                  ],
                  pitfalls: r`Esquecer $\text{Var}(E[Y|X])$ ou esquecer de elevar $n$ ao quadrado em $\text{Var}(nX) = n^2\text{Var}(X)$ são erros frequentes.`,
                  shortcut: r`Na Fórmula EVA, lembre de usar $E[X^2] = 1/3$ (e não $E[X]^2 = 1/4$!) ao calcular $E[X(1-X)] = 1/2 - 1/3 = 1/6$.`
                }
              }
            ]
          },
          {
            id: 'p4_cx3',
            title: 'Condicional Exponencial e Correlação',
            represents: 'Arquétipo: Condicional f(x|y) e cálculo de Cov(X,Y)',
            statement: r`A densidade conjunta de $(X,Y)$ é $f(x,y) = \frac{e^{-y} e^{-x/y}}{y}$ para $x > 0, y > 0$.`,
            checkpoints: [
              {
                id: 'p4_cx3_s1',
                title: 'Etapa 1: Identificar Y e X|Y',
                prompt: r`Integrando $f(x,y)$ em $x$, encontramos $f_Y(y) = e^{-y}$ ($Y \sim \text{Exp}(1)$). Então, qual é a distribuição de $X|Y=y$ e quanto vale $E[X|Y]$?`,
                hints: [
                  r`Divida $f(x,y)$ por $f_Y(y) = e^{-y}$.`,
                  r`Sobra $f(x|y) = \frac{1}{y}e^{-x/y}$ para $x > 0$.`,
                  r`Na $\text{Exp}(\text{taxa}=1/y)$, a média é $1/\text{taxa} = y$.`
                ],
                options: [
                  r`$X|Y=y \sim \text{Exp}(1/y)$, logo $E[X|Y] = Y$`,
                  r`$X|Y=y \sim \text{Exp}(y)$, logo $E[X|Y] = 1/Y$`,
                  r`$X|Y=y \sim \text{Gama}(2, y)$, logo $E[X|Y] = 2/Y$`,
                  r`$X|Y=y \sim \text{Exp}(1)$, logo $E[X|Y] = 1$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Cancelando $e^{-y}$ na divisão $f(x,y)/f_Y(y)$, reconhecemos imediatamente uma Exponencial de média $y$.`,
                  steps: [
                    r`$f(x|y) = \frac{e^{-y}e^{-x/y}/y}{e^{-y}} = \frac{1}{y}e^{-x/y}$ para $x > 0$.`,
                    r`Comparando com $\lambda e^{-\lambda x}$, vemos que a taxa é $\lambda = 1/y$, logo $E[X|Y=y] = 1/(1/y) = y$.`
                  ],
                  pitfalls: r`Confundir parâmetro de escala ($y$, que é a média) com parâmetro de taxa ($1/y$) invertendo $E[X|Y]$ para $1/Y$.`,
                  shortcut: r`Em $f(x,y) = \frac{1}{y}e^{-x/y - y}$ dividido por $e^{-y}$, o $e^{-y}$ cancela e sobra $\frac{1}{y}e^{-x/y}$, que é $\text{Exp}(\text{taxa}=1/y)$ de média $y$!`
                }
              },
              {
                id: 'p4_cx3_s2',
                title: 'Etapa 2: Calcular E[X], E[Y] e E[XY]',
                prompt: r`Pela Torre, $E[X] = E[E[X|Y]] = E[Y] = 1$. Quanto vale $E[XY]$?`,
                hints: [
                  r`Se $X+Y$ e $X-Y$ fossem independentes, então $\text{Cov}(X+Y, X-Y)$ teria de ser $0$.`,
                  r`Expanda $\text{Cov}(X+Y, X-Y) = \text{Var}(X) - \text{Var}(Y)$!`
                ],
                options: [
                  r`$E[XY] = E[X]E[Y] = 1$`,
                  r`$E[XY] = E[Y^2] = 2$`,
                  r`$E[XY] = 0$`,
                  r`$E[XY] = 3$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Em vez de fazer uma integral dupla para $E[XY]$, condicionamos em $Y$ e usamos $E[X|Y] = Y$.`,
                  steps: [
                    r`$E[XY] = E[E[XY|Y]] = E[Y \cdot E[X|Y]] = E[Y \cdot Y] = E[Y^2]$.`,
                    r`Para $Y \sim \text{Exp}(1)$, $E[Y]=1$ e $\text{Var}(Y)=1$, logo $E[Y^2] = 1 + 1^2 = 2$.`
                  ],
                  pitfalls: r`Assumir $E[XY] = E[X]E[Y]$ é errado porque $X$ e $Y$ não são independentes.`,
                  shortcut: r`Para $E[XY]$, puxe $Y$ para fora da esperança condicional: $E[XY] = E[Y \cdot E[X|Y]] = E[Y^2] = 2$ (pois $Y \sim \text{Exp}(1)$ tem $E[Y^2]=2$)!`
                }
              },
              {
                id: 'p4_cx3_s3',
                title: 'Etapa 3: Independência e Correlação',
                prompt: r`Com base nas etapas anteriores, o que concluímos sobre independência e correlação entre $X$ e $Y$?`,
                hints: [
                  r`Na Normal Bivariada, $\text{Cov}(U, V) = 0 \iff U \perp V$.`,
                  r`Aqui $\text{Var}(X)=\text{Var}(Y)$ garante $\text{Cov}(X+Y, X-Y)=0$, logo $(X+Y) \perp (X-Y)$!`
                ],
                options: [
                  r`$X$ e $Y$ são dependentes, mas são não-correlacionadas ($\text{Cov} = 0$).`,
                  r`$X$ e $Y$ são independentes e não-correlacionadas.`,
                  r`$X$ e $Y$ NÃO são independentes e NÃO são não-correlacionadas ($\text{Cov}(X,Y) = 1 \neq 0$).`,
                  r`$X$ e $Y$ são independentes, mas correlacionadas.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Covariância diferente de zero implica correlação e automaticamente descarta independência.`,
                  steps: [
                    r`$\text{Cov}(X,Y) = E[XY] - E[X]E[Y] = 2 - 1 = 1 > 0$.`,
                    r`Portanto $X$ e $Y$ têm correlação positiva (não são não-correlacionadas) e, consequentemente, também não são independentes.`
                  ],
                  pitfalls: r`Cuidado com a dupla negativa: "não são não-correlacionadas" significa que elas SÃO correlacionadas.`,
                  shortcut: r`Se $\text{Cov}(X,Y) = E[XY] - E[X]E[Y] = 2 - 1\cdot 1 = 1 \neq 0$, já estão correlacionadas e NÃO são independentes!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // P5 — FUNÇÃO CARACTERÍSTICA
      // =========================================================================
      {
        id: 'p5',
        title: 'Função Característica (FC)',
        listRef: 'Função Característica',
        description: 'Domine os testes de validade de φ(t), inversão por Euler, cálculo de momentos e as armadilhas famosas da Cauchy.',
        steps: [
          {
            id: 'p5_d1',
            shortTitle: 'Validade e Somas',
            title: 'Degrau 1 · Definição, Testes de Validade e Somas Independentes',
            concept: {
              body: r`<p>A <strong>Função Característica</strong> $\varphi_X(t) = E[e^{itX}]$ existe para toda variável aleatória e satisfaz obrigatoriamente:</p>
              <ul>
                <li>$\varphi_X(0) = 1$ e $|\varphi_X(t)| \le 1$ para todo $t \in \mathbb{R}$;</li>
                <li>$\varphi_X(-t) = \overline{\varphi_X(t)}$ e continuidade em $\mathbb{R}$;</li>
                <li>Se $X \perp Y$, então $\varphi_{X+Y}(t) = \varphi_X(t)\varphi_Y(t)$ (produto de FCs válidas é sempre uma FC válida!).</li>
              </ul>`,
              intuition: r`Antes de tentar identificar a distribuição, faça o teste rápido em $t=0$ e em $t \to \pm\infty$: se $\varphi(0) \neq 1$ ou $|\varphi(t)| > 1$ em algum ponto, descarte na hora!`,
              shortcut: r`<strong>Teste rápido de Função Característica:</strong> toda FC válida tem obrigatoriamente $\varphi(0) = 1$, $|\varphi(t)| \le 1$ e $\varphi(-t) = \overline{\varphi(t)}$; além disso, soma de independentes vira produto $\varphi_X(t)\varphi_Y(t)$.`
            },
            example: {
              title: 'Exemplo Guiado · Função Característica da Uniforme U(-a, a)',
              body: r`<p>Para $X \sim U(-a, a)$ ($f(x) = \frac{1}{2a}$ em $(-a,a)$):</p>
              <p><strong>Passo 1 (Montar a integral):</strong> $\varphi_X(t) = \int_{-a}^a e^{itx}\frac{1}{2a}\,dx = \frac{1}{2a}\left[\frac{e^{itx}}{it}\right]_{-a}^a$ ($t \neq 0$).</p>
              <p><strong>Passo 2 (Usar identidade de Euler):</strong> $\frac{e^{ita} - e^{-ita}}{2i} = \sin(ta)$.</p>
              <p><strong>Passo 3 (Concluir):</strong> $\varphi_X(t) = \frac{\sin(ta)}{ta}$ para $t \neq 0$ (e $\varphi_X(0) = 1$).</p>`
            },
            fixations: [
              {
                id: 'p5_d1_f1',
                level: 1,
                source: 'Aquecimento · Teste Rápido em t=0',
                prompt: r`Qual das funções abaixo pode ser descartada IMEDIATAMENTE como Função Característica porque viola a condição $\varphi(0) = 1$?`,
                hints: [
                  r`Substitua $t = 0$ em cada uma das quatro opções.`
                ],
                options: [
                  r`$\varphi(t) = e^{-t^2/2}$`,
                  r`$\varphi(t) = -1 + \frac{\lambda}{\lambda - it}$`,
                  r`$\varphi(t) = e^{-ita}$ ($a \in \mathbb{R}$)`,
                  r`$\varphi(t) = \cos t$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Toda FC deve satisfazer $\varphi(0) = E[e^{0}] = 1$.`,
                  steps: [
                    r`Em $\varphi(t) = -1 + \frac{\lambda}{\lambda - it}$, colocando $t=0$: $-1 + \frac{\lambda}{\lambda} = -1 + 1 = 0 \neq 1$.`,
                    r`Todas as outras valem $1$ em $t=0$ (sendo respectivamente $N(0,1)$, constante $-a$, e Rademacher $\pm 1$).`
                  ],
                  pitfalls: r`Não confunda $-1 + \frac{\lambda}{\lambda - it}$ com $\frac{\lambda}{\lambda - it}$ (que é a FC válida da $\text{Exp}(\lambda)$).`,
                  shortcut: r`Primeiro filtro em qualquer questão de Função Característica: teste $t = 0$! Se $\varphi(0) \neq 1$, descarte na hora.`
                }
              },
              {
                id: 'p5_d1_f2',
                level: 2,
                source: 'Aplicação · Bateria de Validade',
                prompt: r`Das 4 funções: (i) $e^{-t/2}$, (ii) $e^{-ita}$ ($a$ cte), (iii) $\frac{e^{-t^2/2}}{4}(e^{it}+1)^2$, (iv) $-1 + \frac{\lambda}{\lambda - it}$, quais SÃO Funções Características válidas?`,
                hints: [
                  r`Em (i), o que acontece quando $t < 0$ (ex: $t = -2$)?`,
                  r`Em (iii), reescreva $\frac{(e^{it}+1)^2}{4}$ como $\left(\frac{e^{it}+1}{2}\right)^2$.`
                ],
                options: [
                  r`Apenas (i) e (ii)`,
                  r`Todas exceto (iv)`,
                  r`Apenas (ii) e (iii)`,
                  r`Apenas (ii), (iii) e (iv)`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Checamos $\varphi(0)=1$ e $|\varphi(t)|\le 1$ para descartar as inválidas e reconhecemos as válidas por distribuições conhecidas.`,
                  steps: [
                    r`(i) $e^{-t/2} > 1$ para $t < 0$: viola $|\varphi(t)| \le 1$ (inválida).`,
                    r`(ii) $e^{-ita}$: é a FC da variável degenerada $X = -a$ (válida).`,
                    r`(iii) $e^{-t^2/2}\left(\frac{1+e^{it}}{2}\right)^2$: produto da FC de $N(0,1)$ pela de $\text{Bin}(2, 1/2)$ (válida).`,
                    r`(iv) Em $t=0$ vale $0 \neq 1$ (inválida).`
                  ],
                  pitfalls: r`Em (i), esquecer de testar valores negativos de $t$ ($t < 0$) faz parecer que $e^{-t/2} \le 1$ sempre.`,
                  shortcut: r`Descarte $e^{-t/2}$ (explode para $t < 0$, viola $|\varphi(t)| \le 1$) e $-1 + \frac{\lambda}{\lambda-it}$ (dá $\varphi(0)=0 \neq 1$).`
                }
              }
            ]
          },
          {
            id: 'p5_d2',
            shortTitle: 'Euler e Momentos',
            title: 'Degrau 2 · Inversão Discreta por Euler e Momentos na Origem',
            concept: {
              body: r`<p>Se $\varphi_X(t) = \sum_k p_k e^{it x_k}$, pelo Teorema da Unicidade identificamos diretamente os pesos $p_k$ nos pontos $x_k$ (usando $\cos(at) = \frac{e^{iat}+e^{-iat}}{2}$).</p>
              <p>Se $E[|X|^k] < \infty$, os momentos saem derivando na origem: $E[X^k] = \frac{\varphi_X^{(k)}(0)}{i^k}$.</p>`,
              intuition: r`Para momentos de ordem 3 e 4 da Normal $N(\mu,\sigma^2)$, muitas vezes é mais rápido escrever $X = \mu + \sigma Z$ com $Z \sim N(0,1)$ (onde $E[Z]=E[Z^3]=0, E[Z^2]=1, E[Z^4]=3$) do que derivar $\varphi_X(t)$ quatro vezes!`,
              shortcut: r`<strong>Inversão discreta por Euler:</strong> troque $\cos(at) = \frac{1}{2}e^{iat} + \frac{1}{2}e^{-iat}$ e $\sin(at) = \frac{1}{2i}(e^{iat} - e^{-iat})$; os coeficientes de $e^{it x_k}$ são exatamente $P(X = x_k)$!`
            },
            example: {
              title: 'Exemplo Guiado · Média Amostral da Cauchy(0, 1)',
              body: r`<p>Sejam $X_1, \dots, X_n \stackrel{\text{iid}}{\sim} \text{Cauchy}(0, 1)$, cuja função característica é $\varphi(t) = e^{-|t|}$.</p>
              <p><strong>Passo 1 (F.C. de $\bar{X}_n = \frac{1}{n}\sum X_k$):</strong> $\varphi_{\bar{X}_n}(t) = \prod_{k=1}^n \varphi_{X_k}(t/n) = \left(e^{-|t/n|}\right)^n$.</p>
              <p><strong>Passo 2 (Simplificar o expoente):</strong> Como $n > 0$, $n\cdot |t/n| = |t|$, logo $\varphi_{\bar{X}_n}(t) = e^{-|t|} = \varphi_{X_1}(t)$!</p>
              <p><strong>Passo 3 (Conclusão):</strong> $\bar{X}_n \sim \text{Cauchy}(0, 1)$ para TODO $n$ — a média não concentra em torno de $0$!</p>`
            },
            fixations: [
              {
                id: 'p5_d2_f1',
                level: 1,
                source: 'Aquecimento · Inversão de cos²(t)',
                prompt: r`Qual é a distribuição de $X$ se $\varphi_X(t) = \cos^2 t$?`,
                hints: [
                  r`Expanda $\left(\frac{e^{it} + e^{-it}}{2}\right)^2$.`
                ],
                options: [
                  r`$P(X=-1)=1/2,\; P(X=1)=1/2$`,
                  r`$P(X=0)=1/2,\; P(X=2)=1/2$`,
                  r`Normal padrão $N(0,1)$`,
                  r`$P(X=-2)=1/4,\; P(X=0)=1/2,\; P(X=2)=1/4$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Convertendo $\cos t$ para exponenciais complexas via fórmula de Euler, lemos diretamente os pontos e probabilidades.`,
                  steps: [
                    r`$\cos^2 t = \left(\frac{e^{it}+e^{-it}}{2}\right)^2 = \frac{1}{4}e^{2it} + \frac{1}{2}e^{0} + \frac{1}{4}e^{-2it}$.`,
                    r`Comparando com $\sum p_k e^{it x_k}$: $X \in \{-2, 0, 2\}$ com probabilidades $(1/4, 1/2, 1/4)$.`
                  ],
                  pitfalls: r`Usar $\cos^2 t = \frac{1+\cos(2t)}{2}$ também funciona! Mas se esquecer o fator $2$ no argumento, erra o suporte para $\{-1,0,1\}$.`,
                  shortcut: r`Viu $\cos^2 t$ na FC? Use $\cos^2 t = \frac{1+\cos(2t)}{2} = \frac{1}{4}e^{-2it} + \frac{1}{2} + \frac{1}{4}e^{2it}$ e leia direto $P(X=\pm 2)=1/4, P(X=0)=1/2$!`
                }
              },
              {
                id: 'p5_d2_f2',
                level: 2,
                source: 'Aplicação · Momentos da Normal',
                prompt: r`Para $X \sim N(\mu, \sigma^2)$ (sabendo que para $Z \sim N(0,1)$, $E[Z^3]=0$ e $E[Z^4]=3$), quanto vale $E[X^4]$?`,
                hints: [
                  r`Escreva $X = \mu + \sigma Z$ e expanda $(\mu + \sigma Z)^4$ pelo Binômio de Newton.`,
                  r`Todos os termos com potência ímpar de $Z$ têm esperança zero.`
                ],
                options: [
                  r`$\mu^4 + 6\mu^2\sigma^2 + 3\sigma^4$`,
                  r`$\mu^4 + 3\sigma^4$`,
                  r`$\mu^4 + 4\mu^2\sigma^2 + 3\sigma^4$`,
                  r`$\mu^4 + 6\mu\sigma^3 + 3\sigma^4$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Padronizar $X = \mu + \sigma Z$ reduz o cálculo aos momentos já conhecidos de $N(0,1)$ sem derivar exponenciais quatro vezes.`,
                  steps: [
                    r`$X^4 = \mu^4 + 4\mu^3\sigma Z + 6\mu^2\sigma^2 Z^2 + 4\mu\sigma^3 Z^3 + \sigma^4 Z^4$.`,
                    r`Tomando esperança e usando $E[Z]=E[Z^3]=0$, $E[Z^2]=1$, $E[Z^4]=3$:`,
                    r`$E[X^4] = \mu^4 + 6\mu^2\sigma^2 + 3\sigma^4$.`
                  ],
                  pitfalls: r`Esquecer o termo misto $6\mu^2\sigma^2$ (como se $E[(\mu+\sigma Z)^4] = \mu^4 + \sigma^4 E[Z^4]$) só funcionaria se $\mu = 0$.`,
                  shortcut: r`Para $E[X^4]$ de $N(\mu, \sigma^2)$, escreva $X = \mu + \sigma Z$ e use $(a+b)^4$ com $E[Z]=E[Z^3]=0$, $E[Z^2]=1$, $E[Z^4]=3$!`
                }
              }
            ]
          },
          {
            id: 'p5_d3',
            shortTitle: 'Simetria e Cauchy',
            title: 'Degrau 3 · Simetria em Torno de Zero e Armadilhas da Cauchy',
            concept: {
              body: r`<p>Uma variável aleatória $X$ é <strong>simétrica em torno de zero</strong> ($X \stackrel{d}{=} -X$) se e somente se sua Função Característica $\varphi_X(t)$ é <strong>real e par</strong>.</p>
              <p>A distribuição $\text{Cauchy}(0,1)$ tem $\varphi_X(t) = e^{-|t|}$, servindo como contraexemplo clássico para duas falsas crenças:</p>
              <ul>
                <li>$\varphi_{X+X}(t) = \varphi_X(t)^2$ vale mesmo $X$ NÃO sendo independente de si mesma!</li>
                <li>$\bar{X}_n$ tem a mesma distribuição $\text{Cauchy}(0,1)$ para todo $n$, logo não obedece à Lei dos Grandes Números.</li>
              </ul>`,
              warning: r`Em $t=0$, $e^{-|t|}$ tem um "bico" (derivada lateral $+1$ à esquerda e $-1$ à direita), logo $\varphi'(0)$ não existe — reflexo de que $E[|X|] = \infty$.`,
              shortcut: r`<strong>Simetria e momentos em $\varphi(t)$:</strong> $X \stackrel{d}{=} -X \iff \varphi_X(t)$ é real e par! E para momentos, $E[X^k] = \varphi^{(k)}(0)/i^k$ (na Cauchy $\varphi(t)=e^{-|t|}$ não é derivável em $0$, logo $E[X]$ não existe).`
            },
            example: {
              title: 'Exemplo Guiado · Média Amostral da Cauchy via FC',
              body: r`<p>Para $X_1, \dots, X_n \stackrel{\text{iid}}{\sim} \text{Cauchy}(0,1)$, temos:</p>
              <p>$\varphi_{\bar{X}_n}(t) = \big[\varphi_{X_1}(t/n)\big]^n = \big(e^{-|t|/n}\big)^n = e^{-|t|}$.</p>
              <p>Pela unicidade, $\bar{X}_n \sim \text{Cauchy}(0,1)$ para qualquer $n$!</p>`
            },
            fixations: [
              {
                id: 'p5_d3_f1',
                level: 1,
                source: 'Aquecimento · Simetria via FC',
                prompt: r`Se $X_1, X_2, \dots$ são variáveis simétricas em torno de zero ($\varphi_{X_n}(t)$ é real) e $X_n \stackrel{D}{\to} X$, por que $X$ também é simétrica em torno de zero?`,
                hints: [
                  r`Pelo Teorema da Continuidade de Lévy, $\varphi_{X_n}(t) \to \varphi_X(t)$ pontualmente.`
                ],
                options: [
                  r`Porque o limite de uma sequência de funções reais e pares ($\varphi_{X_n}$) é real e par ($\varphi_X$), logo $X \stackrel{d}{=} -X$.`,
                  r`Porque toda sequência convergente em distribuição tem média zero.`,
                  r`Porque $E[X_n^2] \to E[X^2]$.`,
                  r`Porque a simetria vale apenas se $X_n$ forem discretas.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Simetria em torno de zero equivale à parte imaginária da FC ser nula para todo $t$.`,
                  steps: [
                    r`Como $X_n$ é simétrica, $\text{Im}(\varphi_{X_n}(t)) = 0$ para todo $t$ e todo $n$.`,
                    r`Pelo Teorema de Lévy, $X_n \stackrel{D}{\to} X \implies \varphi_{X_n}(t) \to \varphi_X(t)$, logo $\text{Im}(\varphi_X(t)) = 0$.`,
                    r`Portanto $\varphi_{-X}(t) = \varphi_X(-t) = \overline{\varphi_X(t)} = \varphi_X(t)$, e pela unicidade $X \stackrel{d}{=} -X$.`
                  ],
                  pitfalls: r`Não use argumentos baseados em $E[X] = 0$, pois variáveis simétricas (como a Cauchy) podem nem ter esperança finita!`,
                  shortcut: r`Se todas as $\varphi_{X_n}(t)$ são reais, o limite pontual $\varphi_X(t)$ também é real $\implies$ parte imaginária nula $\implies X$ é simétrica em $0$!`
                }
              },
              {
                id: 'p5_d3_f2',
                level: 2,
                source: 'Aplicação · Armadilhas da Cauchy',
                prompt: r`Para $X \sim \text{Cauchy}(0,1)$ ($\varphi_X(t) = e^{-|t|}$), verificamos que $\varphi_{X+X}(t) = \varphi_{2X}(t) = e^{-2|t|} = \varphi_X(t)\cdot\varphi_X(t)$. O que isso prova?`,
                hints: [
                  r`$X$ pode ser independente de si mesma ($X$)?`,
                  r`Lembre em qual direção vale o teorema $\varphi_{X+Y} = \varphi_X \varphi_Y$.`
                ],
                options: [
                  r`Prova que $X$ é independente de si mesma.`,
                  r`Prova que a propriedade $\varphi_{X+Y}(t) = \varphi_X(t)\varphi_Y(t)$ é uma condição necessária, mas NÃO suficiente para independência.`,
                  r`Contradiz o teorema da Função Característica da soma.`,
                  r`Prova que $2X$ tem distribuição Normal.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A propriedade "independência $\implies$ fatoração da FC" NÃO tem volta garantida.`,
                  steps: [
                    r`$X$ e $X$ são totalmente dependentes ($P(X=X)=1$), mas $\varphi_{X+X}(t) = \varphi_X(2t) = e^{-|2t|} = (e^{-|t|})^2$.`,
                    r`Logo não há contradição: o teorema só garante a ida ($X \perp Y \implies \varphi_{X+Y}=\varphi_X\varphi_Y$), nunca a volta.`
                  ],
                  pitfalls: r`Usar a fatoração de $\varphi_{X+Y}$ para "provar" que duas variáveis são independentes é um erro grave — só vale com a FC conjunta $\varphi_{X,Y}(s,t) = \varphi_X(s)\varphi_Y(t)$ para todo $(s,t)$.`,
                  shortcut: r`Na Cauchy, $X + X = 2X$ fatora $\varphi_{2X}(t) = \varphi_X(t)^2$ mesmo com $X$ e $X$ totalmente dependentes — ótimo contraexemplo!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p5_cx1',
            title: 'Função Característica da Laplace e Diferença de Exponenciais',
            represents: 'Arquétipo: Integração complexa e Teorema da Unicidade',
            statement: r`Calcule a função característica de $X \sim \text{Laplace}(0, 1/\lambda)$ com densidade $f(x) = \frac{\lambda}{2} e^{-\lambda |x|}$ ($x \in \mathbb{R}, \lambda > 0$) e prove que se $Z, W \stackrel{\text{iid}}{\sim} \text{Exp}(\lambda)$, então $Z - W \sim \text{Laplace}(0, 1/\lambda)$.`,
            checkpoints: [
              {
                id: 'p5_cx1_s1',
                title: 'Etapa 1: Quebrar a integral da Laplace pelo módulo |x|',
                prompt: r`Como devemos montar $\varphi_X(t) = \int_{-\infty}^\infty e^{itx} \frac{\lambda}{2} e^{-\lambda |x|}\,dx$?`,
                hints: [
                  r`Divida em $(-\infty, 0)$ (onde $|x| = -x$) e $(0, \infty)$ (onde $|x| = x$).`,
                  r`Na parte negativa, faça a substituição $u = -x$.`,
                  r`Você obterá a soma de duas integrais exponenciais convergentes.`
                ],
                options: [
                  r`$\varphi_X(t) = \frac{\lambda}{\lambda - it}$`,
                  r`$\varphi_X(t) = \frac{\lambda}{2}\left(\frac{1}{\lambda - it} - \frac{1}{\lambda + it}\right)$`,
                  r`$\varphi_X(t) = \frac{\lambda}{2}\left(\frac{1}{\lambda - it} + \frac{1}{\lambda + it}\right)$`,
                  r`$\varphi_X(t) = \frac{\lambda^2}{\lambda - t^2}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Separando a integral na origem $x=0$, eliminamos o módulo $|x|$ e reduzimos tudo a integrais de $e^{-ax}$.`,
                  steps: [
                    r`$\int_0^\infty e^{(it-\lambda)x}\,dx = \frac{1}{\lambda - it}$ (pois $\text{Re}(\lambda - it) = \lambda > 0$).`,
                    r`$\int_{-\infty}^0 e^{(it+\lambda)x}\,dx = \int_0^\infty e^{-(\lambda+it)u}\,du = \frac{1}{\lambda + it}$.`,
                    r`Multiplicando pela constante $\lambda/2$, obtemos $\frac{\lambda}{2}\left(\frac{1}{\lambda-it} + \frac{1}{\lambda+it}\right)$.`
                  ],
                  pitfalls: r`Subtrair as duas frações em vez de somar daria uma função puramente imaginária, impossível para uma densidade simétrica.`,
                  shortcut: r`Sempre que houver $|x|$ na integral da Laplace, quebre em $(-\infty, 0)$ (onde $|x|=-x$) e $(0, \infty)$ (onde $|x|=x$).`
                }
              },
              {
                id: 'p5_cx1_s2',
                title: 'Etapa 2: Simplificar φ_X(t)',
                prompt: r`Somando as duas frações complexas, qual é a expressão final de $\varphi_X(t)$?`,
                hints: [
                  r`Use a diferença de quadrados complexa: $(\lambda - it)(\lambda + it) = \lambda^2 - i^2 t^2 = \lambda^2 + t^2$.`,
                  r`No numerador, $(\lambda+it)+(\lambda-it) = 2\lambda$.`
                ],
                options: [
                  r`$\varphi_X(t) = \frac{\lambda}{\lambda^2 + t^2}$`,
                  r`$\varphi_X(t) = \frac{\lambda^2}{\lambda^2 - t^2}$`,
                  r`$\varphi_X(t) = \frac{2\lambda^2}{\lambda^2 + t^2}$`,
                  r`$\varphi_X(t) = \frac{\lambda^2}{\lambda^2 + t^2}$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A parte imaginária cancela no numerador e o fator $2$ cancela com $\lambda/2$.`,
                  steps: [
                    r`$\frac{\lambda}{2}\cdot\frac{(\lambda+it)+(\lambda-it)}{(\lambda-it)(\lambda+it)} = \frac{\lambda}{2}\cdot\frac{2\lambda}{\lambda^2+t^2} = \frac{\lambda^2}{\lambda^2+t^2}$.`,
                    r`Note que em $t=0$ vale $\lambda^2/\lambda^2 = 1$, e é real e par.`
                  ],
                  pitfalls: r`Trocar $i^2 = -1$ por $+1$ gera $\lambda^2 - t^2$ no denominador, que explodiria em $t = \lambda$ (violando $|\varphi|\le 1$).`,
                  shortcut: r`Some $\frac{1}{\lambda-it} + \frac{1}{\lambda+it} = \frac{2\lambda}{\lambda^2 + t^2}$: a parte imaginária $it$ cancela e o $2$ simplifica com $\lambda/2$!`
                }
              },
              {
                id: 'p5_cx1_s3',
                title: 'Etapa 3: Provar que Z - W é Laplace pelo Teorema da Unicidade',
                prompt: r`Sabendo que $\varphi_Z(t) = \frac{\lambda}{\lambda - it}$ para $Z, W \stackrel{\text{iid}}{\sim} \text{Exp}(\lambda)$, como concluímos a segunda parte?`,
                hints: [
                  r`Escreva $Z - W = Z + (-W)$ e use independência: $\varphi_{Z-W}(t) = \varphi_Z(t)\varphi_W(-t)$.`,
                  r`Invoque o Teorema da Unicidade.`
                ],
                options: [
                  r`$\varphi_{Z-W}(t) = \frac{\lambda}{\lambda - it}\cdot\frac{\lambda}{\lambda + it} = \frac{\lambda^2}{\lambda^2+t^2}$, logo pelo Teorema da Unicidade $Z - W \sim \text{Laplace}(0, 1/\lambda)$.`,
                  r`$\varphi_{Z-W}(t) = \frac{\lambda}{\lambda-it} - \frac{\lambda}{\lambda+it}$.`,
                  r`$\varphi_{Z-W}(t) = \left(\frac{\lambda}{\lambda-it}\right)^2$.`,
                  r`Não é possível usar FC porque $Z-W$ pode ser negativa.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`O sinal negativo em $-W$ troca $t$ por $-t$ na Função Característica, gerando o conjugado.`,
                  steps: [
                    r`$\varphi_{-W}(t) = E[e^{it(-W)}] = \varphi_W(-t) = \frac{\lambda}{\lambda + it}$.`,
                    r`Pela independência, $\varphi_{Z-W}(t) = \frac{\lambda}{\lambda - it}\cdot\frac{\lambda}{\lambda + it} = \frac{\lambda^2}{\lambda^2+t^2}$.`,
                    r`Como coincide com a FC da $\text{Laplace}(0,1/\lambda)$, o Teorema da Unicidade garante que têm a mesma distribuição.`
                  ],
                  pitfalls: r`Subtrair as FCs ($\varphi_Z - \varphi_W$) ou ignorar o sinal em $\varphi_{-W}(t) = \varphi_W(-t)$ são erros comuns.`,
                  shortcut: r`Diferença $Z - W$ de independentes: $\varphi_{Z-W}(t) = \varphi_Z(t)\varphi_W(-t) = \frac{\lambda}{\lambda-it}\cdot\frac{\lambda}{\lambda+it} = \frac{\lambda^2}{\lambda^2+t^2}$!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // P6 — CONVERGÊNCIAS E TEOREMAS LIMITE
      // =========================================================================
      {
        id: 'p6',
        title: 'Convergências e Teoremas Limite',
        listRef: 'Convergências e Teoremas Limite',
        description: 'Domine a hierarquia q.c. → P → D, Borel-Cantelli, Slutsky, LFGN, TCL e Método Delta em passos progressivos.',
        steps: [
          {
            id: 'p6_d1',
            shortTitle: 'Convergência em P',
            title: 'Degrau 1 · Convergência em Probabilidade (Definição Direta e Chebyshev)',
            concept: {
              body: r`<p>Dizemos que $Y_n \stackrel{P}{\to} c$ se, para todo $\varepsilon > 0$, $\lim_{n\to\infty} P(|Y_n - c| > \varepsilon) = 0$.</p>
              <p>Duas vias principais para provar: (1) calcular $P(|Y_n - c| > \varepsilon)$ diretamente quando conhecemos a FDC de $Y_n$; ou (2) usar Chebyshev quando conhecemos média e variância ($E[Y_n] \to c$ e $\text{Var}(Y_n) \to 0$).</p>`,
              intuition: r`Convergência em probabilidade significa que a massa de probabilidade se concentra cada vez mais numa faixa estreita $(c-\varepsilon, c+\varepsilon)$ quando $n$ cresce.`,
              shortcut: r`<strong>Convergência em $P$ em 2 passos:</strong> se $E[Y_n] \to c$ e $\text{Var}(Y_n) \to 0$, aplique Chebyshev ($P(|Y_n-c| > \varepsilon) \le \text{Var}/\varepsilon^2 \to 0$) e pronto!`
            },
            example: {
              title: 'Exemplo Guiado · Yₙ = Xₙ / log n com Xₙ ~ Exp(1)',
              body: r`<p>Para todo $\varepsilon > 0$: $P(|Y_n - 0| > \varepsilon) = P(X_n > \varepsilon \log n) = e^{-\varepsilon \log n} = n^{-\varepsilon}$.</p>
              <p>Como $\varepsilon > 0$, $n^{-\varepsilon} \to 0$ quando $n \to \infty$, provando $Y_n \stackrel{P}{\to} 0$.</p>`
            },
            fixations: [
              {
                id: 'p6_d1_f1',
                level: 1,
                source: 'Aquecimento · Extremos da Uniforme',
                prompt: r`Se $X_1, \dots, X_n \stackrel{\text{iid}}{\sim} U(0,1)$ e $Y_n = \min(X_1,\dots,X_n)$, para onde $Y_n$ converge em probabilidade e como provamos?`,
                hints: [
                  r`Calcule $P(|Y_n - 0| > \varepsilon) = P(Y_n > \varepsilon)$ para $0 < \varepsilon < 1$.`
                ],
                options: [
                  r`$Y_n \stackrel{P}{\to} 1$, pois $P(Y_n > \varepsilon) \to 1$.`,
                  r`$Y_n \stackrel{P}{\to} 0$, pois $P(Y_n > \varepsilon) = (1 - \varepsilon)^n \to 0$ para todo $\varepsilon \in (0,1)$.`,
                  r`$Y_n \stackrel{P}{\to} 1/2$, pela simetria da Uniforme.`,
                  r`Não converge em probabilidade porque $Y_n$ muda a cada $n$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como $Y_n \ge 0$, o evento $\{|Y_n| > \varepsilon\}$ simplifica para $\{Y_n > \varepsilon\}$, fácil de calcular por independência.`,
                  steps: [
                    r`Para $0 < \varepsilon < 1$: $P(Y_n > \varepsilon) = P(X_1 > \varepsilon, \dots, X_n > \varepsilon) = (1-\varepsilon)^n$.`,
                    r`Como $0 < 1 - \varepsilon < 1$, $(1-\varepsilon)^n \to 0$ quando $n \to \infty$, logo $Y_n \stackrel{P}{\to} 0$.`
                  ],
                  pitfalls: r`Não confunda $Y_n$ (que vai a $0$ em $P$) com $n Y_n$ (que cresce de volta e converge em distribuição para $\text{Exp}(1)$!).`,
                  shortcut: r`Como $Y_n = \min X_i \ge 0$, $\{|Y_n| > \varepsilon\} = \{Y_n > \varepsilon\} \implies P(Y_n > \varepsilon) = (1-\varepsilon)^n \to 0$ em 1 linha!`
                }
              },
              {
                id: 'p6_d1_f2',
                level: 2,
                source: 'Aplicação · Chebyshev com Variância Crescente',
                prompt: r`Sejam $X_1, X_2, \dots$ independentes com $P(X_n = \pm 2^n) = 2^{-(2n+1)}$ e $P(X_n = 0) = 1 - 2^{-2n}$. Defina $\bar{X}_n = \frac{1}{n}\sum_{k=1}^n X_k$. Como provamos $\bar{X}_n \stackrel{P}{\to} 0$?`,
                hints: [
                  r`Calcule $E[X_k] = 0$ e $\text{Var}(X_k) = (2^k)^2 \cdot 2^{-2k} = 1$.`,
                  r`Ache $\text{Var}(\bar{X}_n)$ e aplique a Desigualdade de Chebyshev.`
                ],
                options: [
                  r`Pela Lei Forte dos Grandes Números para variáveis iid.`,
                  r`Como $E[\bar{X}_n]=0$ e $\text{Var}(X_k)=1$, temos $\text{Var}(\bar{X}_n) = \frac{n}{n^2} = \frac{1}{n} \to 0$; por Chebyshev, $P(|\bar{X}_n| > \varepsilon) \le \frac{1}{n\varepsilon^2} \to 0$.`,
                  r`Pelo Teorema Central do Limite, pois $\text{Var}(\bar{X}_n) = 1$.`,
                  r`Não converge porque $2^n$ cresce exponencialmente.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Os valores $\pm 2^n$ crescem rápido, mas suas probabilidades $2^{-2n}$ caem na mesma taxa quadrática, mantendo $\text{Var}(X_k) = 1$ constante!`,
                  steps: [
                    r`Por simetria, $E[X_k] = 0$.`,
                    r`$\text{Var}(X_k) = E[X_k^2] = (-2^k)^2 2^{-(2k+1)} + (2^k)^2 2^{-(2k+1)} = 2^{2k} \cdot 2^{-2k} = 1$.`,
                    r`Pela independência, $\text{Var}(\bar{X}_n) = \frac{1}{n^2}\sum_{k=1}^n 1 = \frac{1}{n}$. Por Chebyshev, $P(|\bar{X}_n| > \varepsilon) \le \frac{1}{n\varepsilon^2} \to 0$.`
                  ],
                  pitfalls: r`As $X_k$ não são identicamente distribuídas, então a LGN para casos iid não pode ser citada diretamente — Chebyshev resolve!`,
                  shortcut: r`Chebyshev na média $\bar{X}_n$: se $E[X_k]=0$ e $\text{Var}(X_k) = 1$ constante, $\text{Var}(\bar{X}_n) = \frac{n}{n^2} = \frac{1}{n} \to 0 \implies \bar{X}_n \stackrel{P}{\to} 0$!`
                }
              }
            ]
          },
          {
            id: 'p6_d2',
            shortTitle: 'q.c. vs P vs D',
            title: 'Degrau 2 · Hierarquia q.c. → P → D, Borel-Cantelli e Contraexemplos',
            concept: {
              body: r`<ul>
                <li><strong>Hierarquia</strong>: $\text{q.c.} \implies P \implies D$ (e $D \implies P$ só quando o limite é <strong>constante</strong> $c$).</li>
                <li><strong>1º Lema de Borel-Cantelli</strong>: se $\sum P(A_n) < \infty$, então $P(A_n \text{ i.v.}) = 0$.</li>
                <li><strong>2º Lema de Borel-Cantelli</strong>: se $\sum P(A_n) = \infty$ <strong>e os $A_n$ são independentes</strong>, então $P(A_n \text{ i.v.}) = 1$.</li>
              </ul>`,
              intuition: r`Quando você tiver eventos independentes com probabilidade $1/n$ (série harmônica diverge) vs $1/n^2$ (série converge), pense imediatamente em Borel-Cantelli!`,
              shortcut: r`<strong>Escada e Borel-Cantelli:</strong> $\text{q.c.} \implies P \implies D$ (volta $D \implies P$ só para constante!). Se $\sum P(A_n) < \infty \implies$ q.c. pelo 1º Lema; se independentes e $\sum P(A_n) = \infty \implies$ falha q.c. pelo 2º Lema.`
            },
            example: {
              title: 'Exemplo Guiado · Uniformes U[0, aₙ] e o evento {Xₙ < 1}',
              body: r`<p>Se $X_n \sim U[0, a_n]$ independentes ($a_n \ge 1$), então $P(X_n < 1) = 1/a_n$.</p>
              <p>Se $a_n = n^2$: $\sum 1/n^2 < \infty \implies$ ocorre só um número finito de vezes q.c. (1º Borel-Cantelli).</p>
              <p>Se $a_n = n$: $\sum 1/n = \infty$ com independência $\implies$ ocorre infinitas vezes q.c. (2º Borel-Cantelli).</p>`
            },
            fixations: [
              {
                id: 'p6_d2_f1',
                level: 1,
                source: 'Aquecimento · D sem P',
                prompt: r`Sejam $X \sim \text{Exp}(2)$ e $X_n \sim \text{Exp}\left(\frac{2n}{n+1}\right)$ todas INDEPENDENTES. O que podemos concluir?`,
                hints: [
                  r`Compare a FDC $F_{X_n}(x) = 1 - e^{-\frac{2n}{n+1}x}$ com $F_X(x) = 1 - e^{-2x}$, e lembre que $X_n$ e $X$ são independentes.`
                ],
                options: [
                  r`$X_n \stackrel{D}{\to} X$ e portanto $X_n \stackrel{P}{\to} X$.`,
                  r`Não converge nem em distribuição.`,
                  r`$X_n \stackrel{D}{\to} X$, mas $X_n \not\stackrel{P}{\to} X$ porque são independentes e $X$ não é constante.`,
                  r`$X_n \stackrel{\text{q.c.}}{\to} X$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Convergência em distribuição depende só das marginais individuais; convergência em probabilidade exige que $X_n$ e $X$ fiquem próximas no mesmo experimento.`,
                  steps: [
                    r`Como $\frac{2n}{n+1} \to 2$, temos $F_{X_n}(x) \to 1 - e^{-2x} = F_X(x)$, logo $X_n \stackrel{D}{\to} X$.`,
                    r`Como $X_n \perp X$ e $X$ não é degenerada, $P(|X_n - X| > \varepsilon)$ não converge para $0$, logo não converge em $P$.`
                  ],
                  pitfalls: r`Assumir que $D \implies P$ sempre vale (só vale quando o limite é uma constante $c$!).`,
                  shortcut: r`Variáveis independentes que convergem em distribuição para variável não-constante ($X \sim \text{Exp}(2)$) NUNCA convergem em probabilidade!`
                }
              },
              {
                id: 'p6_d2_f2',
                level: 2,
                source: 'Aplicação · P sem q.c.',
                prompt: r`Sejam $X_1, X_2, \dots$ independentes com $P(X_n=1)=1/n$ e $P(X_n=0)=1-1/n$. Por que $X_n \stackrel{P}{\to} 0$, mas $X_n \not\to 0$ quase certamente?`,
                hints: [
                  r`Cheque $P(|X_n| > \varepsilon)$ para convergência em $P$.`,
                  r`Para q.c., analise a série $\sum P(X_n = 1)$ e aplique Borel-Cantelli.`
                ],
                options: [
                  r`Porque $E[X_n] = 1/n$ não tende a zero.`,
                  r`Porque $\sum (1/n)^2 < \infty$.`,
                  r`Na verdade converge quase certamente pelo 1º Lema de Borel-Cantelli.`,
                  r`$P(|X_n| > \varepsilon) = 1/n \to 0$ (converge em $P$); mas $\sum \frac{1}{n} = \infty$ com independência garante pelo 2º Lema de Borel-Cantelli que $X_n = 1$ infinitas vezes q.c.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Convergência em $P$ exige só que o termo geral $P(A_n) \to 0$; convergência quase certa exige que $\sum P(A_n) < \infty$ (ou no caso independente, falha se $\sum P(A_n) = \infty$).`,
                  steps: [
                    r`Para qualquer $\varepsilon \in (0,1)$, $P(|X_n - 0| > \varepsilon) = P(X_n = 1) = 1/n \to 0 \implies X_n \stackrel{P}{\to} 0$.`,
                    r`Como $\sum_{n=1}^\infty P(X_n = 1) = \sum \frac{1}{n} = \infty$ e os eventos são independentes, pelo 2º Lema de Borel-Cantelli $P(X_n = 1 \text{ i.v.}) = 1$.`,
                    r`Logo $X_n$ continua saltando para $1$ infinitas vezes e não converge q.c. para $0$.`
                  ],
                  pitfalls: r`Confundir $\lim 1/n = 0$ com $\sum 1/n < \infty$ é o erro que leva a achar que converge quase certamente.`,
                  shortcut: r`Padrão clássico ($P(X_n=1)=1/n$ independentes): $1/n \to 0 \implies$ converge em $P$, mas $\sum 1/n = \infty \implies$ falha q.c. pelo 2º Lema de Borel-Cantelli!`
                }
              }
            ]
          },
          {
            id: 'p6_d3',
            shortTitle: 'LFGN, TCL e Delta',
            title: 'Degrau 3 · LFGN, Correção de Continuidade e Método Delta',
            concept: {
              body: r`<ul>
                <li><strong>LFGN + CMT</strong>: para iid com $E|X_1|<\infty$, $\bar{X}_n \stackrel{\text{q.c.}}{\to} \mu$ e $g(\bar{X}_n) \stackrel{\text{q.c.}}{\to} g(\mu)$ se $g$ é contínua.</li>
                <li><strong>TCL</strong>: $\sqrt{n}(\bar{X}_n - \mu) \stackrel{D}{\to} N(0,\sigma^2)$. Ao aproximar probabilidade pontual discreta $P(S_n = k)$, use <strong>correção de continuidade</strong>: $P(k-0{,}5 \le S_n \le k+0{,}5)$.</li>
                <li><strong>Método Delta</strong>: se $\sqrt{n}(\bar{X}_n-\mu)\stackrel{D}{\to} N(0,\sigma^2)$, então $\sqrt{n}(g(\bar{X}_n)-g(\mu))\stackrel{D}{\to} N(0, [g'(\mu)]^2\sigma^2)$.</li>
              </ul>`,
              intuition: r`Para limites quase certos de produtos como $(\prod X_k)^{1/n}$, aplique $\ln$ para transformar o produto em uma média aritmética e use a LFGN!`,
              shortcut: r`<strong>Slutsky vs. Mapeamento Contínuo (CMT):</strong> 1 sequência com função contínua $g$ = CMT; 2 sequências ($X_n \stackrel{D}{\to} X$ e $Y_n \stackrel{P}{\to} c$) = Slutsky! Para $P(S_n = k)$ no TCL, use $[k-0{,}5,\; k+0{,}5]$.`
            },
            example: {
              title: 'Exemplo Guiado · Método Delta com g(x) = √x',
              body: r`<p>Se $\bar{X}_n$ tem $\mu = 4$ e $\sigma^2 = 9$, com $g(x) = \sqrt{x}$, temos $g'(x) = \frac{1}{2\sqrt{x}} \implies g'(4) = 1/4$.</p>
              <p>Logo $\sqrt{n}(\sqrt{\bar{X}_n} - 2) \stackrel{D}{\to} N\big(0,\; (1/4)^2 \cdot 9\big) = N(0,\; 9/16)$.</p>`
            },
            fixations: [
              {
                id: 'p6_d3_f1',
                level: 1,
                source: 'Aquecimento · Média Geométrica via LFGN',
                prompt: r`Para $X_1, \dots, X_n \stackrel{\text{iid}}{\sim} U(0,1)$, qual é o limite quase certo da média geométrica $G_n = \left(\prod_{k=1}^n X_k\right)^{1/n}$?`,
                hints: [
                  r`Tome $\ln G_n = \frac{1}{n}\sum_{k=1}^n \ln X_k$ e calcule $E[\ln X_1] = \int_0^1 \ln x\,dx$.`
                ],
                options: [
                  r`$e^{-1}$`,
                  r`$1/2$ (igual à média aritmética)`,
                  r`$0$`,
                  r`$e^{-1/2}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Aplicar o logaritmo transforma a média geométrica em média aritmética de $\ln X_k$, permitindo usar a LFGN.`,
                  steps: [
                    r`$\ln G_n = \frac{1}{n}\sum_{k=1}^n \ln X_k$.`,
                    r`$E[\ln X_1] = \int_0^1 \ln x\,dx = [x\ln x - x]_0^1 = -1$.`,
                    r`Pela LFGN, $\ln G_n \stackrel{\text{q.c.}}{\to} -1$; pela continuidade de $e^u$, $G_n \stackrel{\text{q.c.}}{\to} e^{-1} \approx 0{,}3679$.`
                  ],
                  pitfalls: r`Responder $1/2$ (média aritmética) esquece a Desigualdade de Jensen: $e^{E[\ln X]} < E[X]$.`,
                  shortcut: r`Média geométrica $(\prod X_k)^{1/n}$? Aplique $\ln$ para virar média aritmética $\frac{1}{n}\sum \ln X_k \stackrel{q.c.}{\to} E[\ln X_1] = -1$, e exponencie: $e^{-1}$!`
                }
              },
              {
                id: 'p6_d3_f2',
                level: 2,
                source: 'Aplicação · TCL com Correção de Continuidade',
                prompt: r`Se $X_k \stackrel{\text{iid}}{\sim} \text{Ber}(0{,}4)$ e queremos aproximar $P\left(\sum_{k=1}^{100} X_k = 50\right)$ pelo TCL, qual é a montagem correta?`,
                hints: [
                  r`Calcule média $\mu_S = np = 40$ e variância $\sigma_S^2 = np(1-p) = 24$.`,
                  r`Para aproximar $S_{100} = 50$ por uma Normal contínua, use o intervalo $[49{,}5;\; 50{,}5]$.`
                ],
                options: [
                  r`Usar $S_{100} \approx N(40, 24)$ e calcular $P(S_{100} = 50) = 0$.`,
                  r`Usar $S_{100} \approx N(40, 24)$ e calcular $P(49{,}5 \le S_{100} \le 50{,}5) = \Phi\left(\frac{10{,}5}{\sqrt{24}}\right) - \Phi\left(\frac{9{,}5}{\sqrt{24}}\right)$.`,
                  r`Usar $S_{100} \approx N(40, 24)$ e calcular $\Phi(10/\sqrt{24})$.`,
                  r`Usar $N(50, 24)$ sem correção.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Uma variável contínua tem probabilidade pontual zero; para aproximar um inteiro $k$ da Binomial pela Normal, expandimos para $[k-0{,}5,\; k+0{,}5]$.`,
                  steps: [
                    r`$E[S_{100}] = 100 \cdot 0{,}4 = 40$ e $\text{Var}(S_{100}) = 100 \cdot 0{,}4 \cdot 0{,}6 = 24$.`,
                    r`Com correção de continuidade: $P(49{,}5 \le S_{100} \le 50{,}5) \approx \Phi\left(\frac{50{,}5 - 40}{\sqrt{24}}\right) - \Phi\left(\frac{49{,}5 - 40}{\sqrt{24}}\right)$.`
                  ],
                  pitfalls: r`Avaliar diretamente $\Phi(10/\sqrt{24})$ daria $P(S_{100} \le 50)$, não a probabilidade pontual $P(S_{100} = 50)$.`,
                  shortcut: r`Probabilidade pontual $P(S_{100} = 50)$ na Binomial via TCL: sempre aplique correção de continuidade $[49{,}5;\; 50{,}5]$!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p6_cx1',
            title: 'Slutsky + LFGN + Método Delta na Exp(1/2)',
            represents: 'Arquétipo: Combinação de LFGN, TCL, Slutsky e Delta',
            statement: r`Sejam $Z_1, Z_2, \dots \stackrel{\text{iid}}{\sim} \text{Exp}(1/2)$ (portanto $E[Z_1] = 2$, $\text{Var}(Z_1) = 4$, e $E[Z_1^3] = \frac{3!}{(1/2)^3} = 48$).`,
            checkpoints: [
              {
                id: 'p6_cx1_s1',
                title: 'Etapa 1: Limite da média amostral Z̄ₙ',
                prompt: r`Qual é o limite de $\bar{Z}_n = \frac{Z_1+\dots+Z_n}{n}$ e o tipo mais forte de convergência garantido?`,
                hints: [
                  r`Calcule $E[\bar{X}_n] = \mu$ e $\text{Var}(\bar{X}_n) = \sigma^2/n$.`,
                  r`Como $S_n^2$ é consistente para $\sigma^2$, $S_n \stackrel{P}{\to} \sigma$ pelo Mapeamento Contínuo.`
                ],
                options: [
                  r`Converge apenas em distribuição para $2$.`,
                  r`Converge quase certamente para $1/2$.`,
                  r`Converge quase certamente (e portanto em $P$ e em $D$) para $2$.`,
                  r`Converge em probabilidade para $4$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Para médias amostrais de variáveis iid com esperança finita, a Lei Forte dos Grandes Números garante o modo mais forte de convergência (q.c.).`,
                  steps: [
                    r`Para $Z_1 \sim \text{Exp}(1/2)$, $E[Z_1] = \frac{1}{1/2} = 2 < \infty$.`,
                    r`Pela LFGN, $\bar{Z}_n \stackrel{\text{q.c.}}{\to} 2$ (que automaticamente implica $\stackrel{P}{\to} 2$ e $\stackrel{D}{\to} 2$).`
                  ],
                  pitfalls: r`Não confunda o parâmetro de taxa $\lambda = 1/2$ com a esperança $1/\lambda = 2$.`,
                  shortcut: r`Amostra iid com $E[Z_1] = 2 < \infty$: a Lei Forte (LFGN) garante $\bar{Z}_n \stackrel{q.c.}{\to} 2$ (que já implica $P$ e $D$!).`
                }
              },
              {
                id: 'p6_cx1_s2',
                title: 'Etapa 2: Limite de Vₙ via TCL + Slutsky',
                prompt: r`Para $V_n = \frac{\sqrt{n}(Z_1+\dots+Z_n - 2n)}{Z_1^3+\dots+Z_n^3}$, divida numerador e denominador por $n$ para obter $\frac{\sqrt{n}(\bar{Z}_n - 2)}{\frac{1}{n}\sum Z_i^3}$. Qual é o limite de $V_n$?`,
                hints: [
                  r`Escreva $T_n = \left(\frac{\bar{X}_n - \mu}{\sigma/\sqrt{n}}\right) \cdot \left(\frac{\sigma}{S_n}\right)$.`,
                  r`O 1º fator converge em distribuição para $N(0,1)$ (TCL), e o 2º converge em probabilidade para $1$.`
                ],
                options: [
                  r`$V_n \stackrel{P}{\to} 0$`,
                  r`$V_n \stackrel{D}{\to} N(0, 1/12)$`,
                  r`$V_n \stackrel{D}{\to} N(0, 4/48)$`,
                  r`$V_n \stackrel{D}{\to} N\left(0, \frac{1}{576}\right)$ (pois $\frac{4}{48^2} = \frac{1}{576}$)`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Dividir por $n$ transforma o numerador na estatística do TCL e o denominador em uma média amostral que converge para constante pela LFGN.`,
                  steps: [
                    r`Numerador: $\sqrt{n}(\bar{Z}_n - 2) \stackrel{D}{\to} N(0, 4)$ pelo TCL.`,
                    r`Denominador: $\frac{1}{n}\sum Z_i^3 \stackrel{\text{q.c.}}{\to} E[Z_1^3] = 48$ pela LFGN (logo também em $P$).`,
                    r`Por Slutsky, $V_n \stackrel{D}{\to} \frac{N(0,4)}{48} \sim N\left(0, \frac{4}{48^2}\right) = N\left(0, \frac{1}{576}\right)$.`
                  ],
                  pitfalls: r`Dividir a variância por $48$ em vez de $48^2$ esquece que $\text{Var}(X/c) = \text{Var}(X)/c^2$.`,
                  shortcut: r`Divida numerador e denominador por $n$: numerador vai a $N(0,4)$ pelo TCL, denominador vai à constante $E[Z_1^3] = 48$ pela LFGN $\implies$ Slutsky!`
                }
              },
              {
                id: 'p6_cx1_s3',
                title: 'Etapa 3: Limite de Uₙ = √n(Z̄ₙ² - 4) e sua FC limite',
                prompt: r`Aplicando o Método Delta em $U_n = \sqrt{n}(\bar{Z}_n^2 - 4)$, qual é o limite em distribuição de $U_n$ e $\lim_{n\to\infty} \varphi_{U_n}(t)$?`,
                hints: [
                  r`Qual distribuição aparece como limite na Etapa 2: $t_{n-1}$ ou $N(0,1)$?`,
                  r`Lembre que $t_{n-1}$ só é exata quando a população é Normal; quando $n \to \infty$ sem Normalidade, $T_n \stackrel{d}{\to} N(0,1)$!`
                ],
                options: [
                  r`$U_n \stackrel{D}{\to} N(0, 64)$ e $\lim \varphi_{U_n}(t) = e^{-32t^2}$`,
                  r`$U_n \stackrel{D}{\to} N(0, 16)$ e $\lim \varphi_{U_n}(t) = e^{-8t^2}$`,
                  r`$U_n \stackrel{P}{\to} 0$ e $\lim \varphi_{U_n}(t) = 1$`,
                  r`$U_n \stackrel{D}{\to} N(0, 4)$ e $\lim \varphi_{U_n}(t) = e^{-2t^2}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Aplicamos o Método Delta com $g(x)=x^2$ (ou fatoramos $\bar{Z}_n^2-4 = (\bar{Z}_n-2)(\bar{Z}_n+2)$ via Slutsky) e usamos o Teorema da Continuidade de Lévy.`,
                  steps: [
                    r`Com $g(x) = x^2$, $g'(x) = 2x \implies g'(2) = 4$.`,
                    r`Pelo Método Delta, $U_n = \sqrt{n}(g(\bar{Z}_n) - g(2)) \stackrel{D}{\to} N(0, 4^2 \cdot 4) = N(0, 64)$.`,
                    r`Pelo Teorema de Lévy, $\varphi_{U_n}(t) \to \varphi_{N(0,64)}(t) = e^{-64t^2/2} = e^{-32t^2}$.`
                  ],
                  pitfalls: r`Esquecer o fator $1/2$ no expoente da FC da Normal daria $e^{-64t^2}$ em vez de $e^{-32t^2}$.`,
                  shortcut: r`No Método Delta para $g(x)=x^2$ em $\mu=2$: $g'(2)=4 \implies$ multiplique a variância assintótica $4$ por $4^2 = 16$, dando $N(0, 64)$!`
                }
              }
            ]
          },
          {
            id: 'p6_cx2',
            title: 'Denominador Aleatório e Método Delta Logarítmico',
            represents: 'Arquétipo: Slutsky com raiz no denominador e Delta em ln(X̄)',
            statement: r`Duas aplicações clássicas de prova: (I) $X_i$ iid com $E[X_1]=0, E[X_1^2]=2$ e $Z_n = \frac{\sum X_i}{\sqrt{\sum X_i^2}}$; (II) $X_k \stackrel{\text{iid}}{\sim} U(0,\theta)$ ($\theta>0$) e $Y_n = \sqrt{n}\ln\left(\frac{2\bar{X}_n}{\theta}\right)$.`,
            checkpoints: [
              {
                id: 'p6_cx2_s1',
                title: 'Etapa 1: Reescrever Zₙ para aplicar Slutsky',
                prompt: r`Dividindo numerador e denominador de $Z_n$ por $\sqrt{2n}$, obtemos $Z_n = \frac{\sum X_i / \sqrt{2n}}{\sqrt{\frac{1}{2n}\sum X_i^2}}$. Qual é o limite em distribuição de $Z_n$?`,
                hints: [
                  r`Pelo TCL (com $\mu=0$ e $\sigma^2 = 2$), $\frac{\sum X_i}{\sqrt{2n}} \stackrel{D}{\to} N(0, 1)$.`,
                  r`Pela LFGN + CMT, $\sqrt{\frac{1}{2n}\sum X_i^2} \stackrel{\text{q.c.}}{\to} \sqrt{\frac{2}{2}} = 1$.`,
                  r`Conclua por Slutsky.`
                ],
                options: [
                  r`$Z_n \stackrel{D}{\to} N(0, 2)$`,
                  r`$Z_n \stackrel{D}{\to} N(0, 1)$`,
                  r`$Z_n \stackrel{P}{\to} 0$`,
                  r`$Z_n \stackrel{D}{\to} N(0, 1/2)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Padronizar ambos os lados por $\sqrt{2n}$ faz o numerador convergir para $N(0,1)$ e o denominador para a constante $1$.`,
                  steps: [
                    r`$\text{Var}(X_1) = E[X_1^2] - 0^2 = 2$, logo pelo TCL $\frac{\sum X_i}{\sqrt{2n}} \stackrel{D}{\to} N(0,1)$.`,
                    r`Pela LFGN, $\frac{1}{n}\sum X_i^2 \stackrel{\text{q.c.}}{\to} 2 \implies \sqrt{\frac{1}{2n}\sum X_i^2} \stackrel{\text{q.c.}}{\to} 1$ (CMT).`,
                    r`Por Slutsky, $Z_n \stackrel{D}{\to} \frac{N(0,1)}{1} = N(0,1)$.`
                  ],
                  pitfalls: r`Dividir apenas por $\sqrt{n}$ (sem o $\sqrt{2}$) daria $N(0,2)/\sqrt{2}$, que no fim também simplifica para $N(0,1)$.`,
                  shortcut: r`Divida em cima e embaixo por $\sqrt{2n}$: $\frac{\sum X_i/\sqrt{2n}}{\sqrt{\frac{1}{2n}\sum X_i^2}} \implies \frac{N(0,1)}{\sqrt{1}} = N(0,1)$ por Slutsky!`
                }
              },
              {
                id: 'p6_cx2_s2',
                title: 'Etapa 2: Média, variância de U(0,θ) e escolha de g(x)',
                prompt: r`Para $X_k \sim U(0,\theta)$, temos $\mu = \theta/2$ e $\sigma^2 = \theta^2/12$. Escrevendo $Y_n = \sqrt{n}\big(g(\bar{X}_n) - g(\mu)\big)$ com $g(x) = \ln(2x/\theta)$, quanto valem $g(\mu)$ e $g'(\mu)$?`,
                hints: [
                  r`$g(\theta/2) = \ln\left(\frac{2(\theta/2)}{\theta}\right) = \ln(1)$.`,
                  r`Escreva $g(x) = \ln x + \ln(2/\theta)$ antes de derivar.`,
                  r`$g'(x) = 1/x$, avaliado em $x = \theta/2$.`
                ],
                options: [
                  r`$g(\mu) = 0$ e $g'(\mu) = \frac{\theta}{2}$`,
                  r`$g(\mu) = 1$ e $g'(\mu) = \frac{1}{\theta}$`,
                  r`$g(\mu) = 0$ e $g'(\mu) = \frac{2}{\theta}$`,
                  r`$g(\mu) = 0$ e $g'(\mu) = \frac{1}{2\theta}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Separar $\ln(2x/\theta) = \ln x + \ln(2/\theta)$ evita errar a regra da cadeia na derivada.`,
                  steps: [
                    r`<strong>Passo 1 (Calcular $g(\mu)$):</strong> Como $\mu = \theta/2$ e $g(x) = \ln(2x/\theta)$, substituindo temos $g(\theta/2) = \ln\left(\frac{2(\theta/2)}{\theta}\right) = \ln(1) = 0$.`,
                    r`<strong>Passo 2 (Derivar $g(x)$ em $\mu$):</strong> Escrevendo $g(x) = \ln x + \ln(2/\theta)$, temos $g'(x) = \frac{1}{x}$, logo $g'(\theta/2) = \frac{1}{\theta/2} = \frac{2}{\theta}$.`
                  ],
                  pitfalls: r`Esquecer de inverter $\theta/2$ para $2/\theta$ é um deslize clássico.`,
                  shortcut: r`Separe $\ln(2x/\theta) = \ln x + \ln(2/\theta)$ antes de derivar: assim $g'(x) = 1/x$ sai instantâneo sem errar a regra da cadeia!`
                }
              },
              {
                id: 'p6_cx2_s3',
                title: 'Etapa 3: Limite em distribuição de Yₙ',
                prompt: r`Aplicando o Método Delta com $\sigma^2 = \theta^2/12$ e $g'(\mu) = 2/\theta$, qual é o limite em distribuição de $Y_n$?`,
                hints: [
                  r`Para cada $\omega \in (0, 1)$, quando $n > 1/\omega$, temos $\omega > 1/n$, logo $X_n(\omega) = 0$ definitivamente.`,
                  r`Logo $X_n(\omega) \to 0$ para todo $\omega \in (0, 1)$ (converge quase certamente!).`
                ],
                options: [
                  r`$Y_n \stackrel{D}{\to} N(0, \theta^2/12)$`,
                  r`$Y_n \stackrel{D}{\to} N(0, 4/3)$`,
                  r`$Y_n \stackrel{D}{\to} N(0, 1/12)$`,
                  r`$Y_n \stackrel{D}{\to} N(0, 1/3)$ (independente de $\theta$!)`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`O Método Delta multiplica $\sigma^2$ por $[g'(\mu)]^2$, eliminando o parâmetro desconhecido $\theta$ (quantidade pivotal assintótica).`,
                  steps: [
                    r`$[g'(\theta/2)]^2 \sigma^2 = \left(\frac{2}{\theta}\right)^2 \cdot \frac{\theta^2}{12} = \frac{4}{\theta^2} \cdot \frac{\theta^2}{12} = \frac{4}{12} = \frac{1}{3}$.`,
                    r`Portanto $Y_n \stackrel{D}{\to} N(0, 1/3)$.`
                  ],
                  pitfalls: r`Esquecer de elevar $g'(\mu)$ ao quadrado daria $\frac{2}{\theta}\cdot\frac{\theta^2}{12} = \frac{\theta}{6}$, mantendo $\theta$ indevidamente.`,
                  shortcut: r`No Método Delta, $[g'(\theta/2)]^2 \sigma^2 = (4/\theta^2)(\theta^2/12) = 1/3$: o parâmetro $\theta$ cancela completamente!`
                }
              }
            ]
          }
        ]
      }
    ],

    // =========================================================================
    // CONCEITOS & INTERPRETAÇÕES (PROB 2)
    // =========================================================================
    interpretations: {
      cards: [
        {
          title: '1. Independência vs. Fatoração da Densidade',
          topic: 'Vetores Aleatórios',
          meaning: r`Fatorar $f(x,y) = g(x)h(y)$ só garante independência se o <strong>suporte conjunto for um retângulo cartesiano</strong> $A \times B$. Se houver restrição cruzada entre $x$ e $y$ (como $0 \le x < y < 2$ ou $x+y \le 1$), as variáveis NÃO são independentes.`,
          goodModel: r`"Como o suporte $0 \le x < y$ não é um produto cartesiano, $f(x,y)$ não pode fatorar em $f_X(x)f_Y(y)$ em todo $\mathbb{R}^2$; logo, $X$ e $Y$ são dependentes."`,
          badTrap: r`NUNCA olhe apenas para a fórmula algébrica (como $f(x,y) = \frac{xy}{2}$ ou $8xy$) esquecendo de checar se o suporte tem bordas inclinadas ou curvas.`
        },
        {
          title: '2. Dependência Funcional vs. Independência Probabilística',
          topic: 'Transformações',
          meaning: r`Duas variáveis podem ser construídas a partir da mesma variável aleatória e ainda assim serem <strong>probabilisticamente independentes</strong> — como $U = X$ e $V = XY$ quando $X, Y \in \{-1,1\}$ simétricas.`,
          goodModel: r`"Embora $V = XY$ dependa funcionalmente de $X$, saber o valor de $U = X$ não altera a distribuição condicional de $V$; portanto, $P(U=u, V=v) = P(U=u)P(V=v)$ para todo par $(u,v)$."`,
          badTrap: r`Não conclua automaticamente que $U$ e $V$ são dependentes só porque $X$ aparece nas duas expressões.`
        },
        {
          title: '3. Não-Correlacionadas (Cov = 0) vs. Independentes',
          topic: 'Covariância',
          meaning: r`$\text{Cov}(X,Y) = 0$ mede apenas ausência de <strong>relação linear</strong>. Independência implica $\text{Cov}(X,Y) = 0$, mas a recíproca é FALSA (exceção famosa: vetor Normal bivariado).`,
          goodModel: r`"$X$ e $Y$ podem ter $\text{Cov}(X,Y) = 0$ e ainda assim serem dependentes de forma não linear (como $Y = X^2$ com $X$ simétrica em torno de zero)."`,
          badTrap: r`NUNCA escreva: "Como $\text{Cov}(X,Y) = 0$, então $X$ e $Y$ são independentes".`
        },
        {
          title: '4. Significado do Jacobiano |J|',
          topic: 'Método do Jacobiano',
          meaning: r`Ao mudar de $(X,Y)$ para $(U,V)$, áreas infinitesimais $dx\,dy$ esticam ou encolhem pelo fator $|\det \frac{\partial(x,y)}{\partial(u,v)}|$. Sem multiplicar por $|J|$, a nova integral não fecha em $1$.`,
          goodModel: r`"O fator $|J|$ corrige a distorção local de área/volume da transformação, e o novo suporte traduz todas as desigualdades de $(x,y)$ para $(u,v)$."`,
          badTrap: r`Não esqueça o módulo $|J|$ (densidade nunca é negativa!) nem de somar os ramos quando a transformação não for bijetora (como $Z=X^2+Y^2, W=X/Y$).`
        },
        {
          title: '5. Estatísticas de Ordem: Série vs. Paralelo',
          topic: 'Estatísticas de Ordem',
          meaning: r`Em confiabilidade, um sistema em <strong>série</strong> funciona enquanto todos funcionam (falha no <strong>mínimo</strong> $Y_1 = \min X_i$). Um sistema em <strong>paralelo</strong> funciona enquanto ao menos um funciona (falha no <strong>máximo</strong> $Y_n = \max X_i$).`,
          goodModel: r`"Para componentes em série com vidas $\text{Exp}(\lambda_i)$ independentes, o tempo até a falha é $Y_1 \sim \text{Exp}(\lambda_1+\dots+\lambda_n)$, reduzindo a vida média do sistema."`,
          badTrap: r`Não confunda a distribuição do mínimo de exponenciais (que ainda é Exponencial) com o mínimo ou soma de outros modelos.`
        },
        {
          title: '6. Esperança Condicional E[Y|X] e Fórmula EVA',
          topic: 'Condicional & Variância',
          meaning: r`$E[Y|X]$ é uma <strong>variável aleatória</strong> função de $X$ (sua média é $E[Y]$ pela Lei da Torre). A Fórmula EVA $\text{Var}(Y) = E[\text{Var}(Y|X)] + \text{Var}(E[Y|X])$ soma a variância <em>dentro</em> dos cenários com a variância <em>entre</em> as médias dos cenários.`,
          goodModel: r`"Ao escolher um parâmetro $X$ aleatoriamente e depois sortear $Y|X$, a variância total de $Y$ incorpora tanto a incerteza condicional quanto a variação causada por $X$."`,
          badTrap: r`Não trate $E[Y|X]$ como uma constante numérica ao calcular $\text{Var}(Y)$ — esquecer $\text{Var}(E[Y|X])$ subestima a variabilidade real.`
        },
        {
          title: '7. Função Característica: Unicidade e Armadilhas',
          topic: 'Função Característica',
          meaning: r`Toda VA possui Função Característica $\varphi_X(t) = E[e^{itX}]$, que determina unicamente a distribuição. Porém, $\varphi_X^{(k)}(0)$ só existe se $E[|X|^k] < \infty$ (ex: Cauchy tem $\varphi(t) = e^{-|t|}$ com bico em $t=0$ porque não tem média).`,
          goodModel: r`"Pelo Teorema da Unicidade, se $\varphi_{Z-W}(t) = \frac{\lambda^2}{\lambda^2+t^2}$, concluímos que $Z-W \sim \text{Laplace}(0, 1/\lambda)$."`,
          badTrap: r`NUNCA afirme que $\varphi_{X+Y}(t) = \varphi_X(t)\varphi_Y(t)$ garante independência entre $X$ e $Y$ (ex: $X+X$ na Cauchy satisfaz $\varphi_{2X}(t) = [\varphi_X(t)]^2$).`
        },
        {
          title: '8. Hierarquia das Convergências (q.c. → P → D)',
          topic: 'Teoremas Limite',
          meaning: r`Convergência <strong>quase certa</strong> implica em <strong>probabilidade</strong>, que implica em <strong>distribuição</strong>. A volta $D \implies P$ só vale quando o limite é uma <strong>constante</strong> $c$.`,
          goodModel: r`"Como $X_n \stackrel{D}{\to} X$ com $X$ não-degenerada e todas independentes, $X_n$ NÃO converge em probabilidade para $X$; já se $Y_n \stackrel{D}{\to} c$ (constante), então $Y_n \stackrel{P}{\to} c$."`,
          badTrap: r`Não confunda $P(|X_n|>\varepsilon)\to 0$ (convergência em $P$) com $\sum P(|X_n|>\varepsilon) < \infty$ (Borel-Cantelli para q.c. — se $\sum 1/n = \infty$ com independência, falha q.c.!).`
        }
      ],
      quiz: [
        {
          id: 'prob_interp_q1',
          level: 1,
          source: 'Conceito · Independência',
          prompt: r`Uma densidade conjunta é dada por $f(x,y) = c\, x y$ na região $0 < x < y < 1$. Sem fazer nenhuma integral, já podemos afirmar que $X$ e $Y$:`,
          hints: [r`Observe se o suporte $0 < x < y < 1$ é um retângulo ou um triângulo.`],
          options: [
            r`São independentes, porque a expressão $c\, x y$ fatora em função de $x$ vezes função de $y$.`,
            r`NÃO são independentes, porque o suporte $0 < x < y < 1$ é triangular (não é um retângulo cartesiano).`,
            r`São independentes apenas se $c = 8$.`,
            r`Têm covariância igual a zero.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Independência exige fatoração da fórmula EM CONJUNTO com um suporte retangular $A \times B$.`,
            steps: [
              r`Na região $0 < x < y < 1$, se sabemos que $X = 0{,}8$, então $Y$ só pode variar em $(0{,}8,\; 1)$.`,
              r`Como o intervalo possível de $Y$ muda conforme $X$, as variáveis são dependentes.`
            ],
            pitfalls: r`Olhar apenas para o produto $xy$ sem checar as desigualdades do suporte leva à conclusão errada de independência.`,
                  shortcut: r`Suporte triangular ($0 < x < y < 1$) $\implies$ dependentes sem fazer nenhuma integral!`
          }
        },
        {
          id: 'prob_interp_q2',
          level: 1,
          source: 'Conceito · Dependência Funcional',
          prompt: r`Se $U$ e $V$ são duas variáveis aleatórias construídas a partir da mesma variável $X$ (por exemplo, $U=X$ e $V=XY$), então:`,
          hints: [r`Lembre do exemplo clássico com $X, Y \in \{-1, 1\}$ equiprováveis.`],
          options: [
            r`Elas são obrigatoriamente dependentes sempre que compartilham $X$.`,
            r`Elas são independentes apenas se $E[X] \neq 0$.`,
            r`Elas PODEM ser independentes probabilisticamente, dependendo das distribuições envolvidas.`,
            r`Sua covariância nunca pode ser zero.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Independência é uma propriedade da distribuição conjunta $P(U=u,V=v) = P(U=u)P(V=v)$, não da aparência algébrica das fórmulas.`,
            steps: [
                    r`<strong>Passo 1 (Analisar o caso clássico):</strong> Tome $X, Y \in \{-1, 1\}$ independentes com prob. $1/2$ cada, e defina $U = X$ e $V = XY$.`,
                    r`<strong>Passo 2 (Checar a conjunta):</strong> Para quaisquer $u, v \in \{-1, 1\}$, $P(U=u, V=v) = P(X=u)P(Y=v/u) = \frac{1}{2}\cdot\frac{1}{2} = \frac{1}{4} = P(U=u)P(V=v)$, provando que podem ser independentes!`
                  ],
            pitfalls: r`Confundir "dependência funcional" (fórmula) com "dependência estatística" é um erro conceitual comum.`,
                  shortcut: r`Mesma fórmula/variável de origem não impede independência: teste sempre $P(U=u, V=v) = P(U=u)P(V=v)$!`
          }
        },
        {
          id: 'prob_interp_q3',
          level: 1,
          source: 'Conceito · Covariância vs Independência',
          prompt: r`Qual afirmação sobre correlação e independência está CORRETA?`,
          hints: [r`Pense no exemplo $Y = X^2$ com $X \sim N(0,1)$.`],
          options: [
            r`$\text{Cov}(X,Y) = 0$ sempre implica independência.`,
            r`Se $\rho_{X,Y} = -1$, então $X$ e $Y$ são independentes.`,
            r`Variáveis dependentes sempre têm $\text{Cov}(X,Y) \neq 0$.`,
            r`Independência sempre implica $\text{Cov}(X,Y) = 0$, mas $\text{Cov}(X,Y) = 0$ não garante independência em geral.`
          ],
          correctIndex: 3,
          explanation: {
            idea: r`A covariância detecta apenas dependência <em>linear</em>; relações quadráticas ou simétricas podem ter $\text{Cov} = 0$.`,
            steps: [
              r`Se $X \perp Y$, então $E[XY] = E[X]E[Y] \implies \text{Cov}(X,Y) = 0$.`,
              r`Na volta, para $X \sim N(0,1)$ e $Y = X^2$, $\text{Cov}(X,Y) = E[X^3] - 0 = 0$, mesmo $Y$ sendo função determinística de $X$!`
            ],
            pitfalls: r`A equivalência $\text{Cov}=0 \iff \text{Independência}$ só vale quando $(X,Y)$ tem distribuição Normal Bivariada.`,
                  shortcut: r`$\text{Cov}=0$ só mede relação LINEAR; em $Y = X^2$ (parábola simétrica), $\text{Cov}(X, X^2)=0$ mesmo com dependência total!`
          }
        },
        {
          id: 'prob_interp_q4',
          level: 2,
          source: 'Conceito · Jacobiano',
          prompt: r`Ao aplicar o Método do Jacobiano para encontrar a densidade conjunta de $(U,V)$ a partir de $(X,Y)$, qual cuidado é indispensável além de derivar?`,
          hints: [r`Pense nos passos 2 e 3 da receita do Jacobiano.`],
          options: [
            r`Traduzir todas as desigualdades do suporte de $(x,y)$ para $(u,v)$ e tomar o valor absoluto $|J|$.`,
            r`Calcular a integral dupla em $(x,y)$ antes de inverter.`,
            r`Garantir que $J$ seja sempre positivo antes de tirar o determinante.`,
            r`Assumir que o novo suporte é sempre $(0,\infty)^2$.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`A fórmula sem o suporte correto e sem o módulo em $|J|$ gera limites errados nas marginais ou densidades negativas.`,
            steps: [
              r`O módulo $|J|$ corrige eventuais trocas de orientação (como $U=X+Y, V=X-Y$, onde $J = -1/2$).`,
              r`As desigualdades do domínio original (ex: $0 < x < 1, 0 < y < 1$) devem ser reescritas em $u$ e $v$.`
            ],
            pitfalls: r`Muitos erros em provas acontecem integrando $f_{U,V}$ nos limites errados por não desenhar/traduzir o novo suporte.`,
                  shortcut: r`Densidade NUNCA pode ser negativa — o módulo $|J|$ garante fator positivo de área e o novo suporte fixa os limites!`
          }
        },
        {
          id: 'prob_interp_q5',
          level: 1,
          source: 'Conceito · Estatísticas de Ordem',
          prompt: r`Um sistema tem duas baterias independentes com vida $\text{Exp}(\lambda)$ ligadas em <strong>série</strong> (se uma falha, o sistema para). O tempo de vida do sistema segue:`,
          hints: [r`Ligação em série equivale ao mínimo ou ao máximo?`],
          options: [
            r`O máximo $Y_2 = \max(X_1, X_2)$, com vida média maior.`,
            r`O mínimo $Y_1 = \min(X_1, X_2) \sim \text{Exp}(2\lambda)$, com vida média menor que a de uma bateria isolada.`,
            r`A soma $X_1 + X_2 \sim \text{Gama}(2, \lambda)$.`,
            r`$\text{Exp}(\lambda/2)$.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Em série, o sistema dura exatamente até a primeira falha ($Y_1 = \min X_i$).`,
            steps: [
              r`$P(Y_1 > t) = P(X_1 > t)P(X_2 > t) = e^{-\lambda t}e^{-\lambda t} = e^{-2\lambda t}$.`,
              r`Logo $Y_1 \sim \text{Exp}(2\lambda)$, com média $1/(2\lambda) < 1/\lambda$.`
            ],
            pitfalls: r`Não confunda série (mínimo $\to \text{Exp}(2\lambda)$) com paralelo (máximo) ou standby (soma $\to \text{Gama}(2,\lambda)$).`,
                  shortcut: r`Sistema em série = mínimo $Y_1 = \min X_i$: na $\text{Exp}(\lambda)$ iid, a taxa soma para $2\lambda$ e a média cai pela metade!`
          }
        },
        {
          id: 'prob_interp_q6',
          level: 2,
          source: 'Conceito · Torre e EVA',
          prompt: r`Na Fórmula EVA, $\text{Var}(Y) = E[\text{Var}(Y|X)] + \text{Var}(E[Y|X])$, o termo $\text{Var}(E[Y|X])$ representa:`,
          hints: [r`Lembre que $E[Y|X]$ é uma variável aleatória que varia conforme $X$.`],
          options: [
            r`A variância residual dentro de um único valor fixo de $X$.`,
            r`Um termo que é sempre igual a zero pela Lei da Torre.`,
            r`A variabilidade de $Y$ explicada pela oscilação da média condicional entre diferentes cenários de $X$.`,
            r`A covariância entre $X$ e $Y$.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`A Fórmula EVA decompõe a variabilidade total em variabilidade "dentro dos grupos" ($E[\text{Var}]$) + variabilidade "entre grupos" ($\text{Var}(E)$).`,
            steps: [
                    r`<strong>Passo 1 (Interpretar a Lei EVA):</strong> Na decomposição $\text{Var}(Y) = E[\text{Var}(Y\mid X)] + \text{Var}(E[Y\mid X])$, cada valor $X=x$ define um subgrupo com média $E[Y\mid X=x]$.`,
                    r`<strong>Passo 2 (Significado do segundo termo):</strong> $\text{Var}(E[Y\mid X])$ mede o quanto essas médias condicionais oscilam quando $X$ varia — isto é, a variabilidade entre os cenários/grupos de $X$.`
                  ],
            pitfalls: r`Se $\text{Var}(E[Y|X]) = 0$, isso significa que a média condicional é constante (não depende de $X$).`,
                  shortcut: r`Na Fórmula EVA, $\text{Var}(Y) = \text{variância DENTRO dos grupos } (E[\text{Var}]) + \text{variância ENTRE as médias dos grupos } (\text{Var}(E))$!`
          }
        },
        {
          id: 'prob_interp_q7',
          level: 2,
          source: 'Conceito · Função Característica',
          prompt: r`A Função Característica da $\text{Cauchy}(0,1)$ é $\varphi(t) = e^{-|t|}$. O fato de não ser diferenciável em $t = 0$ reflete que:`,
          hints: [r`Qual condição é necessária para valer $E[X] = \varphi'(0)/i$?`],
          options: [
            r`A Cauchy não possui Função Característica bem definida.`,
            r`A média da Cauchy é igual a $0$.`,
            r`A Cauchy é uma distribuição discreta.`,
            r`A distribuição Cauchy não possui esperança finita ($E[|X|] = \infty$), logo $\varphi'(0)$ não existe.`
          ],
          correctIndex: 3,
          explanation: {
            idea: r`A suavidade (derivabilidade) de $\varphi_X(t)$ na origem está diretamente ligada à existência dos momentos de $X$.`,
            steps: [
              r`À direita de $0$, a derivada de $e^{-t}$ é $-1$; à esquerda, a derivada de $e^{+t}$ é $+1$.`,
              r`Como os limites laterais diferem, $\varphi'(0)$ não existe — consistente com $\int_{-\infty}^\infty \frac{|x|}{\pi(1+x^2)}\,dx = \infty$.`
            ],
            pitfalls: r`A Função Característica sempre existe para toda VA (ao contrário da FGM), mas suas derivadas em $0$ só existem quando os respectivos momentos são finitos.`,
                  shortcut: r`Cauchy tem $\varphi(t) = e^{-|t|}$ com bico em $t=0$ (não derivável) $\iff$ não tem esperança finita ($E|X| = \infty$)!`
          }
        },
        {
          id: 'prob_interp_q8',
          level: 2,
          source: 'Conceito · Convergências',
          prompt: r`Se uma sequência de variáveis aleatórias satisfaz $X_n \stackrel{D}{\to} 5$ (onde $5$ é uma constante), o que podemos garantir automaticamente?`,
          hints: [r`Quando vale a recíproca $D \implies P$?`],
          options: [
            r`Que também vale $X_n \stackrel{P}{\to} 5$, pois convergência em distribuição para uma constante implica convergência em probabilidade.`,
            r`Que também vale $X_n \stackrel{\text{q.c.}}{\to} 5$.`,
            r`Que $X_n$ é igual a $5$ para todo $n$ grande.`,
            r`Nada, pois distribuição nunca implica probabilidade.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`Embora em geral $D \not\Rightarrow P$, o caso de limite constante (degenerado) é a grande exceção onde $D \iff P$.`,
            steps: [
              r`$P(|X_n - 5| > \varepsilon) = P(X_n < 5 - \varepsilon) + P(X_n > 5 + \varepsilon) \le F_n(5-\varepsilon) + [1 - F_n(5+\varepsilon)]$.`,
              r`Como $F_X(x)$ vale $0$ em $5-\varepsilon$ e $1$ em $5+\varepsilon$ (pontos de continuidade), ambos os termos vão a $0$.`
            ],
            pitfalls: r`Note que $D \implies P$ quando o limite é constante, mas ainda NÃO implica convergência quase certa sem hipótese adicional.`,
                  shortcut: r`Convergência em distribuição para uma CONSTANTE ($X_n \stackrel{D}{\to} 5$) é o único caso em que $D \implies P$ vale de volta!`
          }
        }
      ]
    },

    summaries: {
      decisionTree: [
        { question: 'Preciso achar k ou marginais em 2D?', answer: r`Integre $f(x,y)$ no suporte $R$. Desenhe $R$: fatia vertical ($dy$) dá $f_X(x)$; fatia horizontal ($dx$) dá $f_Y(y)$.` },
        { question: 'Como provar independência de (X, Y)?', answer: r`Verifique se o suporte é retangular $A \times B$ E se $f(x,y) = g(x)h(y)$ (ou $F(x,y) = F_X(x)F_Y(y)$). Se o suporte tiver curva/reta cruzada ($x < y$), NÃO são independentes.` },
        { question: 'Preciso da densidade de U=g₁(X,Y), V=g₂(X,Y)?', answer: r`Inverta para $x(u,v), y(u,v)$, ache $|J| = |\det \frac{\partial(x,y)}{\partial(u,v)}|$ e traduza TODAS as desigualdades do suporte.` },
        { question: 'Experimento em 2 etapas ou soma aleatória?', answer: r`Use Lei da Torre $E[Y] = E[E[Y|X]]$ e Fórmula EVA $\text{Var}(Y) = E[\text{Var}(Y|X)] + \text{Var}(E[Y|X])$.` },
        { question: 'Convergência q.c. vs P vs D?', answer: r`q.c.: LFGN ou Borel-Cantelli ($\sum P(A_n) < \infty$). P: Chebyshev ou LGN. D: TCL, Método Delta, Slutsky ou Lévy ($\varphi_n \to \varphi$).` }
      ],
      cards: [
        { title: 'Vetor Aleatório & Suportes', body: r`$F_X(x) = \lim_{y\to\infty} F(x,y)$; $f(x,y) = \frac{\partial^2 F}{\partial x\partial y}$; $f_X(x) = \int f(x,y)\,dy$.` },
        { title: 'Jacobiano 2D', body: r`$f_{U,V}(u,v) = f_{X,Y}(x(u,v), y(u,v))\,|\det \frac{\partial(x,y)}{\partial(u,v)}|$ no novo suporte.` },
        { title: 'Estatísticas de Ordem', body: r`$f_{Y_1}(y) = n[1-F(y)]^{n-1}f(y)$; $f_{Y_n}(y) = n[F(y)]^{n-1}f(y)$; mínimo de Exp($\lambda_i$) é Exp($\sum \lambda_i$).` },
        { title: 'Condicional, Torre & EVA', body: r`$f(y|x) = \frac{f(x,y)}{f_X(x)}$; $E[Y] = E[E[Y|X]]$; $\text{Var}(Y) = E[\text{Var}(Y|X)] + \text{Var}(E[Y|X])$. Covariância: $\text{Cov}(X,Y) = E[XY]-E[X]E[Y]$.` },
        { title: 'Função Característica', body: r`$\varphi_X(0)=1$, $|\varphi_X(t)|\le 1$, $\varphi(-t)=\overline{\varphi(t)}$, $E[X^k] = \varphi^{(k)}(0)/i^k$.` },
        { title: 'Teoremas Limite', body: r`TCL: $\sqrt{n}(\bar{X}_n-\mu)\stackrel{D}{\to}N(0,\sigma^2)$; Delta: $\sqrt{n}(g(\bar{X}_n)-g(\mu))\stackrel{D}{\to}N(0,[g'(\mu)]^2\sigma^2)$.` }
      ],
      shortcuts: [
        {
          title: '1. Independência em 3 Segundos',
          trigger: r`Decidir se $X$ e $Y$ são independentes dada $f(x,y)$`,
          trick: r`<ol><li>Cheque o suporte: se NÃO for um retângulo (ex: $0 < x < y < 2$ ou $x+y \le 1$), já são <strong>dependentes</strong>!</li><li>Se for retângulo, veja se $f(x,y)$ fatora em $g(x)h(y)$.</li></ol>`,
          example: r`Em $0 < y < x < 1$, já responde "não são independentes" sem integrar!`
        },
        {
          title: '2. Regra das Fatias para Integrais Duplas',
          trigger: r`Achar marginais $f_X(x)$ e $f_Y(y)$ em regiões triangulares/parabólicas`,
          trick: r`<ul><li>Para $f_X(x)$ (integra $dy$): trace uma <strong>linha vertical</strong> no $x$ fixo e leia o piso e o teto de $y$.</li><li>Para $f_Y(y)$ (integra $dx$): trace uma <strong>linha horizontal</strong>!</li></ul>`,
          example: r`Em $-x < y < x$ ($0 < x < 1$), a linha horizontal fixa $y$ e mostra que $x$ vai de $|y|$ até $1$!`
        },
        {
          title: '3. Área Complementar em Faixas |X - Y| < d',
          trigger: r`Calcular $P(|X - Y| < d)$ quando $(X,Y)$ é uniforme no quadrado $[0, L]^2$`,
          trick: r`Em vez de quebrar em 3 integrais, calcule a área dos dois triângulos de fora nos cantos: $P(|X-Y| < d) = 1 - \left(\frac{L-d}{L}\right)^2$.`,
          example: r`Em $[0,60]^2$ com $|X-Y| < 10$: $1 - (50/60)^2 = 11/36$.`
        },
        {
          title: '4. Jacobiano Sem Errar o Sinal nem o Suporte',
          trigger: r`Mudança de variável $(X,Y) \to (U,V)$`,
          trick: r`Se for mais fácil derivar $u,v$ em relação a $x,y$, calcule $\det\frac{\partial(u,v)}{\partial(x,y)}$ e use $|J| = 1 / |\det|$! Sempre converta as desigualdades do suporte antigo para $(u,v)$.`,
          example: r`Para $U=X+Y, V=X-Y$, $|\det|=2 \implies |J| = 1/2$.`
        },
        {
          title: '5. Convolução Instantânea via φ(t) / FGM',
          trigger: r`Achar a distribuição da soma $Z = X + Y$ de independentes`,
          trick: r`Multiplique $\varphi_X(t)\varphi_Y(t)$ e reconheça o modelo! Para Cauchy($0,1$), $\bar{X}_n$ tem exatamente a mesma $\varphi(t) = e^{-|t|}$ que $X_1$.`,
          example: r`Soma de $n$ $\text{Exp}(\lambda)$ iid: $\left(\frac{\lambda}{\lambda-it}\right)^n \implies \text{Gama}(n, \lambda)$.`
        },
        {
          title: '6. Lei da Esperança Total (Torre) & EVA',
          trigger: r`Calcular $E[Y]$ ou $\text{Var}(Y)$ em modelos hierárquicos ($Y \mid X$)`,
          trick: r`Torre: $E[Y] = E[E[Y\mid X]]$. EVA: $\text{Var}(Y) = E[\text{Var}(Y\mid X)] + \text{Var}(E[Y\mid X])$.`,
          example: r`Se $Y\mid X \sim U(0, X)$, $E[Y] = \frac{1}{2}E[X]$ sem montar a conjunta!`
        },
        {
          title: '7. Slutsky vs. Mapeamento Contínuo',
          trigger: r`Combinar sequências que convergem em distribuição e em probabilidade`,
          trick: r`<ul><li><strong>1 sequência</strong> com função contínua $g$: <strong>Mapeamento Contínuo</strong>.</li><li><strong>2 sequências</strong> ($X_n \stackrel{d}{\to} X$ e $Y_n \stackrel{P}{\to} c$ constante): <strong>Slutsky</strong>!</li></ul>`,
          example: r`Em $T_n = Z_n \cdot (\sigma/S_n)$, $Z_n \stackrel{d}{\to} N(0,1)$ e $\sigma/S_n \stackrel{P}{\to} 1 \implies T_n \stackrel{d}{\to} N(0,1)$.`
        },
        {
          title: '8. Escada das Convergências & Contraexemplos',
          trigger: r`Questões conceituais de $\stackrel{q.c.}{\to}$, $\stackrel{L^r}{\to}$, $\stackrel{P}{\to}$ e $\stackrel{d}{\to}$`,
          trick: r`$\text{q.c.} \implies P \implies d$ e $L^r \implies P \implies d$. Volta só de $\stackrel{d}{\to} c$ (constante) $\implies \stackrel{P}{\to} c$.`,
          example: r`$X_n = n\mathbb{I}_{(0, 1/n)}(U)$: converge q.c. e em $P$ para $0$, mas $E[X_n] = 1 \not\to 0$ (falha em $L^1$)!`
        }
      ],
      distributionsTable: [
        { name: r`$\text{Ber}(p)$`, support: r`$\{0,1\}$`, mean: r`$p$`, variance: r`$p(1-p)$`, cf: r`$1 - p + pe^{it}$` },
        { name: r`$\text{Bin}(n,p)$`, support: r`$\{0,\dots,n\}$`, mean: r`$np$`, variance: r`$np(1-p)$`, cf: r`$(1 - p + pe^{it})^n$` },
        { name: r`$\text{Poisson}(\lambda)$`, support: r`$\{0,1,2,\dots\}$`, mean: r`$\lambda$`, variance: r`$\lambda$`, cf: r`$\exp(\lambda(e^{it}-1))$` },
        { name: r`$\text{Geo}(p)$ em $\{0,1,\dots\}$`, support: r`$\{0,1,2,\dots\}$`, mean: r`$(1-p)/p$`, variance: r`$(1-p)/p^2$`, cf: r`$\frac{p}{1-(1-p)e^{it}}$` },
        { name: r`$U(a,b)$`, support: r`$(a,b)$`, mean: r`$(a+b)/2$`, variance: r`$(b-a)^2/12$`, cf: r`$\frac{e^{itb}-e^{ita}}{it(b-a)}$` },
        { name: r`$\text{Exp}(\lambda)$`, support: r`$(0,\infty)$`, mean: r`$1/\lambda$`, variance: r`$1/\lambda^2$`, cf: r`$\frac{\lambda}{\lambda - it}$` },
        { name: r`$\text{Gama}(\alpha,\lambda)$`, support: r`$(0,\infty)$`, mean: r`$\alpha/\lambda$`, variance: r`$\alpha/\lambda^2$`, cf: r`$\left(\frac{\lambda}{\lambda - it}\right)^\alpha$` },
        { name: r`$N(\mu,\sigma^2)$`, support: r`$\mathbb{R}$`, mean: r`$\mu$`, variance: r`$\sigma^2$`, cf: r`$\exp\left(it\mu - \frac{1}{2}\sigma^2 t^2\right)$` },
        { name: r`$\text{Laplace}(0, 1/\lambda)$`, support: r`$\mathbb{R}$`, mean: r`$0$`, variance: r`$2/\lambda^2$`, cf: r`$\frac{\lambda^2}{\lambda^2 + t^2}$` },
        { name: r`$\text{Cauchy}(0,1)$`, support: r`$\mathbb{R}$`, mean: r`Não existe`, variance: r`Não existe`, cf: r`$e^{-|t|}$` }
      ]
    }
  };
})();
