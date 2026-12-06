(function () {
  const r = String.raw;
  window.STAT_DATA = window.STAT_DATA || {};

  window.STAT_DATA.analise = {
    key: 'analise',
    code: 'CMM072',
    title: 'Análise na Reta',
    subtitle: 'Topologia da reta real, limites ε-δ, continuidade, derivada e TVM, fórmula e séries de Taylor e integral de Riemann.',
    modules: [
      // =========================================================================
      // MÓDULO 1 — TOPOLOGIA DA RETA REAL
      // =========================================================================
      {
        id: 'a1',
        title: 'Topologia da Reta Real',
        listRef: 'Topologia em ℝ',
        description: 'Domine interior, conjuntos abertos e fechados, pontos de acumulação, fecho, pontos isolados e compacidade via Heine-Borel.',
        steps: [
          {
            id: 'a1_d1',
            shortTitle: 'Interior & Abertos',
            title: 'Degrau 1 · Interior de Conjuntos, Abertos e Estabilidade',
            concept: {
              body: r`<p>Um ponto $a \in X$ é <strong>ponto interior</strong> de $X$ ($a \in \text{int}(X)$) se existe $\varepsilon > 0$ tal que $(a-\varepsilon,\; a+\varepsilon) \subset X$. Um conjunto $A \subset \mathbb{R}$ é <strong>aberto</strong> se $A = \text{int}(A)$.</p>
              <ul>
                <li>União <em>qualquer</em> (finita ou infinita) de abertos é aberta.</li>
                <li>Interseção <em>finita</em> de abertos é aberta — mas interseção <strong>infinita</strong> de abertos pode não ser aberta!</li>
              </ul>`,
              warning: r`$\text{int}(A \cap B) = \text{int}(A) \cap \text{int}(B)$ vale sempre! Já na união só vale $\text{int}(A) \cup \text{int}(B) \subseteq \text{int}(A \cup B)$, podendo a inclusão ser estrita.`,
              shortcut: r`<strong>Teste de 2 segundos para $\text{int}(X)$:</strong> um ponto isolado ou de borda nunca entra no interior; e todo conjunto enumerável (como $\mathbb{Q}$, $\mathbb{Z}$, $\{1/n\}$) tem interior VAZIO, porque qualquer intervalo aberto contém irracionais!`
            },
            example: {
              title: 'Exemplo Guiado · Por que int(A ∪ B) pode superar int(A) ∪ int(B)?',
              body: r`<p><strong>Passo 1 (Escolher dois intervalos que se tocam na borda):</strong> Tome $A = [0, 1]$ e $B = [1, 2]$.</p>
              <p><strong>Passo 2 (Calcular os interiores separados):</strong> $\text{int}(A) = (0, 1)$ e $\text{int}(B) = (1, 2)$. Logo $\text{int}(A) \cup \text{int}(B) = (0, 1) \cup (1, 2)$ — note que o ponto $x = 1$ ficou de fora!</p>
              <p><strong>Passo 3 (Calcular o interior da união):</strong> Primeiro unimos: $A \cup B = [0, 2]$. Agora $(1 - 0{,}1,\; 1 + 0{,}1) \subset [0, 2]$, logo $1 \in \text{int}(A \cup B) = (0, 2)$! (Outro contraexemplo clássico: $A = \mathbb{Q}$ e $B = \mathbb{R}\setminus\mathbb{Q}$ têm interiores vazios, mas $A\cup B = \mathbb{R}$!)</p>`
            },
            fixations: [
              {
                id: 'a1_d1_f1',
                level: 1,
                source: 'Aquecimento · Interior e Interseção Infinita',
                prompt: r`Considere a família infinita de intervalos abertos $A_n = \left(-\frac{1}{n},\; \frac{1}{n}\right)$ para $n \in \mathbb{N}^*$. O que é $\bigcap_{n=1}^\infty A_n$ e por que isso importa?`,
                hints: [
                  r`Teste um número $x \neq 0$ qualquer: pela propriedade arquimediana, quando $n$ cresce muito, $1/n$ fica menor que $|x|$, expulsando $x$ de $A_n$.`,
                  r`Qual é o único número que satisfaz $-1/n < x < 1/n$ para TODOS os $n \ge 1$?`
                ],
                options: [
                  r`É o conjunto vazio $\emptyset$, que é aberto.`,
                  r`É $\{0\}$, que NÃO é aberto (mostrando que interseção infinita de abertos pode não ser aberta).`,
                  r`É o intervalo $(0, 1)$, que é aberto.`,
                  r`É $[-1, 1]$, que é fechado.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Ao encolher $(-1/n, 1/n)$ para $n \to \infty$, todo $x \neq 0$ acaba ficando de fora, restando apenas o ponto $0$.`,
                  steps: [
                    r`<strong>Passo 1 ($0$ está na interseção):</strong> Para todo $n \ge 1$, $-1/n < 0 < 1/n \implies 0 \in A_n\;\forall n \implies 0 \in \bigcap_{n=1}^\infty A_n$.`,
                    r`<strong>Passo 2 (Nenhum $x \neq 0$ fica):</strong> Se $x \neq 0$, existe $n_0 \in \mathbb{N}^*$ com $n_0 > 1/|x| \implies 1/n_0 < |x| \implies x \notin (-1/n_0, 1/n_0)$.`,
                    r`<strong>Passo 3 (Conclusão):</strong> $\bigcap_{n=1}^\infty A_n = \{0\}$, que não contém nenhum intervalo aberto $(-\varepsilon, \varepsilon)$, logo não é aberto.`
                  ],
                  pitfalls: r`Estender a propriedade "interseção finita de abertos é aberta" para interseções infinitas.`,
                  shortcut: r`<strong>Contraexemplo de bolso nº 1:</strong> sempre que uma questão afirmar "interseção qualquer de abertos é aberta", lembre na hora de $\bigcap (-1/n, 1/n) = \{0\}$!`
                }
              },
              {
                id: 'a1_d1_f2',
                level: 2,
                source: 'Aplicação · Calculando Interior de Conjuntos Mistos',
                prompt: r`Para os conjuntos $X_1 = [0, 1) \cup (1, 2]$ e $X_2 = \left\{\frac{1}{n} : n \in \mathbb{N}^*\right\}$, quais são seus interiores $\text{int}(X_1)$ e $\text{int}(X_2)$?`,
                hints: [
                  r`Em $X_1$, as pontas $0$ e $2$ saem e o furo em $x = 1$ impede qualquer intervalo aberto em torno de $1$ de caber em $X_1$.`,
                  r`Em $X_2$, o conjunto é enumerável (só pontos isolados); algum intervalo aberto $(a,b)$ cabe lá dentro?`
                ],
                options: [
                  r`$\text{int}(X_1) = (0, 2)$ e $\text{int}(X_2) = \{0\}$`,
                  r`$\text{int}(X_1) = (0, 1) \cup (1, 2)$ e $\text{int}(X_2) = (0, 1)$`,
                  r`$\text{int}(X_1) = (0, 1) \cup (1, 2)$ e $\text{int}(X_2) = \emptyset$`,
                  r`$\text{int}(X_1) = [0, 2]$ e $\text{int}(X_2) = \emptyset$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Um ponto está no interior somente se uma vizinhança inteira $(a-\varepsilon, a+\varepsilon)$ couber dentro do conjunto.`,
                  steps: [
                    r`<strong>Passo 1 (Interior de $X_1$):</strong> Os pontos de $(0,1)$ e $(1,2)$ têm vizinhanças abertas dentro de $X_1$. Já $0$ e $2$ são bordas (saem pontos para fora) e $1 \notin X_1$. Logo $\text{int}(X_1) = (0,1)\cup(1,2)$.`,
                    r`<strong>Passo 2 (Interior de $X_2$):</strong> Todo intervalo aberto $(x-\varepsilon, x+\varepsilon)$ contém infinitos irracionais e infinitos racionais que não são da forma $1/n$, logo não cabe em $X_2$. Portanto $\text{int}(X_2) = \emptyset$.`
                  ],
                  pitfalls: r`Confundir ponto de acumulação ($0 \in X_2'$) com ponto interior, ou fechar o furo $1$ em $X_1$.`,
                  shortcut: r`Para achar o interior de uniões de intervalos, simplesmente troque colchetes ` + '`[` `]`' + ` por parênteses ` + '`(` `)`' + ` e mantenha os furos!`
                }
              }
            ]
          },
          {
            id: 'a1_d2',
            shortTitle: 'Fecho & Acumulação',
            title: 'Degrau 2 · Pontos de Acumulação ($X\'$), Fecho ($\\bar{X}$) e Fechados',
            concept: {
              body: r`<p>$a \in \mathbb{R}$ é <strong>ponto de acumulação</strong> de $X$ ($a \in X'$) se toda vizinhança $(a-\varepsilon, a+\varepsilon)$ contém algum ponto de $X$ <em>diferente de $a$</em> (o que equivale a existir uma sequência $(x_n)$ em $X\setminus\{a\}$ convergindo para $a$).</p>
              <ul>
                <li><strong>Fecho</strong>: $\bar{X} = X \cup X'$.</li>
                <li>$F$ é <strong>fechado</strong> $\iff F = \bar{F} \iff F' \subset F \iff \mathbb{R}\setminus F$ é aberto.</li>
                <li>Todo conjunto finito $F$ tem $F' = \emptyset$, logo é sempre fechado!</li>
              </ul>`,
              intuition: r`Os pontos de acumulação de uma sequência de termos distintos são exatamente os limites de suas subsequências convergentes!`,
              shortcut: r`<strong>Regra das subsequências para $X'$:</strong> se $X = \{x_n\}$, separe em $n$ par e $n$ ímpar (ou blocos periódicos) e tire os limites! Cuidado: em $\mathbb{Z}$ ou conjuntos finitos, $X' = \emptyset$ sempre.`
            },
            example: {
              title: 'Exemplo Guiado · Pontos de Acumulação de Sequências Oscilantes',
              body: r`<p><strong>Passo 1 ($X = \left\{\frac{n}{1+2n} : n \in \mathbb{N}^*\right\}$):</strong> Dividindo numerador e denominador por $n$, $\frac{1}{1/n + 2} \to \frac{1}{2}$. Como os termos são todos distintos, $X' = \{1/2\}$ e $\bar{X} = X \cup \{1/2\}$.</p>
              <p><strong>Passo 2 ($Y = \left\{(-1)^n \frac{n}{1+2n} : n \in \mathbb{N}^*\right\}$):</strong> Para $n$ par, $(-1)^n = +1$ e a subsequência tende a $+1/2$; para $n$ ímpar, $(-1)^n = -1$ e a subsequência tende a $-1/2$.</p>
              <p><strong>Passo 3 (Conclusão):</strong> Toda vizinhança de $+1/2$ e de $-1/2$ contém infinitos pontos de $Y$, e nenhum outro ponto real é limite de subsequência de $Y$, logo $Y' = \{-1/2,\; 1/2\}$.</p>`
            },
            fixations: [
              {
                id: 'a1_d2_f1',
                level: 1,
                source: 'Aquecimento · Pontos de Acumulação e Fecho',
                prompt: r`Para $X = \left\{\sin\left(\frac{1}{n}\right) : n \in \mathbb{N}^*\right\}$ e $Z = \mathbb{Z}$, quanto valem $X'$ e $Z'$?`,
                hints: [
                  r`Quando $n \to \infty$, $1/n \to 0$, logo $\sin(1/n) \to \sin(0) = 0$ (com todos os termos positivos e distintos).`,
                  r`Em $\mathbb{Z}$, cada inteiro $k$ tem um intervalo $(k-1/2, k+1/2)$ ao redor que não contém nenhum outro inteiro.`
                ],
                options: [
                  r`$X' = \{0\}$ e $Z' = \mathbb{Z}$`,
                  r`$X' = [-1, 1]$ e $Z' = \emptyset$`,
                  r`$X' = \emptyset$ e $Z' = \emptyset$`,
                  r`$X' = \{0\}$ e $Z' = \emptyset$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`$\sin(1/n)$ converge para $0$, logo $0$ é seu único ponto de acumulação; já em $\mathbb{Z}$ todos os pontos são isolados e nenhum ponto real acumula inteiros.`,
                  steps: [
                    r`<strong>Passo 1 (Para $X$):</strong> Como $0 < 1/n \le 1 < \pi/2$ e $\sin$ é crescente em $[0, \pi/2]$, os valores $\sin(1/n)$ são distintos e $\lim_{n\to\infty}\sin(1/n) = 0$. Logo $X' = \{0\}$.`,
                    r`<strong>Passo 2 (Para $\mathbb{Z}$):</strong> Dado qualquer $a \in \mathbb{R}$, tomando $\varepsilon = 1/3$, o intervalo $(a-1/3, a+1/3)$ tem comprimento $2/3 < 1$, logo contém no máximo UM inteiro (não pode ter inteiro diferente de $a$ se $a \in \mathbb{Z}$, nem qualquer inteiro se $a$ estiver longe). Assim $\mathbb{Z}' = \emptyset$.`
                  ],
                  pitfalls: r`Responder $Z' = \mathbb{Z}$ confunde fecho ($\bar{\mathbb{Z}} = \mathbb{Z}$) com conjunto derivado ($\mathbb{Z}' = \emptyset$).`,
                  shortcut: r`Qualquer conjunto onde há uma distância mínima fixa entre pontos distintos (como $\mathbb{Z}$, distância $\ge 1$) tem $X' = \emptyset$!`
                }
              },
              {
                id: 'a1_d2_f2',
                level: 2,
                source: 'Aplicação · Estabilidade de Conjuntos Fechados',
                prompt: r`Sejam $F$ fechado e $A$ aberto em $\mathbb{R}$. Qual das afirmações abaixo é FALSA?`,
                hints: [
                  r`Lembre da dualidade com abertos por De Morgan: fechado é estável por interseção arbitrária e união FINITA.`,
                  r`Teste uma união infinita de fechados: $F_n = [1/n, 1]$ para $n \ge 1$.`
                ],
                options: [
                  r`A união infinita $\bigcup_{n=1}^\infty F_n$ de conjuntos fechados é sempre fechada.`,
                  r`$F \setminus A$ é sempre fechado.`,
                  r`$F \cup \{a\}$ é sempre fechado para qualquer $a \in \mathbb{R}$.`,
                  r`Se $x \in F$ é ponto isolado de $F$, então $F \setminus \{x\}$ também é fechado.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`União finita de fechados é fechada, mas união INFINITA de fechados pode gerar um conjunto semiaberto.`,
                  steps: [
                    r`<strong>Passo 1 (Contraexemplo para A):</strong> Cada $F_n = [1/n, 1]$ é fechado. Porém $\bigcup_{n=1}^\infty [1/n, 1] = (0, 1]$, que NÃO é fechado pois $0$ é ponto de acumulação fora do conjunto.`,
                    r`<strong>Passo 2 (Confirmando as verdadeiras):</strong> (B) $F\setminus A = F \cap A^c$ é interseção de 2 fechados (fechado); (C) $\{a\}$ é fechado, união de 2 fechados é fechada; (D) se $x$ é isolado em $F$, nenhum ponto de $F\setminus\{x\}$ acumula em $x$, logo $(F\setminus\{x\})' \subset F' \subset F\setminus\{x\}$.`
                  ],
                  pitfalls: r`Confundir a regra de estabilidade de abertos (união arbitrária) com a de fechados (união apenas finita).`,
                  shortcut: r`<strong>Contraexemplo de bolso nº 2:</strong> união infinita de fechados falha $\implies \bigcup [1/n, 1] = (0, 1]$!`
                }
              }
            ]
          },
          {
            id: 'a1_d3',
            shortTitle: 'Compacidade (Heine-Borel)',
            title: 'Degrau 3 · Teorema de Heine-Borel e Compacidade em $\\mathbb{R}$',
            concept: {
              body: r`<p>Pelo <strong>Teorema de Heine-Borel</strong>, um subconjunto $K \subset \mathbb{R}$ é <strong>compacto</strong> se e somente se é <strong>fechado e limitado</strong>.</p>
              <ul>
                <li>Todo subconjunto fechado de um compacto é compacto.</li>
                <li>Toda interseção arbitrária de compactos é compacta; toda união finita de compactos é compacta.</li>
                <li>Pelo Teorema de Bolzano-Weierstrass, todo conjunto infinito e limitado possui pelo menos um ponto de acumulação em $\mathbb{R}$.</li>
              </ul>`,
              intuition: r`Em $\mathbb{R}$, testar compacidade reduz-se a 2 perguntas: (1) cabe dentro de algum $[-M, M]$? (2) contém todos os seus pontos de acumulação?`,
              shortcut: r`<strong>Checklist de 3 segundos para Heine-Borel:</strong> conjunto finito é SEMPRE compacto; intervalo só é compacto se for da forma $[a, b]$ (fechado dos dois lados e finito); sequência convergente $\cup$ seu limite também é sempre compacta!`
            },
            example: {
              title: 'Exemplo Guiado · Testando Compacidade em 3 Conjuntos',
              body: r`<p><strong>Passo 1:</strong> $K_1 = [-2, 5]$ é limitado ($[-2,5]\subset[-5,5]$) e fechado ($K_1' = [-2,5] \subset K_1$) $\implies$ <strong>compacto</strong>.</p>
              <p><strong>Passo 2:</strong> $K_2 = \left\{\frac{1}{n} : n \in \mathbb{N}^*\right\}$ é limitado ($\subset [0,1]$), mas $0 \in K_2'$ e $0 \notin K_2$ $\implies$ <strong>NÃO é compacto</strong>. Colocando $0$, $K_2 \cup \{0\}$ passa a ser fechado e limitado $\implies$ <strong>compacto</strong>!</p>
              <p><strong>Passo 3:</strong> $K_3 = \mathbb{Z}$ é fechado ($\mathbb{Z}' = \emptyset \subset \mathbb{Z}$), mas NÃO é limitado $\implies$ <strong>NÃO é compacto</strong>.</p>`
            },
            fixations: [
              {
                id: 'a1_d3_f1',
                level: 1,
                source: 'Aquecimento · Critério de Heine-Borel',
                prompt: r`Qual dos conjuntos abaixo é <strong>compacto</strong> em $\mathbb{R}$?`,
                hints: [
                  r`Verifique as duas exigências de Heine-Borel: limitado E fechado.`,
                  r`Cheque em qual conjunto todos os pontos de acumulação pertencem ao próprio conjunto.`
                ],
                options: [
                  r`$A = (0, 1]$`,
                  r`$B = \left\{\frac{1}{n} : n \in \mathbb{N}^*\right\} \cup \{0\}$`,
                  r`$C = \mathbb{Q} \cap [0, 1]$`,
                  r`$D = [0, +\infty)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Aplicamos Heine-Borel: buscamos o único conjunto que seja simultaneamente limitado e fechado.`,
                  steps: [
                    r`<strong>Passo 1 (Checar $A$ e $C$):</strong> $A=(0,1]$ é limitado, mas falta a ponta $0 \in A'$; $C=\mathbb{Q}\cap[0,1]$ é limitado, mas seu fecho é $[0,1]$ (faltam os irracionais!).`,
                    r`<strong>Passo 2 (Checar $D$):</strong> $D=[0,+\infty)$ é fechado, mas ilimitado.`,
                    r`<strong>Passo 3 (Checar $B$):</strong> $B \subset [0, 1]$ (limitado), e seu único ponto de acumulação é $0$, que está dentro de $B$ ($B'=\{0\} \subset B \implies$ fechado!). Logo $B$ é compacto.`
                  ],
                  pitfalls: r`Esquecer que $C = \mathbb{Q}\cap[0,1]$ não é fechado (apesar de ter $[0,1]$ na notação, faltam os irracionais!).`,
                  shortcut: r`Sequência convergente + seu limite ($\{1/n\}\cup\{0\}$) é o exemplo clássico de compacto infinito enumerável!`
                }
              },
              {
                id: 'a1_d3_f2',
                level: 2,
                source: 'Aplicação · Interseção Encaixada e Compactos',
                prompt: r`Sobre compactos $K_n \subset \mathbb{R}$, qual afirmação é VERDADEIRA?`,
                hints: [
                  r`Se $K$ é compacto e infinito, por Bolzano-Weierstrass ele tem pelo menos um ponto de acumulação $a$; como $K$ é fechado, $a \in K$!`,
                  r`Logo um compacto sem pontos de acumulação ($K' = \emptyset$) não pode ser infinito.`
                ],
                options: [
                  r`A união infinita $\bigcup_{n=1}^\infty [-n, n]$ de compactos é sempre compacta.`,
                  r`Todo subconjunto de um compacto é compacto.`,
                  r`Se $K$ é compacto e todo ponto de $K$ é isolado ($K' = \emptyset$), então $K$ é necessariamente finito.`,
                  r`Se $K_1 \supset K_2 \supset \dots$ são compactos não vazios, $\bigcap_{n=1}^\infty K_n$ pode ser vazia.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Limitado + infinito gera ponto de acumulação (Bolzano-Weierstrass); como o compacto é fechado, esse ponto mora dentro de $K$, impedindo que todos sejam isolados.`,
                  steps: [
                    r`<strong>Passo 1 (Provar C):</strong> Se $K$ fosse infinito, por ser limitado teria $a \in K'$ (Bolzano-Weierstrass). Como $K$ é fechado, $a \in K$, logo $a$ não seria isolado — contrariando $K'=\emptyset$. Portanto $K$ é finito.`,
                    r`<strong>Passo 2 (Refutar A, B, D):</strong> (A) $\bigcup_{n=1}^\infty [-n,n] = \mathbb{R}$ é ilimitado; (B) $(0,1) \subset [0,1]$ não é compacto (precisa ser subconjunto FECHADO); (D) viola o Teorema dos Compactos Encaixados.`
                  ],
                  pitfalls: r`Confundir "todo subconjunto" com "todo subconjunto fechado" em (B).`,
                  shortcut: r`Compacto + discreto ($K'=\emptyset$) $\implies$ finito! ($\mathbb{Z}$ é discreto e infinito porque NÃO é limitado/compacto.)`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'a1_cx1',
            title: 'Caça a Contraexemplos em Topologia da Reta',
            represents: 'Arquétipo: Questão clássica de V/F com contraexemplos topológicos',
            statement: r`Em provas de Análise na Reta, metade das afirmações de Topologia parecem intuitivamente verdadeiras, mas são falsas na fronteira ou no infinito.`,
            checkpoints: [
              {
                id: 'a1_cx1_s1',
                title: 'Etapa 1: Fecho da interseção',
                prompt: r`Sabe-se que $\overline{X \cup Y} = \bar{X} \cup \bar{Y}$. Sobre a interseção, vale sempre $\overline{X \cap Y} = \bar{X} \cap \bar{Y}$?`,
                hints: [
                  r`Pense em dois intervalos abertos vizinhos que não se cruzam, mas encostam no mesmo ponto de fronteira.`,
                  r`Teste $X = (0, 1)$ e $Y = (1, 2)$: calcule primeiro $X \cap Y$ e depois $\bar{X} \cap \bar{Y}$.`
                ],
                options: [
                  r`Sim, o fecho distribui perfeitamente na interseção.`,
                  r`Não: vale $\overline{X\cap Y} \supseteq \bar{X}\cap\bar{Y}$.`,
                  r`Só falha se $X$ e $Y$ forem ilimitados.`,
                  r`Não: vale apenas $\overline{X \cap Y} \subseteq \bar{X} \cap \bar{Y}$; para $X=(0,1)$ e $Y=(1,2)$, $\overline{X\cap Y} = \emptyset$, mas $\bar{X}\cap\bar{Y} = \{1\}$.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Dois conjuntos disjuntos podem compartilhar pontos de fronteira, fazendo $\bar{X}\cap\bar{Y}$ ser não-vazio mesmo quando $X\cap Y = \emptyset$.`,
                  steps: [
                    r`<strong>Passo 1 (Inclusão válida):</strong> Como $X \cap Y \subseteq X$, temos $\overline{X\cap Y} \subseteq \bar{X}$ (e analogamente $\subseteq \bar{Y}$), logo $\overline{X\cap Y} \subseteq \bar{X}\cap\bar{Y}$.`,
                    r`<strong>Passo 2 (Contraexemplo da igualdade):</strong> Com $X=(0,1)$ e $Y=(1,2)$, temos $X\cap Y = \emptyset \implies \overline{X\cap Y} = \emptyset$.`,
                    r`<strong>Passo 3:</strong> Já $\bar{X} = [0,1]$ e $\bar{Y} = [1,2]$, então $\bar{X}\cap\bar{Y} = \{1\} \neq \emptyset$.`
                  ],
                  pitfalls: r`Assumir simetria entre $\cup$ e $\cap$ para interior e fecho (o interior comuta com $\cap$, o fecho comuta com $\cup$!).`,
                  shortcut: r`<strong>Dualidade de bolso:</strong> $\text{int}$ preserva $\cap$ (falha em $\cup$); fecho preserva $\cup$ (falha em $\cap$)!`
                }
              },
              {
                id: 'a1_cx1_s2',
                title: 'Etapa 2: Abertos vs. Fechados e Pontos Isolados',
                prompt: r`Se $A \subset \mathbb{R}$ é aberto e $a \in A$, o conjunto $A \setminus \{a\}$ continua aberto? E se $F$ é fechado e $x \in F$, $F \setminus \{x\}$ continua fechado?`,
                hints: [
                  r`Escreva $A \setminus \{a\} = A \cap (\mathbb{R}\setminus\{a\})$ e lembre que $\mathbb{R}\setminus\{a\}$ é aberto.`,
                  r`Para $F = [0, 1]$ e $x = 0$, veja o que acontece com $[0, 1] \setminus \{0\} = (0, 1]$.`
                ],
                options: [
                  r`$A \setminus \{a\}$ é sempre aberto; já $F \setminus \{x\}$ só é fechado se $x$ for ponto isolado de $F$ (se $x \in F'$, falha!).`,
                  r`Ambos continuam respectivamente aberto e fechado sempre.`,
                  r`Nenhum dos dois preserva a propriedade.`,
                  r`$F \setminus \{x\}$ é sempre fechado, mas $A \setminus \{a\}$ nunca é aberto.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Remover 1 ponto de um aberto equivale a intersectar dois abertos (continua aberto); remover um ponto de acumulação de um fechado tira um limite que pertencia a ele.`,
                  steps: [
                    r`<strong>Passo 1 (Aberto):</strong> $\mathbb{R}\setminus\{a\} = (-\infty, a)\cup(a, \infty)$ é aberto, logo $A\setminus\{a\} = A \cap (\mathbb{R}\setminus\{a\})$ é interseção de 2 abertos $\implies$ sempre aberto.`,
                    r`<strong>Passo 2 (Fechado — quando falha):</strong> Se $x \in F'$, então $x$ ainda é ponto de acumulação de $F\setminus\{x\}$, mas $x \notin F\setminus\{x\} \implies$ não é fechado (ex: $[0,1]\setminus\{0\} = (0,1]$).`,
                    r`<strong>Passo 3 (Fechado — quando funciona):</strong> Se $x$ é isolado em $F$, então $x \notin (F\setminus\{x\})'$, logo $F\setminus\{x\}$ continua contendo todos os seus pontos de acumulação.`
                  ],
                  pitfalls: r`Achar que remover um único ponto nunca estraga um conjunto fechado.`,
                  shortcut: r`Teste $F = [0,1]$ tirando a ponta $x=0$: vira $(0,1]$, que claramente NÃO é fechado!`
                }
              },
              {
                id: 'a1_cx1_s3',
                title: 'Etapa 3: Conjunto aberto e fechado ao mesmo tempo',
                prompt: r`Quais são os ÚNICOS subconjuntos de $\mathbb{R}$ que são simultaneamente abertos e fechados?`,
                hints: [
                  r`Se $A$ é aberto e fechado, então $A$ e $A^c$ são dois abertos disjuntos cuja união é $\mathbb{R}$.`,
                  r`A reta real $\mathbb{R}$ é conexa!`
                ],
                options: [
                  r`Todos os intervalos finitos.`,
                  r`Apenas $\emptyset$ e $\mathbb{R}$.`,
                  r`Qualquer conjunto finito.`,
                  r`Os conjuntos $\mathbb{Q}$ e $\mathbb{R}\setminus\mathbb{Q}$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A conexidade da reta real $\mathbb{R}$ impede que ela seja dividida em dois abertos não-vazios e disjuntos.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Se $A \subset \mathbb{R}$ é aberto e fechado, então $A$ é aberto e $A^c = \mathbb{R}\setminus A$ também é aberto.`,
                    r`<strong>Passo 2:</strong> Temos $\mathbb{R} = A \cup A^c$ com $A \cap A^c = \emptyset$. Como $\mathbb{R}$ é conexo, um dos dois tem de ser vazio: $A = \emptyset$ ou $A = \mathbb{R}$.`
                  ],
                  pitfalls: r`Confundir "não ser aberto" com "ser fechado" (conjuntos como $[0,1)$ ou $\mathbb{Q}$ não são nem abertos nem fechados!).`,
                  shortcut: r`Abertos E fechados em $\mathbb{R}$: só os dois extremos triviais ($\emptyset$ e $\mathbb{R}$)!`
                }
              }
            ]
          },
          {
            id: 'a1_cx2',
            title: 'Demonstração Guiada: Compacto Discreto é Finito',
            represents: 'Arquétipo: Prova por contradição via Bolzano-Weierstrass',
            statement: r`Queremos provar rigorosamente: <em>Se $K \subset \mathbb{R}$ é compacto e todo ponto de $K$ é isolado, então $K$ é finito.</em>`,
            checkpoints: [
              {
                id: 'a1_cx2_s1',
                title: 'Etapa 1: Hipótese por contradição e limitação',
                prompt: r`Suponha por contradição que $K$ é infinito. Como $K$ é compacto, qual propriedade imediata garante que $K$ possui pelo menos um ponto de acumulação $a \in \mathbb{R}$?`,
                hints: [
                  r`Por Heine-Borel, todo compacto em $\mathbb{R}$ é fechado e limitado.`,
                  r`Que teorema clássico garante que um conjunto infinito e limitado em $\mathbb{R}$ tem pelo menos um ponto de acumulação?`
                ],
                options: [
                  r`Teorema do Valor Intermediário.`,
                  r`Critério da Razão.`,
                  r`Teorema de Bolzano-Weierstrass (todo conjunto infinito e limitado em $\mathbb{R}$ tem ponto de acumulação).`,
                  r`Teorema Fundamental do Cálculo.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Unindo "infinito" (suposição por absurdo) com "limitado" (vindo da compacidade), acionamos Bolzano-Weierstrass.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Pelo Teorema de Heine-Borel, $K$ compacto $\implies K$ é fechado e limitado.`,
                    r`<strong>Passo 2:</strong> Supondo $K$ infinito, $K$ é infinito e limitado; logo pelo Teorema de Bolzano-Weierstrass existe $a \in \mathbb{R}$ tal que $a \in K'$.`
                  ],
                  pitfalls: r`Invocar Bolzano-Weierstrass sem citar explicitamente que $K$ é limitado.`,
                  shortcut: r`Viu "conjunto infinito + limitado" numa demonstração de Análise? A palavra-chave é <strong>Bolzano-Weierstrass</strong>!`
                }
              },
              {
                id: 'a1_cx2_s2',
                title: 'Etapa 2: Trazer o ponto de acumulação para dentro de K',
                prompt: r`Uma vez obtido $a \in K'$, como garantimos que $a \in K$?`,
                hints: [
                  r`Bolzano-Weierstrass garante apenas que $a \in \mathbb{R}$, não que $a \in K$ (por exemplo, $0 \notin \{1/n\}$).`,
                  r`Use a outra metade de Heine-Borel: $K$ é fechado!`
                ],
                options: [
                  r`Porque $K$ é aberto.`,
                  r`Porque $K$ é limitado.`,
                  r`Porque todo ponto isolado é ponto de acumulação.`,
                  r`Porque $K$ é fechado, logo contém todos os seus pontos de acumulação ($K' \subset K$).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Um conjunto é fechado se e somente se contém todos os seus pontos de acumulação ($K' \subset K$).`,
                  steps: [
                    r`<strong>Passo 1:</strong> Pela Etapa 1, temos $a \in K'$.`,
                    r`<strong>Passo 2:</strong> Como $K$ é compacto, por Heine-Borel $K$ também é fechado, portanto $K' \subset K \implies a \in K$.`
                  ],
                  pitfalls: r`Pular essa justificativa deixaria a possibilidade de $a$ ficar fora de $K$ (como acontece em $\{1/n\}$).`,
                  shortcut: r`Fluxo padrão de provas com compacto: Limitado $\to$ Bolzano-Weierstrass gera $a \in K'$; Fechado $\to$ puxa $a$ para dentro de $K$!`
                }
              },
              {
                id: 'a1_cx2_s3',
                title: 'Etapa 3: Fechamento da contradição',
                prompt: r`Por que $a \in K \cap K'$ contradiz a hipótese inicial do teorema?`,
                hints: [
                  r`Releia o enunciado: todo ponto de $K$ é isolado.`,
                  r`Um ponto isolado de $K$ possui uma vizinhança que não contém nenhum outro ponto de $K$.`
                ],
                options: [
                  r`Porque supusemos que todo ponto de $K$ é isolado (existe vizinhança de $a$ sem outros pontos de $K$), logo $a$ não pode estar em $K'$.`,
                  r`Porque $K$ não pode ter mais de um elemento.`,
                  r`Porque pontos de acumulação nunca pertencem a conjuntos fechados.`,
                  r`Porque $a$ teria de ser irracional.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Por definição, cada elemento de $K$ ou é ponto isolado ou é ponto de acumulação de $K$ — as duas definições se negam mutuamente.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Como $a \in K$ e todo ponto de $K$ é isolado, existe $\varepsilon > 0$ tal que $(a-\varepsilon, a+\varepsilon) \cap K = \{a\}$.`,
                    r`<strong>Passo 2:</strong> Isso contradiz diretamente $a \in K'$, que exige que toda vizinhança de $a$ contenha pontos de $K$ diferentes de $a$. Logo $K$ é finito.`
                  ],
                  pitfalls: r`Não fechar explicitamente o choque entre "ponto isolado" e "$a \in K'$".`,
                  shortcut: r`Isolado e Acumulação são excludentes: $K \cap K' = \emptyset$ se todos forem isolados!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // MÓDULO 2 — LIMITES DE FUNÇÕES E CONTINUIDADE
      // =========================================================================
      {
        id: 'a2',
        title: 'Limites de Funções e Continuidade',
        listRef: 'Limites ε-δ & Continuidade',
        description: 'Domine demonstrações ε-δ, conservação de sinal, limites laterais, funções Hölder, Teorema do Valor Intermediário e preservação de compactos.',
        steps: [
          {
            id: 'a2_d1',
            shortTitle: 'Definição ε-δ & Laterais',
            title: 'Degrau 1 · Definição $\\varepsilon$-$\\delta$ e Limites Laterais',
            concept: {
              body: r`<p>$\lim_{x\to a} f(x) = L$ significa: $\forall \varepsilon > 0,\; \exists \delta > 0$ tal que $0 < |x - a| < \delta$ ($x \in D$) $\implies |f(x) - L| < \varepsilon$.</p>
              <p>Quando $|f(x) - L| = |x - a|\cdot g(x)$ e $g(x)$ depende de $x$ (ex: $|x+3|$ ou $\frac{1}{2|x|}$), <strong>truncamos</strong> primeiro $|x - a| < 1$ para majorar $g(x) \le M$, e escolhemos $\delta = \min\{1,\; \varepsilon/M\}$.</p>`,
              intuition: r`O truncamento $|x - a| < 1$ cria uma "zona de segurança" em torno de $a$ para que $g(x)$ não exploda antes de multiplicarmos por $|x - a|$.`,
              shortcut: r`<strong>Receita $\varepsilon$-$\delta$ em 3 passos:</strong> (1) Fatore $|f(x)-L| = |x-a|\cdot g(x)$; (2) Assuma $|x-a| < 1$ (ou metade da distância até o polo) e ache um teto constante $g(x) < M$; (3) Responda $\delta = \min\{1,\; \varepsilon/M\}$!`
            },
            example: {
              title: 'Exemplo Guiado · Prova ε-δ passo a passo para 2x - 1 → 3 (x → 2)',
              body: r`<p><strong>Passo 1 (Abrir o que queremos limitar):</strong> $|f(x) - L| = |(2x - 1) - 3| = |2x - 4| = 2|x - 2|$.</p>
              <p><strong>Passo 2 (Relacionar com $\varepsilon$):</strong> Queremos $2|x - 2| < \varepsilon \iff |x - 2| < \varepsilon/2$.</p>
              <p><strong>Passo 3 (Escolher $\delta$ e concluir):</strong> Tomando $\delta = \varepsilon/2 > 0$, sempre que $0 < |x - 2| < \delta$, teremos $|(2x-1)-3| = 2|x-2| < 2(\varepsilon/2) = \varepsilon$.</p>`
            },
            fixations: [
              {
                id: 'a2_d1_f1',
                level: 1,
                source: 'Aquecimento · Limites Laterais da Função Piso e Exponencial',
                prompt: r`Para $f(x) = \lfloor x \rfloor$ (maior inteiro $\le x$) em $a = 2$, e para $g(x) = e^{-1/x}$ quando $x \to 0^+$ vs $x \to 0^-$, quais são os limites laterais?`,
                hints: [
                  r`Quando $x$ se aproxima de $2$ pela esquerda ($1{,}9;\; 1{,}99;\; 1{,}999$), qual é o maior inteiro $\le x$?`,
                  r`Quando $x \to 0^+$ ($x > 0$), $-1/x \to -\infty$; quando $x \to 0^-$ ($x < 0$), $-1/x \to +\infty$!`
                ],
                options: [
                  r`$\lim_{x\to 2^-}\lfloor x\rfloor = 2$, $\lim_{x\to 0^+} e^{-1/x} = 1$.`,
                  r`$\lim_{x\to 2^-}\lfloor x\rfloor = 1 \neq \lim_{x\to 2^+}\lfloor x\rfloor = 2$; e $\lim_{x\to 0^+} e^{-1/x} = 0$, enquanto $\lim_{x\to 0^-} e^{-1/x} = +\infty$.`,
                  r`Ambos os limites existem e valem $2$ e $0$.`,
                  r`$\lim_{x\to 0^+} e^{-1/x} = +\infty$ e $\lim_{x\to 0^-} e^{-1/x} = 0$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Os limites laterais detectam saltos da função piso e inversões de sinal no expoente $-1/x$.`,
                  steps: [
                    r`<strong>Passo 1 (Função piso em $a=2$):</strong> Para $1 < x < 2$, $\lfloor x \rfloor = 1 \implies \lim_{x\to 2^-}\lfloor x\rfloor = 1$. Para $2 \le x < 3$, $\lfloor x \rfloor = 2 \implies \lim_{x\to 2^+}\lfloor x\rfloor = 2$.`,
                    r`<strong>Passo 2 ($x \to 0^+$ em $e^{-1/x}$):</strong> $x > 0$ pequeno $\implies 1/x \to +\infty \implies -1/x \to -\infty \implies e^{-1/x} \to 0$.`,
                    r`<strong>Passo 3 ($x \to 0^-$ em $e^{-1/x}$):</strong> $x < 0$ pequeno $\implies -1/x = 1/|x| \to +\infty \implies e^{-1/x} \to +\infty$.`
                  ],
                  pitfalls: r`Trocar os lados em $e^{-1/x}$ por esquecer que $x < 0$ cancela o sinal de menos em $-1/x$.`,
                  shortcut: r`Teste numérico mental: $x = +0{,}01 \implies e^{-100} \approx 0$; $x = -0{,}01 \implies e^{+100} \to +\infty$!`
                }
              },
              {
                id: 'a2_d1_f2',
                level: 2,
                source: 'Aplicação · Escolha do δ para x² → a²',
                prompt: r`Para provar $\lim_{x\to 3} x^2 = 9$ via $\varepsilon$-$\delta$, escrevemos $|x^2 - 9| = |x-3||x+3|$. Se impusermos primeiro $|x-3| < 1$, qual $\delta$ garante $|x^2-9| < \varepsilon$?`,
                hints: [
                  r`Abra $|x - 3| < 1$ em $-1 < x - 3 < 1 \iff 2 < x < 4$.`,
                  r`Some $3$ aos três lados para achar o teto de $|x + 3|$, e divida $\varepsilon$ por esse teto.`
                ],
                options: [
                  r`$\delta = \varepsilon / 6$`,
                  r`$\delta = \min\{1,\; \varepsilon\}$`,
                  r`$\delta = \min\{1,\; \varepsilon / 7\}$`,
                  r`$\delta = \varepsilon / 9$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Limitamos o fator variável $|x+3|$ numa vizinhança de raio $1$ em torno de $3$, e então escolhemos o menor entre $1$ e $\varepsilon/M$.`,
                  steps: [
                    r`<strong>Passo 1 (Truncar $|x-3| < 1$):</strong> $-1 < x - 3 < 1 \implies 2 < x < 4$.`,
                    r`<strong>Passo 2 (Majorar $|x+3|$):</strong> Somando $3$: $5 < x + 3 < 7 \implies |x + 3| < 7$.`,
                    r`<strong>Passo 3 (Escolher $\delta$):</strong> Tomando $\delta = \min\{1,\; \varepsilon/7\}$, garantimos tanto $|x+3| < 7$ quanto $|x-3| < \varepsilon/7$, logo $|x^2 - 9| < 7\cdot(\varepsilon/7) = \varepsilon$.`
                  ],
                  pitfalls: r`Usar $\delta = \varepsilon/6$ (derivada em $3$ é $6$) falha para $x > 3$ onde $|x+3| > 6$!`,
                  shortcut: r`Em $x^2 \to a^2$ com $|x-a| < 1$, o teto de $|x+a|$ é sempre $2|a| + 1$: para $a=3$, $2(3)+1 = 7 \implies \delta = \min\{1, \varepsilon/7\}$!`
                }
              }
            ]
          },
          {
            id: 'a2_d2',
            shortTitle: 'Teoremas de Limite',
            title: 'Degrau 2 · Conservação de Sinal, Limite Nulo × Limitada e |f|',
            concept: {
              body: r`<ul>
                <li><strong>Conservação de sinal</strong>: se $\lim_{x\to a} f(x) = L \neq 0$, tomando $\varepsilon = |L|/2 > 0$ garantimos que $f(x)$ mantém o mesmo sinal de $L$ numa vizinhança perfurada de $a$.</li>
                <li><strong>Zero × Limitada</strong>: se $\lim_{x\to a} f(x) = 0$ e $g$ é <em>localmente limitada</em> perto de $a$, então $\lim_{x\to a} f(x)g(x) = 0$ (mesmo que $\lim g$ não exista!).</li>
                <li><strong>Módulo</strong>: $\lim_{x\to a} f(x) = L \implies \lim_{x\to a} |f(x)| = |L|$.</li>
              </ul>`,
              warning: r`A recíproca do módulo é <strong>FALSA</strong> para $L \neq 0$: $\lim |f(x)| = |L|$ só implica $\lim f(x) = L$ quando $L = 0$!`,
              shortcut: r`<strong>Regra do $|L|/2$:</strong> em qualquer prova de Análise que exija afastar $f(x)$ de zero (ex: conservar sinal ou inverter $1/f(x)$), escolha $\varepsilon = |L|/2$!`
            },
            example: {
              title: 'Exemplo Guiado · x·sen(1/x) → 0 quando x → 0',
              body: r`<p><strong>Passo 1 (Checar os fatores):</strong> $\lim_{x\to 0} x = 0$, mas $\lim_{x\to 0} \sin(1/x)$ NÃO existe (oscila infinitamente entre $-1$ e $+1$).</p>
              <p><strong>Passo 2 (Usar limitação):</strong> Apesar de não ter limite, $|\sin(1/x)| \le 1$ para todo $x \neq 0$ (limitada!).</p>
              <p><strong>Passo 3 (Confronto):</strong> $-|x| \le x\sin(1/x) \le |x|$. Como $\pm |x| \to 0$, pelo Teorema do Confronto $\lim_{x\to 0} x\sin(1/x) = 0$.</p>`
            },
            fixations: [
              {
                id: 'a2_d2_f1',
                level: 1,
                source: 'Aquecimento · Recíproca de lim |f| = |L|',
                prompt: r`Se sabemos apenas que $\lim_{x\to 0} |f(x)| = 2$, podemos concluir que $\lim_{x\to 0} f(x)$ existe e vale $2$ ou $-2$?`,
                hints: [
                  r`Tente construir uma função que pule entre $+2$ e $-2$ perto de $0$ (como $f(x) = 2$ para $x \ge 0$ e $f(x) = -2$ para $x < 0$).`,
                  r`Veja que $|f(x)|$ continua constante igual a $2$, mas $f(x)$ tem limite?`
                ],
                options: [
                  r`Sim, sempre vale $2$ ou $-2$.`,
                  r`Sim, se $f$ for limitada.`,
                  r`Não: se $L \neq 0$, $|f(x)|$ pode convergir para $|L|$ enquanto $f(x)$ oscila entre $+L$ e $-L$ (a recíproca só vale para $L = 0$!).`,
                  r`Não vale nem para $L = 0$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`O valor absoluto apaga trocas de sinal entre $+2$ e $-2$; apenas quando o limite é $0$ não há dois sinais diferentes para oscilar.`,
                  steps: [
                    r`<strong>Passo 1 (Contraexemplo para $L \neq 0$):</strong> Defina $f(x) = 2$ se $x \ge 0$ e $f(x) = -2$ se $x < 0$.`,
                    r`<strong>Passo 2:</strong> Temos $|f(x)| = 2$ para todo $x$, logo $\lim_{x\to 0}|f(x)| = 2$. Mas $\lim_{x\to 0^+}f(x) = 2 \neq -2 = \lim_{x\to 0^-}f(x)$, logo $\lim_{x\to 0}f(x)$ não existe.`,
                    r`<strong>Passo 3 (Caso $L = 0$):</strong> Se $|f(x)| \to 0$, então $-|f(x)| \le f(x) \le |f(x)| \implies f(x) \to 0$ pelo Confronto.`
                  ],
                  pitfalls: r`Estender a equivalência $|f| \to 0 \iff f \to 0$ para limites não nulos.`,
                  shortcut: r`<strong>Contraexemplo de bolso:</strong> função sinal $2\,\text{sgn}(x)$ (ou $+2$ nos racionais e $-2$ nos irracionais)!`
                }
              },
              {
                id: 'a2_d2_f2',
                level: 2,
                source: 'Aplicação · Escolha de ε na Conservação de Sinal',
                prompt: r`Na demonstração de que $\lim_{x\to a} f(x) = L > 0 \implies f(x) > 0$ perto de $a$, qual escolha de $\varepsilon > 0$ na definição de limite garante $f(x) > L/2 > 0$?`,
                hints: [
                  r`A definição $|f(x) - L| < \varepsilon$ abre como $L - \varepsilon < f(x) < L + \varepsilon$.`,
                  r`Para que o piso $L - \varepsilon$ seja igual a $L/2$, quanto deve valer $\varepsilon$?`
                ],
                options: [
                  r`$\varepsilon = L$`,
                  r`$\varepsilon = 2L$`,
                  r`$\varepsilon = -L/2$`,
                  r`$\varepsilon = L/2$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como a definição de limite vale para TODO $\varepsilon > 0$, podemos escolher $\varepsilon = L/2 > 0$ para manter $f(x)$ estritamente acima de $L/2$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Como $L > 0$, o número $\varepsilon = L/2$ é estritamente positivo.`,
                    r`<strong>Passo 2:</strong> Pela definição de limite, existe $\delta > 0$ tal que $0 < |x-a| < \delta \implies L - \varepsilon < f(x) < L + \varepsilon$.`,
                    r`<strong>Passo 3:</strong> Substituindo $\varepsilon = L/2$: $f(x) > L - L/2 = L/2 > 0$.`
                  ],
                  pitfalls: r`Usar $\varepsilon = -L/2$ seria negativo quando $L > 0$ (só se usa $\varepsilon = -L/2$ quando $L < 0$!).`,
                  shortcut: r`Para qualquer sinal de $L \neq 0$, a escolha universal é $\varepsilon = |L|/2$!`
                }
              }
            ]
          },
          {
            id: 'a2_d3',
            shortTitle: 'Continuidade, TVI & Compactos',
            title: 'Degrau 3 · Continuidade, Condição de Hölder, TVI e Compactos',
            concept: {
              body: r`<ul>
                <li><strong>Hölder</strong>: se $|f(x) - f(y)| \le K |x - y|^\alpha$ ($\alpha > 0, K > 0$), então $f$ é contínua (basta escolher $\delta = (\varepsilon/K)^{1/\alpha}$).</li>
                <li><strong>Teorema do Valor Intermediário (TVI)</strong>: se $f:[a,b]\to\mathbb{R}$ é contínua e $f(a)\cdot f(b) < 0$, existe $c \in (a,b)$ com $f(c)=0$.</li>
                <li><strong>Weierstrass</strong>: a imagem contínua $f(K)$ de um compacto $K$ é compacta, logo atinge máximo e mínimo globais em $K$.</li>
              </ul>`,
              intuition: r`Para provar que duas curvas $g(x)$ e $h(x)$ se cruzam em $(a,b)$, crie a diferença $\phi(x) = g(x) - h(x)$ e mostre que ela muda de sinal entre $a$ e $b$!`,
              shortcut: r`<strong>Preservação por continuidade:</strong> imagem direta contínua preserva <strong>Compactos</strong> e <strong>Conexos</strong> (intervalos), mas NÃO preserva abertos nem fechados ilimitados!`
            },
            example: {
              title: 'Exemplo Guiado · Existência de Raiz em (0, 1) via TVI',
              body: r`<p>Existe $\alpha \in (0,1)$ tal que $\alpha^3 e^{1-\alpha^2} = \frac{1}{\sqrt{1+\alpha^2}}$?</p>
              <p><strong>Passo 1 (Passar tudo para um lado):</strong> Defina $h(x) = x^3 e^{1-x^2} - \frac{1}{\sqrt{1+x^2}}$ em $[0, 1]$ (soma/composição de funções contínuas $\implies h$ é contínua em $[0,1]$).</p>
              <p><strong>Passo 2 (Testar as pontas $0$ e $1$):</strong> Em $x=0$: $h(0) = 0 - 1 = -1 < 0$. Em $x=1$: $h(1) = 1\cdot e^0 - \frac{1}{\sqrt{2}} = 1 - \frac{1}{\sqrt{2}} > 0$.</p>
              <p><strong>Passo 3 (Aplicar TVI):</strong> Como $h(0) < 0 < h(1)$, pelo TVI existe $\alpha \in (0, 1)$ tal que $h(\alpha) = 0$!</p>`
            },
            fixations: [
              {
                id: 'a2_d3_f1',
                level: 1,
                source: 'Aquecimento · Continuidade via Desigualdade de Hölder',
                prompt: r`Se $f: \mathbb{R} \to \mathbb{R}$ satisfaz $|f(x) - f(y)| \le 4 |x - y|^{1/2}$ para todos $x, y \in \mathbb{R}$, qual escolha de $\delta$ prova que $f$ é (uniformemente) contínua?`,
                hints: [
                  r`Queremos garantir $4|x - y|^{1/2} < \varepsilon$, isto é, $|x - y|^{1/2} < \varepsilon/4$.`,
                  r`Eleve ambos os lados ao quadrado para isolar $|x - y|$.`
                ],
                options: [
                  r`$\delta = (\varepsilon / 4)^2 = \frac{\varepsilon^2}{16}$`,
                  r`$\delta = \varepsilon / 4$`,
                  r`$\delta = \sqrt{\varepsilon / 4}$`,
                  r`Não é contínua porque o expoente $1/2 < 1$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como o expoente $\alpha = 1/2 > 0$, isolamos $\delta$ invertendo a potência $1/2$ (elevando ao quadrado).`,
                  steps: [
                    r`<strong>Passo 1:</strong> Queremos $|f(x) - f(y)| \le 4|x-y|^{1/2} < \varepsilon$.`,
                    r`<strong>Passo 2:</strong> Isolando $|x-y|^{1/2}$: $|x-y|^{1/2} < \frac{\varepsilon}{4} \implies |x-y| < \left(\frac{\varepsilon}{4}\right)^2 = \frac{\varepsilon^2}{16}$.`,
                    r`<strong>Passo 3:</strong> Logo tomando $\delta = \frac{\varepsilon^2}{16} > 0$, temos $|f(x)-f(y)| < 4\sqrt{\varepsilon^2/16} = \varepsilon$.`
                  ],
                  pitfalls: r`Usar $\sqrt{\varepsilon/4}$ em vez de $(\varepsilon/4)^2$ (inverteria a direção da operação!).`,
                  shortcut: r`Na desigualdade $K\delta^\alpha = \varepsilon$, sempre passa $K$ dividindo e $\alpha$ vira expoente $1/\alpha$: $\delta = (\varepsilon/K)^{1/\alpha}$!`
                }
              },
              {
                id: 'a2_d3_f2',
                level: 2,
                source: 'Aplicação · Imagem Contínua de Compacto vs. Aberto',
                prompt: r`Qual das afirmações sobre funções contínuas $f$ está CORRETA?`,
                hints: [
                  r`Teste $f(x) = x^2$ no aberto $(-1, 1)$: a imagem é $[0, 1)$, que NÃO é aberto!`,
                  r`Teste $f(x) = 1/x$ em $(0, 1)$ (contínua em aberto limitado, mas ilimitada!) e lembre do Teorema de Weierstrass para compactos.`
                ],
                options: [
                  r`A imagem contínua de um intervalo aberto é sempre um conjunto aberto.`,
                  r`Se $K$ é compacto e $f: K \to \mathbb{R}$ é contínua, então $f(K)$ é compacto (fechado e limitado), atingindo máximo e mínimo.`,
                  r`Se $f: \mathbb{R} \to \mathbb{R}$ é contínua, a imagem inversa de um compacto é sempre compacta.`,
                  r`Toda função contínua em $(0, 1)$ é limitada.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Imagem direta por função contínua preserva compacidade (Weierstrass), mas não preserva conjuntos abertos nem limitação em abertos.`,
                  steps: [
                    r`<strong>Passo 1 (Confirmar B):</strong> Pelo Teorema de Weierstrass, se $K$ é compacto e $f$ contínua, $f(K)$ é compacto em $\mathbb{R}$, portanto fechado e limitado, contendo seu máximo e mínimo.`,
                    r`<strong>Passo 2 (Refutar A e D):</strong> $f(x)=x^2$ leva o aberto $(-1,1)$ em $[0,1)$ (não aberto); $f(x)=1/x$ é contínua em $(0,1)$ mas ilimitada.`,
                    r`<strong>Passo 3 (Refutar C):</strong> A função constante $f(x)\equiv 0$ é contínua, $\{0\}$ é compacto, mas $f^{-1}(\{0\}) = \mathbb{R}$ NÃO é compacto!`
                  ],
                  pitfalls: r`Achar que função contínua em $(0,1)$ é limitada (precisa ser contínua no intervalo FECHADO $[0,1]$!).`,
                  shortcut: r`Contraexemplo de bolso para imagem inversa de compacto: função constante $f(x)=0$ tem $f^{-1}(\{0\}) = \mathbb{R}$!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'a2_cx1',
            title: 'Prova ε-δ Guiada: lim(x → 2) 1/x = 1/2',
            represents: 'Arquétipo: Demonstração ε-δ com truncamento de denominador',
            statement: r`Vamos provar pela definição $\varepsilon$-$\delta$ que $\lim_{x \to 2} \frac{1}{x} = \frac{1}{2}$.`,
            checkpoints: [
              {
                id: 'a2_cx1_s1',
                title: 'Etapa 1: Fatorar |f(x) - L|',
                prompt: r`Como reescrevemos $\left|\frac{1}{x} - \frac{1}{2}\right|$ para evidenciar o fator $|x - 2|$?`,
                hints: [
                  r`Coloque as duas frações sobre o denominador comum $2x$.`,
                  r`Note que $|2 - x| = |x - 2|$.`
                ],
                options: [
                  r`$\frac{|x - 2|}{2}$`,
                  r`$\frac{|x + 2|}{2|x|}$`,
                  r`$\frac{|x - 2|}{2|x|}$`,
                  r`$|x - 2|\cdot|x|$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Tirando o MMC, isolamos $|x - 2|$ no numerador e deixamos o fator variável $2|x|$ no denominador.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $\frac{1}{x} - \frac{1}{2} = \frac{2 - x}{2x}$.`,
                    r`<strong>Passo 2:</strong> Aplicando módulo: $\left|\frac{2-x}{2x}\right| = \frac{|2-x|}{2|x|} = \frac{|x-2|}{2|x|}$.`
                  ],
                  pitfalls: r`Esquecer o $|x|$ no denominador ao tirar o MMC.`,
                  shortcut: r`Diferença de inversos $\left|\frac{1}{x} - \frac{1}{a}\right|$ SEMPRE vira $\frac{|x-a|}{|a|\cdot|x|}$!`
                }
              },
              {
                id: 'a2_cx1_s2',
                title: 'Etapa 2: Controlar o denominador 2|x| por baixo',
                prompt: r`Para impedir que $x$ chegue perto de $0$, impomos inicialmente $|x - 2| < 1$. Que cota inferior obtemos para $|x|$ e que cota superior para $\frac{1}{2|x|}$?`,
                hints: [
                  r`$|x - 2| < 1$ significa $1 < x < 3$.`,
                  r`Para limitar a fração $\frac{1}{2|x|}$ POR CIMA, precisamos limitar o denominador $|x|$ POR BAIXO ($|x| > 1$)!`
                ],
                options: [
                  r`$|x| > 2 \implies \frac{1}{2|x|} < \frac{1}{4}$`,
                  r`$|x| < 3 \implies \frac{1}{2|x|} < \frac{1}{6}$`,
                  r`$|x| > 0 \implies$ não dá para limitar`,
                  r`$|x| > 1 \implies \frac{1}{2|x|} < \frac{1}{2}$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Quando uma variável está no denominador, diminuir o denominador aumenta a fração — logo usamos o piso $|x| > 1$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $|x - 2| < 1 \iff -1 < x - 2 < 1 \iff 1 < x < 3$.`,
                    r`<strong>Passo 2:</strong> Como $x > 1 > 0$, temos $|x| > 1 \implies 2|x| > 2$.`,
                    r`<strong>Passo 3:</strong> Invertendo a desigualdade positiva: $\frac{1}{2|x|} < \frac{1}{2}$.`
                  ],
                  pitfalls: r`Usar $x < 3$ no denominador invertendo o sentido errado para $\frac{1}{2|x|} < \frac{1}{6}$ (falso: para $x=1{,}5$, $\frac{1}{3} > \frac{1}{6}$!).`,
                  shortcut: r`<strong>Regra da fração:</strong> para MAJORAR $1/\text{denom}$, use sempre o MENOR valor possível do denominador!`
                }
              },
              {
                id: 'a2_cx1_s3',
                title: 'Etapa 3: Escolha final de δ',
                prompt: r`Sabendo que $|x-2| < 1 \implies \left|\frac{1}{x} - \frac{1}{2}\right| < \frac{1}{2}|x - 2|$, qual escolha de $\delta > 0$ conclui a prova para todo $\varepsilon > 0$?`,
                hints: [
                  r`Precisamos garantir simultaneamente $|x - 2| < 1$ (para valer $\frac{1}{2|x|} < \frac{1}{2}$) E $\frac{1}{2}|x-2| < \varepsilon$.`,
                  r`Isole $|x-2| < 2\varepsilon$ e pegue o mínimo entre $1$ e $2\varepsilon$.`
                ],
                options: [
                  r`$\delta = \min\{1,\; 2\varepsilon\}$`,
                  r`$\delta = \min\{1,\; \varepsilon / 2\}$`,
                  r`$\delta = 2\varepsilon$`,
                  r`$\delta = \max\{1,\; 2\varepsilon\}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`O $\min$ garante que as duas desigualdades ($< 1$ e $< 2\varepsilon$) sejam satisfeitas ao mesmo tempo.`,
                  steps: [
                    r`<strong>Passo 1:</strong> De $\frac{1}{2}|x - 2| < \varepsilon$, multiplicamos por $2$ e obtemos $|x - 2| < 2\varepsilon$.`,
                    r`<strong>Passo 2:</strong> Escolhendo $\delta = \min\{1,\; 2\varepsilon\} > 0$, se $0 < |x-2| < \delta$, então vale $|x-2| < 1$ (dando $\frac{1}{2|x|} < \frac{1}{2}$) e $|x-2| < 2\varepsilon$.`,
                    r`<strong>Passo 3:</strong> Logo $\left|\frac{1}{x}-\frac{1}{2}\right| = \frac{|x-2|}{2|x|} < \frac{1}{2}\cdot(2\varepsilon) = \varepsilon$.`
                  ],
                  pitfalls: r`Usar $\varepsilon/2$ em vez de $2\varepsilon$ (daria $\varepsilon/4$, funcional mas não vem de igualar $\frac{1}{2}\delta = \varepsilon$), ou usar $\max$ (que quebraria a cota $|x-2|<1$ quando $\varepsilon$ for grande!).`,
                  shortcut: r`Sempre $\min\{\text{corte}, \dots\}$, nunca $\max$!`
                }
              }
            ]
          },
          {
            id: 'a2_cx2',
            title: 'Demonstração Guiada: Teorema do Ponto Fixo em [a, b]',
            represents: 'Arquétipo: Aplicação clássica do TVI com função auxiliar',
            statement: r`Seja $f: [a, b] \to [a, b]$ uma função contínua (isto é, $a \le f(x) \le b$ para todo $x \in [a,b]$). Queremos provar que existe $c \in [a, b]$ tal que $f(c) = c$.`,
            checkpoints: [
              {
                id: 'a2_cx2_s1',
                title: 'Etapa 1: Definir a função auxiliar g(x)',
                prompt: r`Para transformar a equação $f(c) = c$ em uma busca de raiz $g(c) = 0$, qual função auxiliar contínua definimos em $[a, b]$?`,
                hints: [
                  r`O TVI resolve equações da forma $g(c) = 0$.`,
                  r`Subtraia $x$ de $f(x)$ para que $g(x)=0$ equivalha a $f(x)=x$.`
                ],
                options: [
                  r`$g(x) = f(x) + x$`,
                  r`$g(x) = f(x) - x$`,
                  r`$g(x) = f(x) / x$`,
                  r`$g(x) = f(f(x))$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Passamos todos os termos para o mesmo lado definindo $g(x) = f(x) - x$, que preserva a continuidade em $[a,b]$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $f$ é contínua em $[a,b]$ e a função identidade $x \mapsto x$ também é contínua.`,
                    r`<strong>Passo 2:</strong> Logo $g(x) = f(x) - x$ é contínua em $[a,b]$, e $g(c) = 0 \iff f(c) = c$.`
                  ],
                  pitfalls: r`Definir $f(x)/x$ falharia caso $0 \in [a,b]$.`,
                  shortcut: r`Equação $A(x) = B(x)$ no TVI $\implies$ defina $g(x) = A(x) - B(x)$!`
                }
              },
              {
                id: 'a2_cx2_s2',
                title: 'Etapa 2: Checar os sinais nas extremidades a e b',
                prompt: r`Sabendo que $a \le f(x) \le b$ para todo $x \in [a, b]$, o que podemos afirmar sobre $g(a) = f(a) - a$ e $g(b) = f(b) - b$?`,
                hints: [
                  r`Como $f(a) \in [a, b]$, temos $f(a) \ge a$. Subtraia $a$ dos dois lados.`,
                  r`Como $f(b) \in [a, b]$, temos $f(b) \le b$. Subtraia $b$ dos dois lados.`
                ],
                options: [
                  r`$g(a) < 0$ e $g(b) > 0$ sempre.`,
                  r`$g(a) = 0$ e $g(b) = 0$ sempre.`,
                  r`$g(a) \ge 0$ e $g(b) \le 0$ (podendo ocorrer igualdade se uma extremidade já for ponto fixo).`,
                  r`Não se sabe o sinal de $g(a)$ e $g(b)$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como a imagem de $f$ não sai de $[a,b]$, $f(a)$ nunca pode ficar abaixo de $a$ e $f(b)$ nunca pode passar de $b$.`,
                  steps: [
                    r`<strong>Passo 1 (Em $x=a$):</strong> $f(a) \ge a \implies g(a) = f(a) - a \ge 0$.`,
                    r`<strong>Passo 2 (Em $x=b$):</strong> $f(b) \le b \implies g(b) = f(b) - b \le 0$.`
                  ],
                  pitfalls: r`Escrever desigualdades estritas ($> 0, < 0$) ignora o caso em que $f(a) = a$ ou $f(b) = b$.`,
                  shortcut: r`Em $[a,b]$, $a$ é o piso ($f(a) \ge a$) e $b$ é o teto ($f(b) \le b$).`
                }
              },
              {
                id: 'a2_cx2_s3',
                title: 'Etapa 3: Concluir a existência de c',
                prompt: r`Como concluímos que existe $c \in [a,b]$ com $f(c) = c$?`,
                hints: [
                  r`Trate primeiro os casos de borda ($g(a)=0$ ou $g(b)=0$).`,
                  r`Se nenhum for zero, então $g(a) > 0 > g(b)$, e aí entra o TVI!`
                ],
                options: [
                  r`Pelo Teorema de Rolle.`,
                  r`Porque toda função contínua é diferenciável.`,
                  r`Pelo Teorema de Heine-Borel.`,
                  r`Se $g(a)=0$ ou $g(b)=0$, $c=a$ ou $c=b$ já é ponto fixo; senão $g(a) > 0 > g(b)$ e o TVI garante $c \in (a,b)$ com $g(c)=0 \iff f(c)=c$.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Separamos o caso trivial das extremidades e aplicamos o TVI quando os sinais são estritamente opostos.`,
                  steps: [
                    r`<strong>Passo 1 (Bordas):</strong> Se $g(a)=0$, tome $c=a$ ($f(a)=a$). Se $g(b)=0$, tome $c=b$ ($f(b)=b$).`,
                    r`<strong>Passo 2 (Interior):</strong> Caso contrário, $g(a) > 0$ e $g(b) < 0$. Como $g$ é contínua em $[a,b]$, pelo TVI existe $c \in (a,b)$ tal que $g(c) = 0 \implies f(c) = c$.`
                  ],
                  pitfalls: r`Aplicar o TVI diretamente sem mencionar o caso $g(a)=0$ ou $g(b)=0$ (em provas rigorosas, esse detalhe conta pontos!).`,
                  shortcut: r`Sempre inclua a frase "Se $g(a)=0$ ou $g(b)=0$, já temos a solução na borda; senão aplicamos o TVI".`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // MÓDULO 3 — DERIVADA, PATOLOGIAS E TEOREMA DO VALOR MÉDIO
      // =========================================================================
      {
        id: 'a3',
        title: 'Derivada, Patologias e Teorema do Valor Médio',
        listRef: 'Derivada & TVM',
        description: 'Compreenda a caracterização infinitesimal da derivada, funções patológicas (C¹ vs derivável, |x|³, e^{-1/x²}), Rolle, Lagrange TVM, Cauchy TVM e Darboux.',
        steps: [
          {
            id: 'a3_d1',
            shortTitle: 'Derivada & Patologias',
            title: 'Degrau 1 · Resto Infinitesimal, Derivada Simétrica e Patologias',
            concept: {
              body: r`<p>$f$ é <strong>derivável</strong> em $a$ com derivada $\alpha$ $\iff f(a+h) = f(a) + \alpha h + r(h)$ com $\lim_{h\to 0}\frac{r(h)}{h} = 0$. Toda função derivável em $a$ é contínua em $a$.</p>
              <p><strong>Exemplos patológicos essenciais</strong>:</p>
              <ul>
                <li>$f(x) = x^2\sin(1/x)$ ($f(0)=0$): derivável em todo $\mathbb{R}$ ($f'(0)=0$), mas $f'$ NÃO é contínua em $0$ (não é $C^1$)!</li>
                <li>$f(x) = x^2\mathbb{I}_\mathbb{Q}(x)$: derivável APENAS em $x = 0$ ($|f(x)| \le x^2 \implies f'(0)=0$).</li>
                <li>$f(x) = |x|^3$: tem $f'(x) = 3x|x|$ e $f''(x) = 6|x|$ contínuas ($f \in C^2$), mas $f'''(0)$ NÃO existe!</li>
              </ul>`,
              warning: r`Se $f$ é derivável em $a$, então $\lim_{h\to 0}\frac{f(a+h)-f(a-h)}{2h} = f'(a)$. Porém a <strong>recíproca é falsa</strong>: para $f(x)=|x|$ em $a=0$, o limite simétrico dá $0$, mas $f$ não é derivável em $0$!`,
              shortcut: r`<strong>Escada de regularidade:</strong> $C^\infty \subset \dots \subset C^2 \subset C^1 \subset \text{Derivável} \subset \text{Contínua}$. Nenhuma inclusão volta! Para $|x|^k$ ($k$ ímpar), a classe é $C^{k-1}$!`
            },
            example: {
              title: 'Exemplo Guiado · |f(x)| ≤ x² garante f\'(0) = 0',
              body: r`<p>Se $|f(x)| \le x^2$ para todo $x \in \mathbb{R}$, prove que $f$ é derivável em $0$ com $f'(0) = 0$:</p>
              <p><strong>Passo 1 (Achar $f(0)$):</strong> Substituindo $x = 0$: $|f(0)| \le 0^2 = 0 \implies f(0) = 0$.</p>
              <p><strong>Passo 2 (Limitar o quociente incremental):</strong> Para $h \neq 0$, $\left|\frac{f(h) - f(0)}{h}\right| = \frac{|f(h)|}{|h|} \le \frac{h^2}{|h|} = |h|$.</p>
              <p><strong>Passo 3 (Confronto):</strong> Como $-|h| \le \frac{f(h)-f(0)}{h} \le |h|$ e $\lim_{h\to 0}|h| = 0$, existe o limite e $f'(0) = 0$ (mesmo se $f$ for descontínua em todo $x \neq 0$!).</p>`
            },
            fixations: [
              {
                id: 'a3_d1_f1',
                level: 1,
                source: 'Aquecimento · Derivada Simétrica e Regularidade',
                prompt: r`Sobre diferenciabilidade e classes $C^k$, qual afirmação está CORRETA?`,
                hints: [
                  r`Para $f(x) = |x|^3$, escreva $f(x) = x^3$ ($x \ge 0$) e $-x^3$ ($x < 0$), derive duas vezes e cheque as derivadas laterais da 3ª derivada em $0$.`,
                  r`Para as demais, lembre dos contraexemplos $|x|$ (derivada simétrica), $x^2\sin(1/x)$ (derivável não-$C^1$) e $x^2\mathbb{I}_\mathbb{Q}(x)$ (derivável só em $0$).`
                ],
                options: [
                  r`A função $f(x) = |x|^3$ é de classe $C^2(\mathbb{R})$, mas não possui 3ª derivada em $x = 0$.`,
                  r`Se $\lim_{h\to 0}\frac{f(a+h)-f(a-h)}{2h}$ existe, então $f$ é derivável em $a$.`,
                  r`Toda função derivável em todo $\mathbb{R}$ tem derivada $f'$ contínua.`,
                  r`Se $f$ é derivável só em $x=0$, então $f$ precisa ser contínua em todo $\mathbb{R}$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Cada derivação de $|x|^3$ derruba uma potência de $x$: na 2ª derivada ainda sobra $6|x|$ (contínua com bico em $0$), impedindo a 3ª derivada em $0$.`,
                  steps: [
                    r`<strong>Passo 1 ($x > 0$ vs $x < 0$):</strong> Para $x > 0$, $f(x)=x^3 \implies f'(x)=3x^2 \implies f''(x)=6x \implies f'''(x)=6$. Para $x < 0$, $f(x)=-x^3 \implies f'(x)=-3x^2 \implies f''(x)=-6x \implies f'''(x)=-6$.`,
                    r`<strong>Passo 2 (Em $x = 0$):</strong> $f'(0) = 0$ e $f''(0) = 0$, então $f''(x) = 6|x|$ é contínua em $\mathbb{R}$ ($f \in C^2$).`,
                    r`<strong>Passo 3:</strong> Porém as derivadas laterais de $f''$ em $0$ são $-6 \neq +6$, logo $f'''(0)$ não existe.`
                  ],
                  pitfalls: r`Achar que $|x|^3$ é $C^3$ ou que toda função derivável é $C^1$.`,
                  shortcut: r`Para $k$ ímpar, $|x|^k$ é sempre de classe $C^{k-1}(\mathbb{R})$ e NÃO possui $k$-ésima derivada em $0$!`
                }
              },
              {
                id: 'a3_d1_f2',
                level: 2,
                source: 'Aplicação · e^{-1/x²} e Derivadas Nulas em 0',
                prompt: r`Considere $f(x) = e^{-1/x^2}$ para $x \neq 0$ e $f(0) = 0$. O que acontece com as derivadas $f^{(n)}(0)$ na origem?`,
                hints: [
                  r`Quando $x \to 0$, $1/x^2 \to +\infty$, logo $e^{-1/x^2}$ vai a zero mais rápido que qualquer potência $x^k$ (trocando $u = 1/x \to \infty$, $\frac{u^k}{e^{u^2}} \to 0$).`,
                  r`Logo $\lim_{h\to 0}\frac{f(h)}{h} = 0$, e o mesmo acontece para todas as derivadas seguintes!`
                ],
                options: [
                  r`$f'(0) = 0$, mas $f''(0) = 2$.`,
                  r`$f$ é $C^\infty(\mathbb{R})$ e $f^{(n)}(0) = 0$ para TODO $n \ge 1$ (mesmo sem ser identicamente nula!).`,
                  r`$f$ não é nem contínua em $x=0$.`,
                  r`As derivadas pares são não-nulas.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`O termo exponencial $e^{-1/x^2}$ esmaga qualquer potência negativa de $x$ quando $x \to 0$, zerando todas as derivadas na origem.`,
                  steps: [
                    r`<strong>Passo 1 (Continuidade e 1ª derivada em $0$):</strong> Fazendo $u = 1/|x| \to \infty$, $\frac{e^{-1/x^2}}{x} = \pm u e^{-u^2} \to 0$, logo $f'(0) = 0$.`,
                    r`<strong>Passo 2 (Derivadas superiores):</strong> Para $x \neq 0$, derivar $e^{-1/x^2}$ gera sempre um polinômio $P_n(1/x)\cdot e^{-1/x^2}$.`,
                    r`<strong>Passo 3 (Indução):</strong> Como $\lim_{x\to 0} \frac{P_n(1/x)}{x}e^{-1/x^2} = 0$ (exponencial vence qualquer polinômio), por indução $f^{(n)}(0) = 0$ para todo $n \ge 1$.`
                  ],
                  pitfalls: r`Achar que $f \in C^\infty$ e $f^{(n)}(0) = 0\;\forall n$ implica $f \equiv 0$: esse é o contraexemplo clássico de função $C^\infty$ NÃO analítica!`,
                  shortcut: r`Memorize $f(x) = e^{-1/x^2}$ ($f(0)=0$) como o contraexemplo padrão de "$C^\infty$, todas as derivadas $0$ na origem, mas $f \not\equiv 0$".`
                }
              }
            ]
          },
          {
            id: 'a3_d2',
            shortTitle: 'Rolle & TVM de Lagrange',
            title: 'Degrau 2 · Teorema de Rolle, TVM de Lagrange e Funções Lipschitz',
            concept: {
              body: r`<p><strong>TVM de Lagrange</strong>: se $f$ é contínua em $[a,b]$ e derivável em $(a,b)$, existe $c \in (a,b)$ tal que:</p>
              $$f(b) - f(a) = f'(c)(b - a).$$
              <p><strong>Consequências imediatas</strong>: (1) $|f'(x)| \le K$ em $(a,b) \implies |f(x)-f(y)| \le K|x-y|$ (Lipschitziana); (2) $f' \equiv 0 \implies f$ constante; (3) $f'(x) > 0 \implies f$ estritamente crescente.</p>`,
              intuition: r`O TVM transforma informações sobre a derivada $f'(c)$ em desigualdades globais entre $f(x)$ e $f(y)$!`,
              shortcut: r`<strong>Receita do TVM para desigualdades:</strong> quer provar $A(x) > B(x)$ ou $|f(x)-f(y)| \le K|x-y|$? Aplique o TVM no intervalo $[0, x]$ (ou $[x, y]$) e majore/minore $f'(c)$ usando $0 < c < x$!`
            },
            example: {
              title: 'Exemplo Guiado · Provando |cos x - cos y| ≤ |x - y|',
              body: r`<p><strong>Passo 1:</strong> Se $x = y$, ambos os lados valem $0$ e vale a desigualdade. Se $x \neq y$, aplique o TVM de Lagrange a $f(t) = \cos t$ no intervalo entre $x$ e $y$.</p>
              <p><strong>Passo 2:</strong> Existe $c$ entre $x$ e $y$ tal que $\cos x - \cos y = (-\sin c)(x - y)$.</p>
              <p><strong>Passo 3:</strong> Tomando módulo e usando $|\sin c| \le 1$: $|\cos x - \cos y| = |\sin c|\cdot |x - y| \le 1\cdot|x - y| = |x - y|$.</p>`
            },
            fixations: [
              {
                id: 'a3_d2_f1',
                level: 1,
                source: 'Aquecimento · Desigualdade eˣ ≥ 1 + x via TVM',
                prompt: r`Como o TVM aplicado a $f(t) = e^t$ em $[0, x]$ (para $x > 0$) prova imediatamente que $e^x > 1 + x$?`,
                hints: [
                  r`Escreva o TVM para $f(t) = e^t$ em $[0, x]$: $e^x - e^0 = f'(c)(x - 0)$.`,
                  r`Como $c \in (0, x)$ e $c > 0$, quanto vale $e^c$ comparado a $e^0 = 1$?`
                ],
                options: [
                  r`Porque $e^c < 1$ para $c > 0$.`,
                  r`Porque $e^0 = 0$.`,
                  r`Porque $e^x - 1 = e^c \cdot x$ com $c \in (0, x)$, e como $c > 0$, temos $e^c > e^0 = 1$, logo $e^x - 1 > x$.`,
                  r`Pelo Teorema de Rolle em $[0, x]$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $e^t$ é estritamente crescente, qualquer ponto intermediário $c > 0$ tem derivada $e^c > 1$.`,
                  steps: [
                    r`<strong>Passo 1 (Aplicar TVM em $[0,x]$):</strong> Existe $c \in (0, x)$ tal que $\frac{e^x - e^0}{x - 0} = e^c \implies e^x - 1 = e^c \cdot x$.`,
                    r`<strong>Passo 2 (Limitar $e^c$):</strong> Como $c > 0$, temos $e^c > e^0 = 1$.`,
                    r`<strong>Passo 3 (Multiplicar por $x > 0$):</strong> $e^x - 1 = e^c x > 1\cdot x \implies e^x > 1 + x$.`
                  ],
                  pitfalls: r`Se $x < 0$, também vale $e^x > 1 + x$, mas o motivo muda: $c \in (x,0) \implies e^c < 1$, e multiplicar por $x < 0$ inverte a desigualdade para $e^c x > x$!`,
                  shortcut: r`Em $[0, x]$, $(e^x - 1)/x = e^c > 1$ para $x > 0$: 1 linha de TVM!`
                }
              },
              {
                id: 'a3_d2_f2',
                level: 2,
                source: 'Aplicação · Contração e Unicidade de Ponto Fixo',
                prompt: r`Se $f: \mathbb{R} \to \mathbb{R}$ é derivável e satisfaz $|f'(x)| \le \frac{1}{2}$ para todo $x \in \mathbb{R}$, o que podemos garantir pelo TVM?`,
                hints: [
                  r`Pelo TVM, $|f(x) - f(y)| = |f'(c)||x - y| \le \frac{1}{2}|x - y|$ (contração!).`,
                  r`Se houvesse dois pontos fixos $c_1 \neq c_2$ com $f(c_1)=c_1$ e $f(c_2)=c_2$, substitua $x=c_1, y=c_2$ nessa desigualdade.`
                ],
                options: [
                  r`$f$ é constante.`,
                  r`$f$ é não-limitada.`,
                  r`$f$ pode ter infinitos pontos fixos.`,
                  r`$f$ é $\frac{1}{2}$-Lipschitz ($|f(x)-f(y)| \le \frac{1}{2}|x-y|$) e tem NO MÁXIMO um ponto fixo.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Uma contração encolhe distâncias pela metade, tornando impossível que dois pontos distintos fiquem parados no mesmo lugar.`,
                  steps: [
                    r`<strong>Passo 1 (Lipschitz):</strong> Dados $x, y \in \mathbb{R}$, pelo TVM existe $c$ entre $x$ e $y$ tal que $|f(x)-f(y)| = |f'(c)||x-y| \le \frac{1}{2}|x-y|$.`,
                    r`<strong>Passo 2 (Unicidade do ponto fixo):</strong> Suponha $f(c_1)=c_1$ e $f(c_2)=c_2$. Então $|c_1 - c_2| = |f(c_1)-f(c_2)| \le \frac{1}{2}|c_1 - c_2|$.`,
                    r`<strong>Passo 3:</strong> Passando para o mesmo lado: $\frac{1}{2}|c_1 - c_2| \le 0 \implies |c_1 - c_2| = 0 \implies c_1 = c_2$.`
                  ],
                  pitfalls: r`Achar que $|f'| \le 1/2$ obriga $f$ a ser constante (ex: $f(x) = x/2$ tem $f'=1/2$ e não é constante!).`,
                  shortcut: r`Qualquer contração ($K < 1$) em $\mathbb{R}$ tem no máximo $1$ ponto fixo (e pelo Teorema de Banach, exatamente $1$!).`
                }
              }
            ]
          },
          {
            id: 'a3_d3',
            shortTitle: 'Cauchy TVM & Darboux',
            title: 'Degrau 3 · TVM de Cauchy, L\'Hôpital e Teorema de Darboux',
            concept: {
              body: r`<ul>
                <li><strong>TVM de Cauchy</strong>: se $f, g$ são contínuas em $[a,b]$ e deriváveis em $(a,b)$ com $g'(x)\neq 0$, existe $c \in (a,b)$ tal que $\frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(c)}{g'(c)}$.</li>
                <li><strong>Teorema de Darboux</strong>: mesmo que $f'$ seja descontínua, toda função derivada $f':[a,b]\to\mathbb{R}$ possui a <strong>Propriedade do Valor Intermediário</strong>! (Logo uma função com salto de descontinuidade NÃO pode ser derivada de nenhuma função.)</li>
              </ul>`,
              intuition: r`O Teorema de Darboux diz que "derivadas não dão saltos": se $f'(a) = -1$ e $f'(b) = +1$, obrigatoriamente $f'$ passa por $0$ em algum ponto no meio!`,
              shortcut: r`<strong>Detector de "não é derivada":</strong> viu uma função com descontinuidade de salto (ex: degrau, piso $\lfloor x\rfloor$, função sinal)? Pelo Teorema de Darboux, ela NUNCA é derivada de função alguma!`
            },
            example: {
              title: 'Exemplo Guiado · Por que função com salto não tem primitiva derivável',
              body: r`<p>Considere $h(x) = 0$ para $x < 0$ e $h(x) = 1$ para $x \ge 0$.</p>
              <p><strong>Passo 1 (Supor que existe $F$ com $F' = h$ em $[-1, 1]$):</strong> Então $F'(-1) = h(-1) = 0$ e $F'(1) = h(1) = 1$.</p>
              <p><strong>Passo 2 (Aplicar Darboux):</strong> Como $1/2$ está entre $0$ e $1$, pelo Teorema de Darboux deveria existir $c \in (-1, 1)$ tal que $F'(c) = 1/2$.</p>
              <p><strong>Passo 3 (Contradição):</strong> Mas $h(x)$ só assume os valores $0$ e $1$, nunca $1/2$! Logo não existe tal $F$.</p>`
            },
            fixations: [
              {
                id: 'a3_d3_f1',
                level: 1,
                source: 'Aquecimento · Teorema de Darboux',
                prompt: r`Seja $g(x) = -1$ se $x \le 0$ e $g(x) = +1$ se $x > 0$. Existe alguma função derivável $F: \mathbb{R} \to \mathbb{R}$ tal que $F'(x) = g(x)$ para todo $x \in \mathbb{R}$?`,
                hints: [
                  r`Note que $g(-1) = -1$ e $g(1) = +1$, mas $g$ nunca assume o valor $0$.`,
                  r`Que teorema exige que toda derivada $F'$ passe por todos os valores intermediários entre $F'(-1)$ e $F'(1)$?`
                ],
                options: [
                  r`Não: pelo Teorema de Darboux, toda derivada assume os valores intermediários, logo uma função com salto ($-1$ para $+1$) não pode ser derivada de nenhuma $F$.`,
                  r`Sim, $F(x) = |x|$ resolve para todo $x \in \mathbb{R}$.`,
                  r`Sim, basta integrar $g(x)$ no sentido de Riemann.`,
                  r`Sim, porque $g$ tem apenas uma descontinuidade.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Embora $g$ seja Riemann-integrável (a integral $F(x)=|x|$ existe!), $F$ não é derivável em $x=0$ justamente porque $g$ tem um salto ali.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Se existisse $F$ derivável em todo $\mathbb{R}$ com $F' = g$, teríamos $F'(-1) = -1$ e $F'(1) = +1$.`,
                    r`<strong>Passo 2:</strong> Pelo Teorema de Darboux, como $-1 < 0 < 1$, existiria $c \in (-1, 1)$ com $F'(c) = 0$.`,
                    r`<strong>Passo 3:</strong> Absurdo, pois $g(x) \in \{-1, +1\}$ para todo $x \in \mathbb{R}$.`
                  ],
                  pitfalls: r`Responder $F(x)=|x|$ esquece que $|x|$ NÃO é derivável em $x=0$, logo não satisfaz $F'(0) = -1$.`,
                  shortcut: r`Salto em $g \implies$ $g$ NÃO é derivada em todo ponto (Darboux).`
                }
              },
              {
                id: 'a3_d3_f2',
                level: 2,
                source: 'Aplicação · Erro Clássico na Regra de L\'Hôpital',
                prompt: r`Para calcular $\lim_{x\to\infty} \frac{x + \sin x}{x}$, um aluno aplica L'Hôpital e obtém $\lim_{x\to\infty} (1 + \cos x)$, que não existe — concluindo que o limite original não existe. Onde está o erro?`,
                hints: [
                  r`Simplifique a fração original dividindo cada termo do numerador por $x$: $1 + \frac{\sin x}{x}$.`,
                  r`A Regra de L'Hôpital só diz "se $\lim f'/g'$ existir, então $\lim f/g$ é igual a ele" — se $\lim f'/g'$ não existir, a regra NÃO se aplica!`
                ],
                options: [
                  r`O limite original de fato não existe.`,
                  r`L'Hôpital exige que $\lim \frac{f'(x)}{g'(x)}$ EXISTA (ou seja $\pm\infty$); se o limite das derivadas oscilar, nada se conclui — o limite real é $1 + \lim \frac{\sin x}{x} = 1$.`,
                  r`Faltou derivar uma segunda vez.`,
                  r`Não se pode aplicar L'Hôpital para $x \to \infty$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A Regra de L'Hôpital é uma implicação em mão única: o fracasso de $\lim f'/g'$ não prova que $\lim f/g$ não existe.`,
                  steps: [
                    r`<strong>Passo 1 (Cálculo direto):</strong> $\frac{x + \sin x}{x} = \frac{x}{x} + \frac{\sin x}{x} = 1 + \frac{\sin x}{x}$ ($x \neq 0$).`,
                    r`<strong>Passo 2 (Confronto):</strong> Como $-\frac{1}{x} \le \frac{\sin x}{x} \le \frac{1}{x}$ para $x > 0$ e $\pm\frac{1}{x} \to 0$, temos $\lim_{x\to\infty}\frac{\sin x}{x} = 0$.`,
                    r`<strong>Passo 3 (Conclusão):</strong> O limite original existe e vale $1 + 0 = 1$; L'Hôpital falhou porque $\lim (1+\cos x)$ oscila.`
                  ],
                  pitfalls: r`Concluir "não existe $\lim f/g$" só porque $\lim f'/g'$ não existe.`,
                  shortcut: r`Antes de usar L'Hôpital no $\infty/\infty$, divida pelo termo dominante ($x$): $\frac{x+\sin x}{x} = 1 + \frac{\sin x}{x} \to 1$ na hora!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'a3_cx1',
            title: 'Prova Guiada: Condição de Hölder com α > 1 Implica Constante',
            represents: 'Arquétipo: Demonstração clássica via definição de derivada e TVM',
            statement: r`Seja $f: \mathbb{R} \to \mathbb{R}$ satisfazendo $|f(x) - f(y)| \le K |x - y|^\alpha$ com $K > 0$ e $\alpha > 1$ para todos $x, y \in \mathbb{R}$. Vamos provar que $f$ é constante.`,
            checkpoints: [
              {
                id: 'a3_cx1_s1',
                title: 'Etapa 1: Limitar o quociente incremental',
                prompt: r`Fixe $x \in \mathbb{R}$ qualquer e tome $y \neq x$. Dividindo a desigualdade por $|y - x|$, o que obtemos para $\left|\frac{f(y) - f(x)}{y - x}\right|$?`,
                hints: [
                  r`Note que $|f(x) - f(y)| = |f(y) - f(x)|$ e $|x - y| = |y - x| > 0$.`,
                  r`Simplifique $\frac{|y - x|^\alpha}{|y - x|} = |y - x|^{\alpha - 1}$.`
                ],
                options: [
                  r`$\left|\frac{f(y)-f(x)}{y-x}\right| \le K$`,
                  r`$\left|\frac{f(y)-f(x)}{y-x}\right| \ge K|y-x|^{\alpha-1}$`,
                  r`$\left|\frac{f(y)-f(x)}{y-x}\right| \le K |y - x|^{\alpha - 1}$`,
                  r`O quociente diverge para $\infty$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Dividir por $|y - x| > 0$ preserva a desigualdade e reduz o expoente de $\alpha$ para $\alpha - 1 > 0$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Como $y \neq x$, $|y - x| > 0$.`,
                    r`<strong>Passo 2:</strong> Dividindo $|f(y)-f(x)| \le K|y-x|^\alpha$ por $|y-x|$: $\left|\frac{f(y)-f(x)}{y-x}\right| \le \frac{K|y-x|^\alpha}{|y-x|} = K|y-x|^{\alpha - 1}$.`
                  ],
                  pitfalls: r`Se fosse $\alpha = 1$ (Lipschitz), o expoente seria $\alpha - 1 = 0$, sobrando $K$ constante (e $f(x) = Kx$ não é constante!).`,
                  shortcut: r`A chave inteira da prova está no sinal do expoente $\alpha - 1$: se $\alpha > 1$, sobra potência positiva de $|y-x|$!`
                }
              },
              {
                id: 'a3_cx1_s2',
                title: 'Etapa 2: Passar ao limite y → x',
                prompt: r`Fazendo $y \to x$ na desigualdade anterior (com $\alpha - 1 > 0$), o que concluímos sobre a existência e o valor de $f'(x)$?`,
                hints: [
                  r`Como $\alpha - 1 > 0$, quando $y \to x$ temos $|y - x|^{\alpha - 1} \to 0$.`,
                  r`Use o Teorema do Confronto em $0 \le \left|\frac{f(y)-f(x)}{y-x}\right| \le K|y-x|^{\alpha - 1}$.`
                ],
                options: [
                  r`$f$ não é derivável.`,
                  r`$f'(x) = K$.`,
                  r`Apenas que $|f'(x)| \le K$.`,
                  r`Pelo Teorema do Confronto, $\lim_{y\to x}\frac{f(y)-f(x)}{y-x} = 0$, logo $f$ é derivável e $f'(x) = 0$ para TODO $x \in \mathbb{R}$.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como o limitante superior $K|y-x|^{\alpha-1}$ vai a zero, o quociente incremental é esmagado para $0$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $0 \le \left|\frac{f(y)-f(x)}{y-x}\right| \le K|y-x|^{\alpha-1}$.`,
                    r`<strong>Passo 2:</strong> Como $\alpha - 1 > 0$, $\lim_{y\to x} K|y-x|^{\alpha-1} = 0$.`,
                    r`<strong>Passo 3:</strong> Pelo Teorema do Confronto, $f'(x) = \lim_{y\to x}\frac{f(y)-f(x)}{y-x} = 0$ para todo $x \in \mathbb{R}$.`
                  ],
                  pitfalls: r`Escrever $f'(x) = 0$ sem antes provar via Confronto que a derivada EXISTE.`,
                  shortcut: r`Confronto com $0$ sempre garante existência e valor ao mesmo tempo!`
                }
              },
              {
                id: 'a3_cx1_s3',
                title: 'Etapa 3: Concluir que f é constante via TVM',
                prompt: r`Como passamos de "$f'(x) = 0$ para todo $x \in \mathbb{R}$" para "$f$ é constante"?`,
                hints: [
                  r`Pegue dois pontos quaisquer $a < b$ em $\mathbb{R}$.`,
                  r`Aplique o TVM de Lagrange a $f$ no intervalo $[a, b]$.`
                ],
                options: [
                  r`Dados $a < b$, pelo TVM existe $c \in (a,b)$ com $f(b) - f(a) = f'(c)(b-a) = 0 \cdot (b-a) = 0 \implies f(a) = f(b)$.`,
                  r`Pelo Teorema do Valor Intermediário.`,
                  r`Porque toda função com derivada zero em $x=0$ é constante.`,
                  r`Por integração por partes.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`O TVM de Lagrange conecta derivada nula em um intervalo conexo à constância global da função.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Sejam $a < b$ dois reais quaisquer.`,
                    r`<strong>Passo 2:</strong> Como $f$ é derivável em todo $\mathbb{R}$, pelo TVM existe $c \in (a,b)$ tal que $f(b) - f(a) = f'(c)(b-a)$.`,
                    r`<strong>Passo 3:</strong> Como $f'(c) = 0$, segue $f(b) = f(a)$ para quaisquer $a, b$, logo $f$ é constante.`
                  ],
                  pitfalls: r`Em domínios desconexos como $(0,1)\cup(2,3)$, $f' \equiv 0$ permite constantes diferentes em cada pedaço.`,
                  shortcut: r`Derivada nula em intervalo $\xrightarrow{\text{TVM}}$ função constante!`
                }
              }
            ]
          },
          {
            id: 'a3_cx2',
            title: 'Prova Guiada: Construção do TVM de Cauchy via Rolle',
            represents: 'Arquétipo: Demonstração do TVM de Cauchy por função auxiliar',
            statement: r`Sejam $f, g: [a,b] \to \mathbb{R}$ contínuas em $[a,b]$ e deriváveis em $(a,b)$, com $g(b) \neq g(a)$ e $g'(x) \neq 0$ em $(a,b)$. Vamos provar que existe $c \in (a,b)$ tal que $\frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(c)}{g'(c)}$.`,
            checkpoints: [
              {
                id: 'a3_cx2_s1',
                title: 'Etapa 1: Escolher a função auxiliar h(x)',
                prompt: r`Para aplicar o Teorema de Rolle em $[a,b]$, qual função auxiliar $h(x)$ garante automaticamente $h(a) = h(b)$?`,
                hints: [
                  r`Defina $h(x) = f(x) - \lambda\big(g(x) - g(a)\big)$ de forma que $h(a) = f(a)$ e $h(b) = f(a)$.`,
                  r`Resolva $f(b) - \lambda(g(b)-g(a)) = f(a)$ para achar $\lambda = \frac{f(b)-f(a)}{g(b)-g(a)}$.`
                ],
                options: [
                  r`$h(x) = f(x) / g(x)$`,
                  r`$h(x) = f(x) - \frac{f(b)-f(a)}{g(b)-g(a)}\big(g(x) - g(a)\big)$`,
                  r`$h(x) = f(x) - g(x)$`,
                  r`$h(x) = f'(x) - g'(x)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Subtraímos de $f(x)$ uma função proporcional a $g(x)-g(a)$ ajustada para igualar os valores de $h$ nas pontas $a$ e $b$.`,
                  steps: [
                    r`<strong>Passo 1 (Checar em $x=a$):</strong> $h(a) = f(a) - \lambda(g(a)-g(a)) = f(a)$.`,
                    r`<strong>Passo 2 (Checar em $x=b$):</strong> $h(b) = f(b) - \frac{f(b)-f(a)}{g(b)-g(a)}(g(b)-g(a)) = f(b) - (f(b)-f(a)) = f(a)$.`,
                    r`<strong>Passo 3:</strong> Logo $h(a) = h(b) = f(a)$, e $h$ é contínua em $[a,b]$ e derivável em $(a,b)$.`
                  ],
                  pitfalls: r`Tentar usar $f(x)/g(x)$ falha caso $g(x)$ passe por $0$ em algum ponto de $[a,b]$.`,
                  shortcut: r`Para lembrar da função auxiliar de Cauchy: ela é o determinante $\det\begin{pmatrix}f(x)-f(a) & g(x)-g(a)\\ f(b)-f(a) & g(b)-g(a)\end{pmatrix}$ dividido por $g(b)-g(a)$!`
                }
              },
              {
                id: 'a3_cx2_s2',
                title: 'Etapa 2: Aplicar o Teorema de Rolle a h(x)',
                prompt: r`Como $h$ é contínua em $[a,b]$, derivável em $(a,b)$ e $h(a) = h(b)$, o que garante o Teorema de Rolle?`,
                hints: [
                  r`O Teorema de Rolle garante um ponto $c \in (a,b)$ com derivada NULA ($h'(c) = 0$).`,
                  r`Derive $h(x) = f(x) - \lambda(g(x) - g(a))$ lembrando que $g(a)$ e $\lambda$ são constantes.`
                ],
                options: [
                  r`Existe $c \in (a,b)$ tal que $h(c) = 0$.`,
                  r`$h'(x) = 0$ para todo $x \in (a,b)$.`,
                  r`Existe $c \in (a,b)$ tal que $h'(c) = f'(c) - \frac{f(b)-f(a)}{g(b)-g(a)}g'(c) = 0$.`,
                  r`Existe $c \in (a,b)$ tal que $f(c) = g(c)$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Aplicamos Rolle em $h$ para obter $c \in (a,b)$ onde $h'(c) = 0$.`,
                  steps: [
                    r`<strong>Passo 1 (Derivar $h$):</strong> $h'(x) = f'(x) - \frac{f(b)-f(a)}{g(b)-g(a)} g'(x)$ (pois $g(a)$ é constante e sua derivada é $0$).`,
                    r`<strong>Passo 2 (Aplicar Rolle):</strong> Existe $c \in (a,b)$ com $h'(c) = 0 \implies f'(c) - \frac{f(b)-f(a)}{g(b)-g(a)}g'(c) = 0$.`
                  ],
                  pitfalls: r`Confundir Rolle ($h'(c)=0$) com TVI ($h(c)=0$).`,
                  shortcut: r`Rolle = tangente horizontal = $h'(c) = 0$!`
                }
              },
              {
                id: 'a3_cx2_s3',
                title: 'Etapa 3: Dividir por g\'(c)',
                prompt: r`Por que podemos dividir $f'(c) = \frac{f(b)-f(a)}{g(b)-g(a)} g'(c)$ por $g'(c)$ para concluir $\frac{f'(c)}{g'(c)} = \frac{f(b)-f(a)}{g(b)-g(a)}$?`,
                hints: [
                  r`Para dividir uma equação por $g'(c)$, a única exigência é $g'(c) \neq 0$.`,
                  r`Verifique no enunciado a hipótese dada sobre $g'(x)$ em $(a,b)$.`
                ],
                options: [
                  r`Porque $g(b) \neq g(a)$ já garante isso.`,
                  r`Porque $g$ é contínua.`,
                  r`Porque $f'(c) \neq 0$.`,
                  r`Porque foi assumido $g'(x) \neq 0$ para todo $x \in (a,b)$ (e note que caso $f$ e $g$ tenham derivadas que se anulem juntas, a divisão seria inválida!).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A hipótese $g'(x) \neq 0$ em $(a,b)$ garante que não dividimos por zero (e pelo TVM de Lagrange também garante $g(b)\neq g(a)$).`,
                  steps: [
                    r`<strong>Passo 1:</strong> Como $c \in (a,b)$ e $g'(x) \neq 0$ em todo $(a,b)$, certamente $g'(c) \neq 0$.`,
                    r`<strong>Passo 2:</strong> Dividindo ambos os lados de $f'(c) = \frac{f(b)-f(a)}{g(b)-g(a)} g'(c)$ por $g'(c)$, obtemos $\frac{f'(c)}{g'(c)} = \frac{f(b)-f(a)}{g(b)-g(a)}$.`
                  ],
                  pitfalls: r`Esquecer que se $g'(c)=0$, o quociente $f'(c)/g'(c)$ nem sequer está definido.`,
                  shortcut: r`Na forma de produto $f'(c)[g(b)-g(a)] = g'(c)[f(b)-f(a)]$, nunca há risco de divisão por zero!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // MÓDULO 4 — FÓRMULA DE TAYLOR E ESTIMATIVA DE ERROS
      // =========================================================================
      {
        id: 'a4',
        title: 'Fórmula de Taylor e Estimativa de Erros',
        listRef: 'Fórmula de Taylor',
        description: 'Domine os restos de Peano (infinitesimal) e de Lagrange, unicidade do polinômio de Taylor, controle de erro e derivadas de ordem alta.',
        steps: [
          {
            id: 'a4_d1',
            shortTitle: 'Polinômio & Resto de Peano',
            title: 'Degrau 1 · Polinômio de Taylor, Unicidade e Resto de Peano',
            concept: {
              body: r`<p>Se $f$ é $n$ vezes derivável em $a$, vale a <strong>Fórmula de Taylor com Resto de Peano</strong>:</p>
              $$f(a+h) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!} h^k + r_n(h), \quad \text{com } \lim_{h\to 0}\frac{r_n(h)}{h^n} = 0.$$
              <p><strong>Unicidade</strong>: se $f(a+h) = P(h) + r(h)$ com $\text{grau}(P) \le n$ e $r(h)/h^n \to 0$, então $P(h)$ é NECESSARIAMENTE o polinômio de Taylor de $f$ em $a$!</p>`,
              intuition: r`O Resto de Peano diz que $r_n(h)$ encolhe ainda mais rápido que $h^n$ quando $h \to 0$. Use o visualizador para ver $P_n(x)$ colando em $f(x)$ perto de $0$.`,
              shortcut: r`<strong>Leitura instantânea de derivadas:</strong> se você já tem um polinômio $P(x-a) = \sum c_k (x-a)^k$ cujo erro é $o((x-a)^n)$, então $f^{(k)}(a) = k! \cdot c_k$ sem derivar nada!`
            },
            visualizer: { type: 'taylorApprox' },
            example: {
              title: 'Exemplo Guiado · Teste da 2ª Derivada via Resto de Peano',
              body: r`<p>Se $f$ é duas vezes derivável em $a$, $f(a) = f'(a) = 0$ e $f(x) \ge 0$ numa vizinhança de $a$, prove que $f''(a) \ge 0$:</p>
              <p><strong>Passo 1 (Escrever Peano de ordem 2):</strong> $f(a+h) = f(a) + f'(a)h + \frac{f''(a)}{2!}h^2 + r_2(h) = \frac{f''(a)}{2}h^2 + r_2(h)$.</p>
              <p><strong>Passo 2 (Dividir por $h^2 > 0$):</strong> Como $f(a+h) \ge 0$ perto de $h=0$, temos $\frac{f(a+h)}{h^2} = \frac{f''(a)}{2} + \frac{r_2(h)}{h^2} \ge 0$.</p>
              <p><strong>Passo 3 (Passar ao limite $h \to 0$):</strong> Como $\lim_{h\to 0}\frac{r_2(h)}{h^2} = 0$, obtemos $\frac{f''(a)}{2} \ge 0 \implies f''(a) \ge 0$.</p>`
            },
            fixations: [
              {
                id: 'a4_d1_f1',
                level: 1,
                source: 'Aquecimento · Unicidade e Coeficientes de Taylor',
                prompt: r`Sabendo que $f(x) = 3 - 5(x-1) + 4(x-1)^2 + r(x-1)$ com $\lim_{x\to 1}\frac{r(x-1)}{(x-1)^2} = 0$, quanto vale $f''(1)$?`,
                hints: [
                  r`Pela unicidade do polinômio de Taylor, o coeficiente de $(x-1)^2$ é $\frac{f''(1)}{2!}$.`,
                  r`Iguale $\frac{f''(1)}{2!} = 4$ e multiplique por $2! = 2$.`
                ],
                options: [
                  r`$f''(1) = 8$`,
                  r`$f''(1) = 4$`,
                  r`$f''(1) = 2$`,
                  r`$f''(1) = -5$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Pelo Teorema da Unicidade do Polinômio de Taylor, o polinômio de grau $2$ que deixa resto $o((x-1)^2)$ é o próprio polinômio de Taylor de $f$ em $a=1$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Comparando com $P_2(x) = f(1) + f'(1)(x-1) + \frac{f''(1)}{2!}(x-1)^2$, lemos $\frac{f''(1)}{2!} = 4$.`,
                    r`<strong>Passo 2:</strong> Como $2! = 2$, obtemos $f''(1) = 4 \times 2 = 8$.`
                  ],
                  pitfalls: r`Esquecer de multiplicar por $2! = 2$ e responder $4$.`,
                  shortcut: r`Coeficiente de $(x-a)^k$ vezes $k!$ = derivada $f^{(k)}(a)$: $4 \times 2! = 8$!`
                }
              },
              {
                id: 'a4_d1_f2',
                level: 2,
                source: 'Aplicação · Polinômio de Taylor e Binômio de Newton',
                prompt: r`Aplicando a fórmula de Taylor de ordem $n$ em torno de $x=0$ à função polinomial $f(x) = (x + a)^n$, por que o resto $r_n(x)$ é identicamente zero, recuperando o Teorema Binomial?`,
                hints: [
                  r`Calcule $f^{(k)}(0)$ para $k = 0, 1, \dots, n$ e depois veja o que acontece na derivada de ordem $n+1$.`,
                  r`A $(n+1)$-ésima derivada de qualquer polinômio de grau $n$ vale zero identicamente!`
                ],
                options: [
                  r`Porque $f^{(n)}(0) = 0$.`,
                  r`Porque $f^{(n+1)}(t) \equiv 0$, logo o Resto de Lagrange se anula identicamente e $f^{(k)}(0) = \frac{n!}{(n-k)!}a^{n-k}$ gera $\sum_{k=0}^n \binom{n}{k} a^{n-k} x^k$.`,
                  r`Porque o resto de Peano só existe para funções trigonométricas.`,
                  r`Porque $(x+a)^n$ não é derivável em $0$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Um polinômio de grau $n$ tem $(n+1)$-ésima derivada nula, logo o Resto de Lagrange $R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}x^{n+1}$ é zero!`,
                  steps: [
                    r`<strong>Passo 1 (Derivadas em $0$):</strong> $f^{(k)}(x) = n(n-1)\cdots(n-k+1)(x+a)^{n-k} = \frac{n!}{(n-k)!}(x+a)^{n-k}$.`,
                    r`<strong>Passo 2 (Coeficientes):</strong> Em $x=0$, $\frac{f^{(k)}(0)}{k!} = \frac{n!}{k!(n-k)!}a^{n-k} = \binom{n}{k}a^{n-k}$.`,
                    r`<strong>Passo 3 (Resto nulo):</strong> $f^{(n+1)}(t) \equiv 0 \implies R_n(x) \equiv 0$, provando $(x+a)^n = \sum_{k=0}^n \binom{n}{k}a^{n-k}x^k$.`
                  ],
                  pitfalls: r`Achar que a série de Taylor de um polinômio tem infinitos termos (ela termina exatamente no grau $n$).`,
                  shortcut: r`Polinômio de grau $n$ $\implies f^{(n+1)} \equiv 0 \implies R_n(x) \equiv 0$!`
                }
              }
            ]
          },
          {
            id: 'a4_d2',
            shortTitle: 'Resto de Lagrange & Erros',
            title: 'Degrau 2 · Resto de Lagrange e Cotas Numéricas de Erro',
            concept: {
              body: r`<p>Se $f$ é $n+1$ vezes derivável entre $a$ e $x$, existe $c$ estritamente entre $a$ e $x$ tal que o erro exato $R_n(x) = f(x) - P_n(x)$ é:</p>
              $$R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}.$$
              <p>Para obter uma <strong>cota garantida</strong> $|R_n(x)| \le \frac{M}{(n+1)!}|x-a|^{n+1}$, basta achar um teto $M \ge |f^{(n+1)}(c)|$ no intervalo!</p>`,
              intuition: r`Em $\sin x$ e $\cos x$, toda derivada tem módulo $\le 1$, e como metade dos termos de Maclaurin são zeros, $P_{2m} = P_{2m+1}$ — você ganha um grau grátis na cota do erro!`,
              shortcut: r`<strong>Truque da paridade em Lagrange:</strong> para $\sin x$, $P_1(x) = P_2(x) = x$, logo você pode pular direto para o resto $R_2(x)$ (ordem 3: $|x|^3/6$); para $\cos x$, $P_4(x) = P_5(x)$, logo o erro cai para $R_5(x)$ ($|x|^6/720$)!`
            },
            example: {
              title: 'Exemplo Guiado · Cota de erro para cos(x) com P₄(x)',
              body: r`<p><strong>Passo 1 (Polinômio):</strong> Para $\cos x$ em torno de $0$, $P_4(x) = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} = 1 - \frac{x^2}{2} + \frac{x^4}{24}$.</p>
              <p><strong>Passo 2 (Cota padrão de ordem 4):</strong> $f^{(5)}(c) = -\sin c \implies |R_4(x)| = \frac{|\sin c|}{5!}|x|^5 \le \frac{|x|^5}{120}$.</p>
              <p><strong>Passo 3 (Bônus da paridade):</strong> Como $\cos^{(5)}(0) = 0$, na verdade $P_4(x) = P_5(x)$, logo $|R_4(x)| = |R_5(x)| = \frac{|\cos c|}{6!}|x|^6 \le \frac{|x|^6}{720}$!</p>`
            },
            fixations: [
              {
                id: 'a4_d2_f1',
                level: 1,
                source: 'Aquecimento · Cota para |sen(x) - x|',
                prompt: r`Usando o Resto de Lagrange de $f(x) = \sin x$ em torno de $a = 0$, qual é a melhor cota clássica imediata para $|\sin x - x|$?`,
                hints: [
                  r`Calcule $P_1(x)$ e $P_2(x)$ de $\sin x$ em $a = 0$: note que $\sin''(0) = -\sin 0 = 0$, logo $P_2(x) = x$ também!`,
                  r`Aplique o Resto de Lagrange na ordem $n = 2$ (que usa a 3ª derivada $\sin'''(c) = -\cos c$).`
                ],
                options: [
                  r`$|\sin x - x| \le |x|$`,
                  r`$|\sin x - x| \le \frac{|x|^2}{2}$ apenas`,
                  r`$|\sin x - x| \le \frac{|x|^3}{6}$ (pois $P_2(x) = x$ e $|\sin'''(c)| = |\cos c| \le 1$)`,
                  r`$|\sin x - x| \le \frac{|x|^4}{24}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como o termo de grau $2$ de $\sin x$ é nulo, $x$ é simultaneamente $P_1(x)$ e $P_2(x)$, permitindo usar a cota de ordem $3$!`,
                  steps: [
                    r`<strong>Passo 1:</strong> $\sin(0)=0$, $\sin'(0)=1$, $\sin''(0)=0 \implies P_2(x) = x$.`,
                    r`<strong>Passo 2 (Resto $R_2(x)$):</strong> Existe $c$ entre $0$ e $x$ tal que $\sin x - x = \frac{\sin'''(c)}{3!}x^3 = \frac{-\cos c}{6}x^3$.`,
                    r`<strong>Passo 3 (Módulo):</strong> Como $|\cos c| \le 1$, temos $|\sin x - x| \le \frac{|x|^3}{6}$.`
                  ],
                  pitfalls: r`Parar em $n=1$ dá $|x|^2/2$, que é verdadeira, mas mais frouxa que $|x|^3/6$ perto de $0$.`,
                  shortcut: r`O próximo termo não-nulo de $\sin x$ é $-x^3/6$, então a cota do erro é exatamente $|x|^3/6$!`
                }
              },
              {
                id: 'a4_d2_f2',
                level: 2,
                source: 'Aplicação · Condição de Analiticidade |f⁽ⁿ⁾(x)| ≤ K',
                prompt: r`Se $f \in C^\infty(\mathbb{R})$ satisfaz $|f^{(n)}(x)| \le K$ para TODO $n \ge 1$ e todo $x \in \mathbb{R}$ (mesma constante $K$), o que ocorre com a série de Taylor de $f$ em torno de $a$?`,
                hints: [
                  r`Substitua $|f^{(n+1)}(c)| \le K$ no Resto de Lagrange: $|R_n(x)| \le K\frac{|x-a|^{n+1}}{(n+1)!}$.`,
                  r`O que acontece com $\frac{r^m}{m!}$ quando $m \to \infty$, para qualquer $r \in \mathbb{R}$ fixo?`
                ],
                options: [
                  r`A série só converge para $|x - a| < 1$.`,
                  r`O resto tende a $K$, não a $0$.`,
                  r`Não se pode afirmar se converge para $f(x)$.`,
                  r`Como $\lim_{n\to\infty} \frac{|x-a|^{n+1}}{(n+1)!} = 0$ para todo $x \in \mathbb{R}$, o resto vai a $0$ e a série de Taylor converge para $f(x)$ em todo $\mathbb{R}$!`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Quando todas as derivadas compartilham um teto uniforme $K$, o fatorial $(n+1)!$ no denominador vence qualquer potência $|x-a|^{n+1}$ e força $R_n(x) \to 0$.`,
                  steps: [
                    r`<strong>Passo 1 (Limitar $R_n(x)$):</strong> $|f(x) - P_n(x)| = |R_n(x)| = \frac{|f^{(n+1)}(c)|}{(n+1)!}|x-a|^{n+1} \le K\frac{|x-a|^{n+1}}{(n+1)!}$.`,
                    r`<strong>Passo 2 (Passar ao limite $n\to\infty$):</strong> Como a série $\sum_{m=0}^\infty \frac{|x-a|^m}{m!} = e^{|x-a|}$ converge para todo $x$, seu termo geral $\frac{|x-a|^{n+1}}{(n+1)!} \to 0$.`,
                    r`<strong>Passo 3:</strong> Logo $R_n(x) \to 0 \implies f(x) = \sum_{k=0}^\infty \frac{f^{(k)}(a)}{k!}(x-a)^k$ em todo $\mathbb{R}$.`
                  ],
                  pitfalls: r`Confundir com $\sum x^n$ (que não tem fatorial no denominador e só converge em $|x| < 1$).`,
                  shortcut: r`Fatorial no denominador ganha de exponencial no numerador para QUALQUER $x \in \mathbb{R}$!`
                }
              }
            ]
          },
          {
            id: 'a4_d3',
            shortTitle: 'Derivadas Altas via Taylor',
            title: 'Degrau 3 · Derivadas de Ordem Alta via Expansão Geométrica',
            concept: {
              body: r`<p>Para achar $f^{(k)}(0)$ quando $k$ é enorme (ex: $k = 2003$), <strong>NÃO derive $k$ vezes</strong>! Expanda $f(x)$ em série de potências usando $\frac{1}{1 - u} = \sum_{m=0}^\infty u^m$ ($|u| < 1$) e leia o coeficiente $a_k$ de $x^k$:</p>
              $$f^{(k)}(0) = k! \cdot a_k.$$`,
              intuition: r`Se a expansão só tiver potências $x^{5 + 6m}$, qualquer derivada de ordem que NÃO deixe resto $5$ na divisão por $6$ vale automaticamente ZERO em $x = 0$!`,
              shortcut: r`<strong>Receita em 3 passos para $f^{(k)}(0)$ gigante:</strong> (1) Escreva $f(x) = x^r \sum (-1)^m c^m x^{dm} = \sum (-1)^m c^m x^{r + dm}$; (2) Resolva $r + dm = k$: se $m$ não for inteiro, a derivada é $0$; (3) Se $m$ for inteiro, $f^{(k)}(0) = k! (-1)^m c^m$!`
            },
            example: {
              title: 'Exemplo Guiado · f⁽⁸⁾(0) e f⁽⁹⁾(0) de f(x) = x² / (1 - x³)',
              body: r`<p><strong>Passo 1 (Expandir em série geométrica):</strong> Para $|x| < 1$, $\frac{1}{1-x^3} = \sum_{m=0}^\infty (x^3)^m = \sum_{m=0}^\infty x^{3m}$.</p>
              <p><strong>Passo 2 (Multiplicar por $x^2$):</strong> $f(x) = \sum_{m=0}^\infty x^{3m + 2} = x^2 + x^5 + x^8 + x^{11} + \dots$</p>
              <p><strong>Passo 3 (Ler as derivadas):</strong> $8 = 3(2) + 2 \implies a_8 = 1 \implies f^{(8)}(0) = 8!\cdot 1 = 8!$. Já $9 = 3(3) + 0$ não aparece na série $\implies a_9 = 0 \implies f^{(9)}(0) = 0$.</p>`
            },
            fixations: [
              {
                id: 'a4_d3_f1',
                level: 1,
                source: 'Aquecimento · Lendo f⁽¹⁰⁾(0) na Expansão',
                prompt: r`Para $f(x) = \frac{1}{1 + 2x^2}$ ($|x| < 1/\sqrt{2}$), quanto vale $f^{(10)}(0)$?`,
                hints: [
                  r`Reescreva $\frac{1}{1 + 2x^2} = \frac{1}{1 - (-2x^2)} = \sum_{m=0}^\infty (-2x^2)^m = \sum_{m=0}^\infty (-2)^m x^{2m}$.`,
                  r`Iguale $2m = 10 \implies m = 5$, ache o coeficiente $a_{10} = (-2)^5$ e multiplique por $10!$.`
                ],
                options: [
                  r`$-2^5 \cdot 10! = -32 \cdot 10!$`,
                  r`$+2^5 \cdot 10!$`,
                  r`$-2^5$`,
                  r`$0$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Expandimos pela série geométrica com $u = -2x^2$ e lemos o coeficiente de $x^{10}$ para multiplicar por $10!$.`,
                  steps: [
                    r`<strong>Passo 1 (Série):</strong> $f(x) = \sum_{m=0}^\infty (-2x^2)^m = \sum_{m=0}^\infty (-2)^m x^{2m}$ para $|2x^2| < 1$.`,
                    r`<strong>Passo 2 (Achar $m$ para $x^{10}$):</strong> $2m = 10 \implies m = 5 \implies a_{10} = (-2)^5 = -32$.`,
                    r`<strong>Passo 3 (Derivada):</strong> $f^{(10)}(0) = 10! \cdot a_{10} = -32 \cdot 10!$.`
                  ],
                  pitfalls: r`Esquecer de multiplicar por $10!$ ou errar o sinal de $(-2)^5 = -32$.`,
                  shortcut: r`Substituição mental: $x^{10} = (x^2)^5$, logo o termo é $(-2x^2)^5 = -32x^{10} \implies -32\cdot 10!$!`
                }
              },
              {
                id: 'a4_d3_f2',
                level: 2,
                source: 'Aplicação · f⁽²⁰⁰¹⁾(0) e f⁽²⁰⁰³⁾(0) de x⁵/(1+x⁶)',
                prompt: r`Seja $f(x) = \frac{x^5}{1 + x^6}$ ($|x| < 1$). Quanto valem $f^{(2001)}(0)$ e $f^{(2003)}(0)$?`,
                hints: [
                  r`Expanda $f(x) = x^5 \sum_{k=0}^\infty (-x^6)^k = \sum_{k=0}^\infty (-1)^k x^{5 + 6k}$.`,
                  r`Subtraia $5$ de $2001$ e de $2003$ e veja qual deles é divisível por $6$!`
                ],
                options: [
                  r`$f^{(2001)}(0) = 2001!$ e $f^{(2003)}(0) = 0$`,
                  r`$f^{(2001)}(0) = 0$ e $f^{(2003)}(0) = -2003!$ (pois $2003 = 5 + 6\cdot 333$ e $(-1)^{333} = -1$)`,
                  r`$f^{(2001)}(0) = 0$ e $f^{(2003)}(0) = +2003!$`,
                  r`Ambas valem $0$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A série só possui potências de expoente $5 + 6k$, então basta testar $2001 - 5$ e $2003 - 5$ na divisão por $6$.`,
                  steps: [
                    r`<strong>Passo 1 (Expansão):</strong> $f(x) = x^5 \frac{1}{1 - (-x^6)} = \sum_{k=0}^\infty (-1)^k x^{6k + 5}$.`,
                    r`<strong>Passo 2 (Testar $2001$):</strong> $2001 - 5 = 1996$. Como $1996$ não é múltiplo de $3$ ($1+9+9+6=25$), não é divisível por $6 \implies a_{2001} = 0 \implies f^{(2001)}(0) = 0$.`,
                    r`<strong>Passo 3 (Testar $2003$):</strong> $2003 - 5 = 1998$. Dividindo por $6$: $1998 / 6 = 333$ exato! Como $k = 333$ é ímpar, $a_{2003} = (-1)^{333} = -1 \implies f^{(2003)}(0) = -2003!$.`
                  ],
                  pitfalls: r`Errar a paridade de $k = 333$ (ímpar $\implies$ sinal negativo) ou esquecer de subtrair $5$ antes de dividir por $6$.`,
                  shortcut: r`Subtraia $5$ e cheque divisibilidade por $2$ e por $3$: $2003 - 5 = 1998$ (par e soma dos dígitos $27$, múltiplo de $3$!), e $1998/6 = 333$ (ímpar $\implies -$)!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'a4_cx1',
            title: 'Aproximação Numérica com Precisão < 10⁻⁴ via Lagrange',
            represents: 'Arquétipo: Controle rigoroso do grau n para e^{0,1} e ln(1,1)',
            statement: r`Queremos aproximar $e^{0{,}1}$ usando o polinômio de Maclaurin $P_n(0{,}1) = \sum_{k=0}^n \frac{(0{,}1)^k}{k!}$ com erro garantido $|R_n(0{,}1)| < 10^{-4}$.`,
            checkpoints: [
              {
                id: 'a4_cx1_s1',
                title: 'Etapa 1: Majorar a derivada de eᶜ em [0, 0,1]',
                prompt: r`No Resto de Lagrange $R_n(0{,}1) = \frac{e^c}{(n+1)!}(0{,}1)^{n+1}$ ($0 < c < 0{,}1$), qual cota superior simples e rigorosa usamos para $e^c$ sem usar calculadora?`,
                hints: [
                  r`A função $e^t$ é estritamente crescente em $\mathbb{R}$.`,
                  r`Como $c < 0{,}1 < 1$, podemos majorar $e^c < e^{0{,}1} < e^1 = e < 3$.`
                ],
                options: [
                  r`$e^c \le 1$`,
                  r`$e^c < 0{,}1$`,
                  r`$e^c < e^{0{,}1} < e < 3$`,
                  r`$e^c$ não é limitado em $[0, 0{,}1]$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como não sabemos o valor exato de $e^{0{,}1}$ (é o que queremos aproximar!), majoramos $e^c$ por uma constante inteira conhecida maior que $e$, como $3$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Como $0 < c < 0{,}1 < 1$ e $e^t$ é crescente, vale $e^c < e^{0{,}1} < e^1$.`,
                    r`<strong>Passo 2:</strong> Sabendo que $e \approx 2{,}718 < 3$, obtemos a cota limpa $e^c < 3$, logo $|R_n(0{,}1)| < \frac{3\cdot (0{,}1)^{n+1}}{(n+1)!}$.`
                  ],
                  pitfalls: r`Escrever $e^c \le 1$ está errado pois para $c > 0$, $e^c > e^0 = 1$!`,
                  shortcut: r`Para $e^x$ em $x \in (0, 1)$: use sempre o teto $e^c < 3$!`
                }
              },
              {
                id: 'a4_cx1_s2',
                title: 'Etapa 2: Escolher o menor grau n',
                prompt: r`Testando $n = 2$ e $n = 3$ na cota $\frac{3 \cdot 10^{-(n+1)}}{(n+1)!}$, qual é o menor $n$ que garante erro $< 10^{-4}$?`,
                hints: [
                  r`Para $n = 2$: calcule $\frac{3\cdot 10^{-3}}{3!} = \frac{3}{6}\cdot 10^{-3}$.`,
                  r`Para $n = 3$: calcule $\frac{3\cdot 10^{-4}}{4!} = \frac{3}{24}\cdot 10^{-4}$ e compare com $10^{-4}$.`
                ],
                options: [
                  r`$n = 1$`,
                  r`$n = 2$`,
                  r`$n = 6$`,
                  r`$n = 3$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Testamos $n=1, 2, 3$ até que o coeficiente $\frac{3}{(n+1)!} \cdot 10^{-(n+1)}$ caia abaixo de $10^{-4}$.`,
                  steps: [
                    r`<strong>Passo 1 ($n=2$):</strong> $\frac{3\cdot 10^{-3}}{3!} = \frac{3}{6}\cdot 10^{-3} = 0{,}5\cdot 10^{-3} = 5\cdot 10^{-4} > 10^{-4}$ (ainda não garante!).`,
                    r`<strong>Passo 2 ($n=3$):</strong> $\frac{3\cdot 10^{-4}}{4!} = \frac{3}{24}\cdot 10^{-4} = \frac{1}{8}\cdot 10^{-4} = 1{,}25\cdot 10^{-5} < 10^{-4}$ (garantido!).`
                  ],
                  pitfalls: r`Parar em $n=2$ porque apareceu $10^{-3}$ quase perto, mas $5\cdot 10^{-4}$ é $5\times$ maior que $10^{-4}$!`,
                  shortcut: r`Precisa de erro $< 10^{-4}$ com $x = 10^{-1}$? Basta chegar na potência $(n+1) = 4$ ($n=3$), onde $(n+1)! = 24$ já derruba o $3$ para $3/24 < 1$!`
                }
              },
              {
                id: 'a4_cx1_s3',
                title: 'Etapa 3: Comparar com ln(1,1)',
                prompt: r`Para $\ln(1 + 0{,}1)$ usando Maclaurin até grau $n$, a $(n+1)$-ésima derivada de $\ln(1+x)$ em $c \in (0, 0{,}1)$ tem módulo $\frac{n!}{(1+c)^{n+1}} \le n!$. Qual é a cota de $|R_n(0{,}1)|$ e o menor $n$ para erro $< 10^{-4}$?`,
                hints: [
                  r`Substitua $|f^{(n+1)}(c)| \le n!$ no Resto de Lagrange e simplifique $\frac{n!}{(n+1)!} = \frac{1}{n+1}$.`,
                  r`Depois teste $n = 3$: $\frac{(0{,}1)^4}{4} = \frac{10^{-4}}{4} = 2{,}5\cdot 10^{-5} < 10^{-4}$!`
                ],
                options: [
                  r`$\frac{(0{,}1)^{n+1}}{n+1}$; basta $n = 3$ (dá $\frac{10^{-4}}{4} = 2{,}5\cdot 10^{-5} < 10^{-4}$).`,
                  r`$\frac{(0{,}1)^{n+1}}{(n+1)!}$; basta $n = 2$.`,
                  r`Exige $n = 10$ porque não tem fatorial.`,
                  r`A série de $\ln(1+x)$ não converge em $x = 0{,}1$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Em $\ln(1+x)$, o $n!$ do numerador da derivada cancela quase todo o $(n+1)!$ do Resto de Lagrange, sobrando apenas $n+1$ no denominador.`,
                  steps: [
                    r`<strong>Passo 1 (Simplificar o fatorial):</strong> $|R_n(0{,}1)| \le \frac{n!}{(n+1)!}(0{,}1)^{n+1} = \frac{(0{,}1)^{n+1}}{n+1}$.`,
                    r`<strong>Passo 2 (Testar $n=2$):</strong> $\frac{10^{-3}}{3} \approx 3{,}3\cdot 10^{-4} > 10^{-4}$.`,
                    r`<strong>Passo 3 (Testar $n=3$):</strong> $\frac{10^{-4}}{4} = 2{,}5\cdot 10^{-5} < 10^{-4}$ (garantido com $n=3$!).`
                  ],
                  pitfalls: r`Manter $(n+1)!$ no denominador de $\ln(1+x)$ sem perceber que a derivada tem $n!$ em cima.`,
                  shortcut: r`Para séries alternadas decrescentes como $\ln(1+x)$ ($x > 0$), o erro é sempre menor que o 1º termo desprezado: $\frac{x^{n+1}}{n+1}$!`
                }
              }
            ]
          },
          {
            id: 'a4_cx2',
            title: 'Resto de Peano e Comportamento Local em Derivadas Superiores',
            represents: 'Arquétipo: Demonstração com Resto de Peano e limites de alta ordem',
            statement: r`Seja $f: \mathbb{R} \to \mathbb{R}$ derivável $n$ vezes em $a$, com $f(a) = f'(a) = \dots = f^{(n-1)}(a) = 0$.`,
            checkpoints: [
              {
                id: 'a4_cx2_s1',
                title: 'Etapa 1: Simplificar a Fórmula de Peano',
                prompt: r`Substituindo as $n-1$ primeiras derivadas nulas em $f(a+h) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}h^k + r_n(h)$, o que resta?`,
                hints: [
                  r`Na soma de $k = 0$ até $n$, todos os termos com $k \le n - 1$ têm $f^{(k)}(a) = 0$.`,
                  r`Sobra apenas o termo $k = n$ somado ao resto $r_n(h)$.`
                ],
                options: [
                  r`$f(a+h) = r_n(h)$`,
                  r`$f(a+h) = \frac{f^{(n)}(a)}{n!} h^n + r_n(h)$`,
                  r`$f(a+h) = f^{(n)}(a)h^n + r_n(h)$`,
                  r`$f(a+h) = \frac{f^{(n)}(a)}{n!}h^{n-1} + r_n(h)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Quando todas as derivadas até ordem $n-1$ se anulam, o comportamento local da função é governado pelo primeiro termo não-nulo de grau $n$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $f(a+h) = 0 + 0\cdot h + \dots + 0\cdot h^{n-1} + \frac{f^{(n)}(a)}{n!}h^n + r_n(h)$.`,
                    r`<strong>Passo 2:</strong> Logo $f(a+h) = \frac{f^{(n)}(a)}{n!}h^n + r_n(h)$, onde $\lim_{h\to 0}\frac{r_n(h)}{h^n} = 0$.`
                  ],
                  pitfalls: r`Esquecer o $n!$ no denominador do termo $\frac{f^{(n)}(a)}{n!}h^n$.`,
                  shortcut: r`Tudo antes de $k=n$ zera; sobra só o termo de grau $n$ + resto $o(h^n)$!`
                }
              },
              {
                id: 'a4_cx2_s2',
                title: 'Etapa 2: Classificação de ponto crítico de ordem par vs. ímpar',
                prompt: r`Se $f^{(n)}(a) > 0$, para que valores de $n$ podemos garantir que $a$ é um <strong>ponto de mínimo local</strong> de $f$?`,
                hints: [
                  r`Divida por $h^n$: para $h$ pequeno, $\frac{f(a+h)}{h^n}$ tem o mesmo sinal positivo de $\frac{f^{(n)}(a)}{n!} > 0$.`,
                  r`Para concluir $f(a+h) > 0 = f(a)$ dos DOIS lados ($h > 0$ e $h < 0$), precisamos que $h^n > 0$ mesmo quando $h < 0$!`
                ],
                options: [
                  r`Para qualquer $n \ge 1$.`,
                  r`Apenas para $n$ ímpar.`,
                  r`Para $n$ PAR (pois $h^n > 0$ tanto para $h > 0$ quanto para $h < 0$, mantendo $f(a+h) > f(a)=0$).`,
                  r`Apenas para $n = 2$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Potências pares ($h^2, h^4, \dots$) mantêm sinal positivo para $h < 0$ e $h > 0$; potências ímpares ($h^3, h^5, \dots$) trocam de sinal em $0$, gerando ponto de inflexão.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Dividindo por $h^n$: $\frac{f(a+h)}{h^n} = \frac{f^{(n)}(a)}{n!} + \frac{r_n(h)}{h^n} \xrightarrow{h\to 0} \frac{f^{(n)}(a)}{n!} > 0$.`,
                    r`<strong>Passo 2 (Conservação de sinal):</strong> Existe $\delta > 0$ tal que para $0 < |h| < \delta$, $\frac{f(a+h)}{h^n} > 0$.`,
                    r`<strong>Passo 3 (Par vs Ímpar):</strong> Se $n$ é par, $h^n > 0$ para todo $h \neq 0 \implies f(a+h) > 0 = f(a)$ (mínimo local!). Se $n$ é ímpar, para $h < 0$ temos $h^n < 0 \implies f(a+h) < 0$ (não é mínimo!).`
                  ],
                  pitfalls: r`Achar que $f'''(0) = 6 > 0$ em $f(x)=x^3$ dá mínimo local (na verdade $x=0$ é inflexão!).`,
                  shortcut: r`<strong>Regra geral do ponto crítico:</strong> primeira derivada não-nula é de ordem <strong>par</strong> $\implies$ extremo ($>0$ mínimo, $<0$ máximo); ordem <strong>ímpar</strong> $\implies$ inflexão!`
                }
              },
              {
                id: 'a4_cx2_s3',
                title: 'Etapa 3: Limite de razão com Resto de Peano',
                prompt: r`Usando os dois primeiros termos não nulos de $\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + r_4(x)$, quanto vale $\lim_{x\to 0}\frac{\cos x - 1 + x^2/2}{x^4}$?`,
                hints: [
                  r`Substitua $\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + r_4(x)$ no numerador.`,
                  r`Os termos $1$ e $-x^2/2$ cancelam exatamente! Divida o que sobra por $x^4$ e use $\frac{r_4(x)}{x^4} \to 0$.`
                ],
                options: [
                  r`$0$`,
                  r`$1/2$`,
                  r`$+\infty$`,
                  r`$1/24$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`O Resto de Peano substitui várias aplicações repetidas de L'Hôpital por uma conta algébrica de 2 linhas.`,
                  steps: [
                    r`<strong>Passo 1 (Cancelar no numerador):</strong> $\cos x - 1 + \frac{x^2}{2} = \left(1 - \frac{x^2}{2} + \frac{x^4}{24} + r_4(x)\right) - 1 + \frac{x^2}{2} = \frac{x^4}{24} + r_4(x)$.`,
                    r`<strong>Passo 2 (Dividir por $x^4$):</strong> $\frac{\cos x - 1 + x^2/2}{x^4} = \frac{1}{24} + \frac{r_4(x)}{x^4}$.`,
                    r`<strong>Passo 3 (Limite):</strong> Como $\lim_{x\to 0}\frac{r_4(x)}{x^4} = 0$, o limite vale $\frac{1}{24}$.`
                  ],
                  pitfalls: r`Expandir $\cos x$ só até $x^2$ ($\cos x = 1 - x^2/2 + r_2(x)$) deixa $r_2(x)/x^4$, que é indeterminado $0/0$ — é preciso expandir até a ordem do denominador!`,
                  shortcut: r`Limites $0/0$ em $x \to 0$: expanda até o primeiro termo que NÃO cancela ($\frac{x^4}{24}$) e divida pelo denominador ($x^4$) = $\frac{1}{24}$!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // MÓDULO 5 — SÉRIES DE POTÊNCIAS E SÉRIES DE TAYLOR
      // =========================================================================
      {
        id: 'a5',
        title: 'Séries de Potências e Séries de Taylor',
        listRef: 'Séries de Potências',
        description: 'Determine raios e intervalos completos de convergência (incluindo extremos), expanda funções em x₀ ≠ 0, derive/integre termo a termo e manipule índices.',
        steps: [
          {
            id: 'a5_d1',
            shortTitle: 'Raio & Extremos',
            title: 'Degrau 1 · Raio de Convergência ($R$) e Teste dos Extremos',
            concept: {
              body: r`<p>Para $\sum_{n=0}^\infty a_n (x - x_0)^n$, achamos o <strong>raio de convergência $R$</strong> pelo Critério da Razão ($\lim |a_{n+1}/a_n| = 1/R$) ou da Raiz ($\limsup |a_n|^{1/n} = 1/R$).</p>
              <p>A série converge absolutamente em $(x_0 - R,\; x_0 + R)$ e diverge fora de $[x_0 - R,\; x_0 + R]$.</p>`,
              warning: r`Nos dois <strong>extremos</strong> $x = x_0 \pm R$, os testes da Razão e da Raiz são inconclusivos! Você DEVE substituir $x$ na série e testar manualmente (harmônica diverge, Leibniz alternada converge, série-$p$ converge se $p > 1$).`,
              shortcut: r`<strong>Raio em funções conhecidas:</strong> o raio de convergência de uma função racional/analítica em torno de $x_0$ é a distância de $x_0$ até a <strong>singularidade mais próxima</strong> (no plano complexo!). Ex: $\frac{1}{1+x^2}$ em $x_0=0$ tem polos em $\pm i \implies R = |0 - i| = 1$!`
            },
            example: {
              title: 'Exemplo Guiado · Intervalo completo de ∑ (x - x₀)ⁿ / n',
              body: r`<p><strong>Passo 1 (Achar o raio $R$):</strong> Pela Razão, $\left|\frac{a_{n+1}}{a_n}\right| = \frac{n}{n+1} \to 1 \implies R = \frac{1}{1} = 1$. Logo converge absolutamente em $(x_0 - 1,\; x_0 + 1)$.</p>
              <p><strong>Passo 2 (Extremo direito $x = x_0 + 1$):</strong> Substituindo, temos $\sum_{n=1}^\infty \frac{1^n}{n} = \sum \frac{1}{n}$ (série harmônica $\implies$ <strong>diverge</strong>).</p>
              <p><strong>Passo 3 (Extremo esquerdo $x = x_0 - 1$):</strong> Substituindo, temos $\sum_{n=1}^\infty \frac{(-1)^n}{n}$ (série alternada com $1/n \downarrow 0 \implies$ <strong>converge</strong> por Leibniz). Intervalo final: $[x_0 - 1,\; x_0 + 1)$.</p>`
            },
            fixations: [
              {
                id: 'a5_d1_f1',
                level: 1,
                source: 'Aquecimento · Raio R = ∞ vs R = 0',
                prompt: r`Qual é o raio de convergência $R$ das séries $\sum_{n=1}^\infty \frac{x^n}{n^n}$ e $\sum_{n=1}^\infty n!\, x^n$, respectivamente?`,
                hints: [
                  r`Na primeira série, aplique o Teste da Raiz em $|u_n|^{1/n} = \frac{|x|}{n} \to 0$ para TODO $x \in \mathbb{R}$.`,
                  r`Na segunda série, aplique a Razão: $\frac{(n+1)!|x|^{n+1}}{n!|x|^n} = (n+1)|x| \to \infty$ sempre que $x \neq 0$.`
                ],
                options: [
                  r`$R = \infty$ e $R = 0$`,
                  r`$R = 1$ e $R = 1$`,
                  r`$R = 0$ e $R = \infty$`,
                  r`$R = e$ e $R = 1/e$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Denominadores que crescem mais rápido que qualquer exponencial ($n^n, n!$) dão $R = \infty$; numeradores $n!$ ou $n^n$ dão $R = 0$.`,
                  steps: [
                    r`<strong>Passo 1 ($\sum x^n/n^n$):</strong> Pelo Critério da Raiz, $\lim_{n\to\infty}\left|\frac{x^n}{n^n}\right|^{1/n} = \lim_{n\to\infty}\frac{|x|}{n} = 0 < 1$ para qualquer $x \in \mathbb{R} \implies R = \infty$.`,
                    r`<strong>Passo 2 ($\sum n!x^n$):</strong> Pelo Critério da Razão, se $x \neq 0$, $\left|\frac{(n+1)!x^{n+1}}{n!x^n}\right| = (n+1)|x| \to +\infty > 1 \implies$ diverge para todo $x \neq 0 \implies R = 0$.`
                  ],
                  pitfalls: r`Inverter $R=0$ com $R=\infty$ por esquecer que $R = 1/L$ (se $L=0 \implies R=\infty$; se $L=\infty \implies R=0$).`,
                  shortcut: r`<strong>Escala de crescimento:</strong> $c^n \ll n! \ll n^n$. Fatorial ou $n^n$ no denominador $\implies R=\infty$; no numerador $\implies R=0$!`
                }
              },
              {
                id: 'a5_d1_f2',
                level: 2,
                source: 'Aplicação · Série com n!/nⁿ e Fórmula de Stirling',
                prompt: r`Para a série de potências $\sum_{n=1}^\infty \frac{n!}{n^n} x^n$, qual é o raio de convergência $R$ e o comportamento nos extremos $x = \pm R$?`,
                hints: [
                  r`Na Razão, $\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!} = \left(\frac{n}{n+1}\right)^n = \frac{1}{(1+1/n)^n} \to \frac{1}{e}$.`,
                  r`Para os extremos $x = \pm e$, use a Fórmula de Stirling $n! \sim \sqrt{2\pi n}(n/e)^n$ para ver se o termo geral vai a $0$!`
                ],
                options: [
                  r`$R = 1$, intervalo $(-1, 1)$.`,
                  r`$R = e$, intervalo aberto $(-e, e)$ (diverge em $x = \pm e$ pois o termo geral não vai a $0$!).`,
                  r`$R = e$, intervalo fechado $[-e, e]$.`,
                  r`$R = 1/e$, intervalo $[-1/e, 1/e]$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Pela Razão encontramos $R = e$; nos extremos $\pm e$, o termo geral cresce como $\sqrt{2\pi n}$, violando a condição necessária de convergência.`,
                  steps: [
                    r`<strong>Passo 1 (Raio via Razão):</strong> $\frac{a_{n+1}}{a_n} = \frac{(n+1)\cdot n!}{(n+1)(n+1)^n}\cdot\frac{n^n}{n!} = \left(\frac{n}{n+1}\right)^n = \frac{1}{(1 + 1/n)^n} \xrightarrow{n\to\infty} \frac{1}{e} \implies R = e$.`,
                    r`<strong>Passo 2 (Extremos $x = \pm e$):</strong> Pela Fórmula de Stirling, $\left|\frac{n!}{n^n}(\pm e)^n\right| = \frac{n!\,e^n}{n^n} \sim \sqrt{2\pi n} \to +\infty \neq 0$.`,
                    r`<strong>Passo 3:</strong> Como o termo geral não tende a $0$, diverge tanto em $x = +e$ quanto em $x = -e$, ficando o intervalo aberto $(-e, e)$.`
                  ],
                  pitfalls: r`Achar que o termo alternado em $x = -e$ converge (Leibniz exige $|u_n| \to 0$, e aqui $|u_n| \to \infty$!).`,
                  shortcut: r`Lembre do limite clássico: $(1 + 1/n)^n \to e$, e por Stirling $n! \approx \sqrt{2\pi n}(n/e)^n \implies \frac{n!e^n}{n^n} \to \infty$!`
                }
              }
            ]
          },
          {
            id: 'a5_d2',
            shortTitle: 'Expansões em x₀ ≠ 0',
            title: 'Degrau 2 · Expansões em $x_0 \\neq 0$ e Derivação/Integração Termo a Termo',
            concept: {
              body: r`<p>Dentro do intervalo aberto de convergência $(x_0 - R, x_0 + R)$, podemos <strong>derivar e integrar termo a termo</strong> mantendo exatamente o mesmo raio $R$:</p>
              <ul>
                <li>$\arctan x = \int_0^x \frac{dt}{1+t^2} = \sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{2n+1}$ ($|x| \le 1$).</li>
                <li>Para expandir $\frac{1}{a - bx}$ em torno de $x_0 \neq 0$: faça o <strong>truque do deslocamento</strong> escrevendo $x = x_0 + (x - x_0)$ e fatorando a constante para deixar o denominador na forma $1 - u$!</li>
              </ul>`,
              intuition: r`Nunca derive infinitas vezes para achar a série de Taylor de uma fração racional em $x_0 \neq 0$: reescreva $x$ em função de $(x-x_0)$ e use a série geométrica!`,
              shortcut: r`<strong>Truque de deslocamento em 2 linhas:</strong> em $f(x)=\frac{1}{1-x}$ centrada em $x_0$, escreva $1 - x = (1 - x_0) - (x - x_0) = (1-x_0)\left[1 - \frac{x-x_0}{1-x_0}\right]$ e aplique $\sum u^n$!`
            },
            example: {
              title: 'Exemplo Guiado · Expandindo 1/(1-x)³ via Derivação Termo a Termo',
              body: r`<p><strong>Passo 1 (Série base):</strong> $\frac{1}{1-x} = \sum_{n=0}^\infty x^n$ para $|x| < 1$.</p>
              <p><strong>Passo 2 (1ª derivada):</strong> Derivando dos dois lados em $x$: $\frac{1}{(1-x)^2} = \sum_{n=1}^\infty n x^{n-1}$.</p>
              <p><strong>Passo 3 (2ª derivada):</strong> Derivando de novo: $\frac{2}{(1-x)^3} = \sum_{n=2}^\infty n(n-1)x^{n-2}$. Dividindo por $2$: $\frac{1}{(1-x)^3} = \sum_{n=2}^\infty \frac{n(n-1)}{2}x^{n-2}$ ($|x| < 1$).</p>`
            },
            fixations: [
              {
                id: 'a5_d2_f1',
                level: 1,
                source: 'Aquecimento · Expansão Centrada em x₀ = 2',
                prompt: r`Qual é a série de Taylor de $f(x) = \frac{1}{1 - x}$ centrada em $x_0 = 2$ e seu intervalo aberto de convergência?`,
                hints: [
                  r`Escreva $1 - x = 1 - [2 + (x-2)] = -1 - (x-2) = -\big[1 + (x-2)\big]$.`,
                  r`Aplique $\frac{1}{1 + u} = \sum_{n=0}^\infty (-1)^n u^n$ com $u = x - 2$, sem esquecer o sinal de menos global!`
                ],
                options: [
                  r`$\sum_{n=0}^\infty (x-2)^n$, em $(1, 3)$`,
                  r`$\sum_{n=0}^\infty (-1)^n (x-2)^n$, em $(1, 3)$`,
                  r`$\sum_{n=0}^\infty (-1)^{n+1} (x-2)^n$, em $(1, 3)$`,
                  r`$\sum_{n=0}^\infty (-1)^{n+1} (x-2)^n$, em $(-1, 1)$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Manipulamos o denominador para aparecer $(x-2)$ e então aplicamos a série geométrica.`,
                  steps: [
                    r`<strong>Passo 1 (Deslocar para $x - 2$):</strong> $1 - x = (1 - 2) - (x - 2) = -1 - (x - 2) = -\big[1 - (-(x-2))\big]$.`,
                    r`<strong>Passo 2 (Série geométrica):</strong> $\frac{1}{1-x} = -\sum_{n=0}^\infty \big(-(x-2)\big)^n = \sum_{n=0}^\infty (-1)^{n+1}(x-2)^n$.`,
                    r`<strong>Passo 3 (Intervalo):</strong> Converge quando $|x - 2| < 1 \iff 1 < x < 3$, ou seja, $(1, 3)$.`
                  ],
                  pitfalls: r`Esquecer o sinal de menos ao fatorar $-1$, trocando $(-1)^{n+1}$ por $(-1)^n$.`,
                  shortcut: r`<strong>Teste rápido em $x = 2$:</strong> $f(2) = \frac{1}{1-2} = -1$. Na série correta, o termo $n=0$ é $(-1)^{1} = -1$ (bate!), e a singularidade $x=1$ dista $1$ de $2 \implies (1, 3)$!`
                }
              },
              {
                id: 'a5_d2_f2',
                level: 2,
                source: 'Aplicação · Expansão de ln(1 + 3x) por Integração',
                prompt: r`Integrando termo a termo $\frac{3}{1+3t} = 3\sum_{n=0}^\infty (-3t)^n$ de $0$ até $x$, qual é a série de Maclaurin de $\ln(1 + 3x)$ e seu raio de convergência $R$?`,
                hints: [
                  r`Integre $3(-3)^n t^n$ de $0$ até $x$: dá $(-1)^n \frac{3^{n+1}}{n+1} x^{n+1}$. Depois faça $k = n + 1$.`,
                  r`A série geométrica inicial exige $|3t| < 1 \iff |t| < 1/3$, logo o raio é $R = 1/3$.`
                ],
                options: [
                  r`$\sum_{n=1}^\infty \frac{(-1)^{n} 3^n}{n} x^n$, com $R = 1$`,
                  r`$\sum_{n=1}^\infty (-1)^{n-1} 3^n x^n$, com $R = 1/3$`,
                  r`$\sum_{n=1}^\infty \frac{3^n}{n} x^n$, com $R = 1/3$`,
                  r`$\sum_{n=1}^\infty \frac{(-1)^{n-1} 3^n}{n} x^n$, com $R = 1/3$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Integrar a derivada $\frac{3}{1+3t}$ de $0$ a $x$ gera $\ln(1+3x)$ diretamente sem precisar derivar sucessivamente.`,
                  steps: [
                    r`<strong>Passo 1 (Integrar termo a termo):</strong> $\ln(1+3x) = \int_0^x \sum_{n=0}^\infty (-1)^n 3^{n+1} t^n\,dt = \sum_{n=0}^\infty (-1)^n \frac{3^{n+1}}{n+1} x^{n+1}$.`,
                    r`<strong>Passo 2 (Reindexar $k = n+1$):</strong> Quando $n=0 \to k=1$, $(-1)^{k-1}\frac{3^k}{k}x^k$.`,
                    r`<strong>Passo 3 (Raio):</strong> Como $|3x| < 1 \iff |x| < 1/3$, temos $R = 1/3$.`
                  ],
                  pitfalls: r`Esquecer o denominador $n$ da integração ou deixar $R = 1$ em vez de $1/3$.`,
                  shortcut: r`Pegue $\ln(1+u) = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}u^n$ ($|u|<1$) e substitua $u = 3x$: sai $\frac{(-1)^{n-1}3^n}{n}x^n$ e $|3x|<1 \implies R=1/3$ em 3 segundos!`
                }
              }
            ]
          },
          {
            id: 'a5_d3',
            shortTitle: 'Paridade & Deslocamento',
            title: 'Degrau 3 · Paridade, Deslocamento de Índices e Derivadas de Maclaurin',
            concept: {
              body: r`<ul>
                <li><strong>Paridade</strong>: se $f$ é par ($f(-x)=f(x)$), todas as derivadas ímpares em $0$ se anulam ($f^{(2k+1)}(0)=0$); se $f$ é ímpar ($f(-x)=-f(x)$), todas as derivadas pares em $0$ se anulam!</li>
                <li><strong>Deslocamento de índices</strong>: para somar séries com potências diferentes, iguale o expoente para $x^k$: em $\sum_{n=2}^\infty n(n-1)a_n x^{n-2}$, faça $k = n - 2 \implies n = k + 2$, obtendo $\sum_{k=0}^\infty (k+2)(k+1)a_{k+2} x^k$.</li>
              </ul>`,
              intuition: r`Regra de ouro do deslocamento: se você SUBTRAIU $2$ do expoente ($n-2 \to k$), então SOME $2$ em todo lugar onde aparece $n$ ($n \to k+2$), e SUBTRAIA $2$ do índice inicial ($n=2 \to k=0$)!`,
              shortcut: r`<strong>Paridade instantânea:</strong> função par (como $\cos x$, $x^2 e^{-x^2}$) tem $f^{(\text{ímpar})}(0) = 0$; função ímpar (como $\sin x$, $\arctan x$) tem $f^{(\text{par})}(0) = 0$!`
            },
            example: {
              title: 'Exemplo Guiado · f⁽⁴⁹⁾(0) de Série Exponencial',
              body: r`<p>Se $f(x) = \sum_{n=0}^\infty \frac{(-1)^n 2^n}{n!} x^n$:</p>
              <p><strong>Passo 1 (Identificar o termo $n=49$):</strong> O coeficiente de $x^{49}$ na série é $a_{49} = \frac{(-1)^{49}2^{49}}{49!} = -\frac{2^{49}}{49!}$.</p>
              <p><strong>Passo 2 (Igualar à fórmula de Maclaurin):</strong> $\frac{f^{(49)}(0)}{49!} = -\frac{2^{49}}{49!} \implies f^{(49)}(0) = -2^{49}$.</p>`
            },
            fixations: [
              {
                id: 'a5_d3_f1',
                level: 1,
                source: 'Aquecimento · f⁽⁹⁹⁾(0) de ln(1 + x)',
                prompt: r`Sabendo que $\ln(1 + x) = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} x^n$ ($|x| < 1$), quanto vale a $99ª$ derivada $f^{(99)}(0)$?`,
                hints: [
                  r`Pegue o termo $n = 99$ da série: $a_{99} = \frac{(-1)^{99-1}}{99} = \frac{(-1)^{98}}{99}$.`,
                  r`Use $f^{(99)}(0) = 99!\cdot a_{99}$ e simplifique $\frac{99!}{99} = 98!$.`
                ],
                options: [
                  r`$98!$`,
                  r`$-98!$`,
                  r`$99!$`,
                  r`$1/99$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Lemos o coeficiente $a_{99}$ da série de Maclaurin e multiplicamos por $99!$.`,
                  steps: [
                    r`<strong>Passo 1 (Coeficiente de $x^{99}$):</strong> Para $n = 99$, $a_{99} = \frac{(-1)^{98}}{99} = +\frac{1}{99}$ (pois $98$ é par!).`,
                    r`<strong>Passo 2 (Multiplicar por $99!$):</strong> $\frac{f^{(99)}(0)}{99!} = \frac{1}{99} \implies f^{(99)}(0) = \frac{99!}{99} = \frac{99\cdot 98!}{99} = 98!$.`
                  ],
                  pitfalls: r`Errar o sinal usando $(-1)^{99}$ em vez de $(-1)^{98}$, ou esquecer de simplificar $99!/99 = 98!$.`,
                  shortcut: r`Em $\ln(1+x)$, potências ímpares são POSITIVAS ($+x - x^2/2 + x^3/3 - \dots$), logo $f^{(99)}(0)$ é positivo: $+98!$!`
                }
              },
              {
                id: 'a5_d3_f2',
                level: 2,
                source: 'Aplicação · Combinando Séries via Deslocamento de Índices',
                prompt: r`Reescrevendo $\sum_{n=2}^\infty n(n-1)a_n x^{n-2} + \sum_{n=0}^\infty a_n x^n$ como uma única série $\sum_{k=0}^\infty c_k x^k$, quanto vale o coeficiente $c_k$?`,
                hints: [
                  r`Na primeira série, faça a troca $k = n - 2 \implies n = k + 2$; quando $n=2$, $k=0$.`,
                  r`Na segunda série, apenas renomeie $n$ por $k$ e junte os dois termos multiplicando $x^k$.`
                ],
                options: [
                  r`$c_k = k(k-1)a_k + a_k$`,
                  r`$c_k = (k+2)(k+1)a_{k+2} + a_k$`,
                  r`$c_k = (k+2)a_{k+2} + a_k$`,
                  r`$c_k = a_{k+2} + a_k$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Alinhamos ambas as somas para começarem em $k = 0$ com potência $x^k$ antes de somar os coeficientes.`,
                  steps: [
                    r`<strong>Passo 1 (Deslocar a 1ª série):</strong> Chamando $k = n - 2$, temos $n = k + 2$ e $n - 1 = k + 1$. Quando $n=2$, $k=0$. Assim, $\sum_{n=2}^\infty n(n-1)a_n x^{n-2} = \sum_{k=0}^\infty (k+2)(k+1)a_{k+2} x^k$.`,
                    r`<strong>Passo 2 (Somar com a 2ª série):</strong> $\sum_{k=0}^\infty (k+2)(k+1)a_{k+2} x^k + \sum_{k=0}^\infty a_k x^k = \sum_{k=0}^\infty \big[(k+2)(k+1)a_{k+2} + a_k\big]x^k$.`
                  ],
                  pitfalls: r`Trocar apenas $x^{n-2}$ por $x^k$ sem atualizar $n(n-1)a_n$ para $(k+2)(k+1)a_{k+2}$.`,
                  shortcut: r`Teste $k = 0$: o termo constante da soma original vem de $n=2$ na 1ª ($2\cdot 1\cdot a_2$) + $n=0$ na 2ª ($a_0$) = $2a_2 + a_0$. Só $(k+2)(k+1)a_{k+2}+a_k$ dá $2a_2 + a_0$ em $k=0$!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'a5_cx1',
            title: 'Intervalo Completo de Convergência: ∑ (2x + 1)ⁿ / n²',
            represents: 'Arquétipo: Raio com centro deslocado e análise dos 2 extremos',
            statement: r`Considere a série de potências $\sum_{n=1}^\infty \frac{(2x + 1)^n}{n^2}$. Vamos determinar seu intervalo completo de convergência.`,
            checkpoints: [
              {
                id: 'a5_cx1_s1',
                title: 'Etapa 1: Identificar o centro e o intervalo aberto',
                prompt: r`Aplicando o Critério da Raiz (ou da Razão) ao termo geral, para quais $x$ a série converge <strong>absolutamente</strong> com certeza?`,
                hints: [
                  r`Calcule $\lim_{n\to\infty}\left|\frac{(2x+1)^n}{n^2}\right|^{1/n} = \lim_{n\to\infty}\frac{|2x+1|}{n^{2/n}} = |2x+1|$ (pois $n^{1/n} \to 1$).`,
                  r`Resolva $|2x + 1| < 1 \iff -1 < 2x + 1 < 1$, subtraia $1$ e divida por $2$.`
                ],
                options: [
                  r`$|x| < 1 \iff (-1, 1)$`,
                  r`$|2x + 1| < 1 \iff -1 < 2x+1 < 1 \iff -2 < 2x < 0 \iff x \in (-1, 0)$`,
                  r`$(0, 1)$`,
                  r`$(-1/2, 1/2)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`O Critério da Raiz reduz o termo geral a $|2x + 1| < 1$, centrando o intervalo em $x_0 = -1/2$ com raio $R = 1/2$.`,
                  steps: [
                    r`<strong>Passo 1 (Raiz $n$-ésima):</strong> $\left|\frac{(2x+1)^n}{n^2}\right|^{1/n} = \frac{|2x+1|}{(n^{1/n})^2} \xrightarrow{n\to\infty} \frac{|2x+1|}{1^2} = |2x+1|$.`,
                    r`<strong>Passo 2 (Resolver $|2x+1| < 1$):</strong> $-1 < 2x + 1 < 1$. Subtraindo $1$: $-2 < 2x < 0$.`,
                    r`<strong>Passo 3 (Dividir por $2$):</strong> $-1 < x < 0$, logo converge absolutamente em $(-1, 0)$.`
                  ],
                  pitfalls: r`Esquecer de dividir por $2$ e achar que o raio é $1$ em torno de $-1/2$.`,
                  shortcut: r`Fatore $2$: $(2x+1) = 2(x + 1/2)$, logo centro $x_0 = -1/2$ e raio $R = 1/2 \implies (-1/2 - 1/2,\; -1/2 + 1/2) = (-1, 0)$!`
                }
              },
              {
                id: 'a5_cx1_s2',
                title: 'Etapa 2: Testar os extremos x = -1 e x = 0',
                prompt: r`Substituindo $x = -1$ e $x = 0$ na série $\sum_{n=1}^\infty \frac{(2x+1)^n}{n^2}$, o que obtemos em cada extremo?`,
                hints: [
                  r`Em $x = 0$, $2x + 1 = +1$, gerando $\sum_{n=1}^\infty \frac{1}{n^2}$.`,
                  r`Em $x = -1$, $2x + 1 = -1$, gerando $\sum_{n=1}^\infty \frac{(-1)^n}{n^2}$.`
                ],
                options: [
                  r`Ambos divergem.`,
                  r`Converge em $x = -1$ (Leibniz), mas diverge em $x = 0$.`,
                  r`Converge em AMBOS (série-$p$ com $p = 2 > 1$ em $x=0$, e absolutamente convergente em $x=-1$)!`,
                  r`Diverge em $x = -1$ e converge em $x = 0$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como o denominador tem $n^2$ ($p = 2 > 1$), a série converge absolutamente nas duas pontas.`,
                  steps: [
                    r`<strong>Passo 1 (Em $x = 0$):</strong> $2(0)+1 = 1 \implies \sum_{n=1}^\infty \frac{1}{n^2}$, que é uma série-$p$ com $p = 2 > 1 \implies$ <strong>converge</strong>.`,
                    r`<strong>Passo 2 (Em $x = -1$):</strong> $2(-1)+1 = -1 \implies \sum_{n=1}^\infty \frac{(-1)^n}{n^2}$. Como $\sum \left|\frac{(-1)^n}{n^2}\right| = \sum \frac{1}{n^2} < \infty$, <strong>converge absolutamente</strong>.`
                  ],
                  pitfalls: r`Confundir $\sum 1/n^2$ (converge!) com a harmônica $\sum 1/n$ (diverge!).`,
                  shortcut: r`Potência $n^p$ no denominador com $p > 1$ ($n^2, n^{3/2}$) SEMPRE fecha os dois extremos $[x_0-R,\; x_0+R]$!`
                }
              },
              {
                id: 'a5_cx1_s3',
                title: 'Etapa 3: Intervalo final e variação se fosse / n',
                prompt: r`Logo o intervalo completo de convergência é $[-1, 0]$. Qual é o centro $x_0$, o raio $R$ e o comportamento caso trocássemos $n^2$ por $n$ no denominador?`,
                hints: [
                  r`O centro é o ponto médio de $[-1, 0]$ e o raio é metade do comprimento.`,
                  r`Se trocássemos $n^2$ por $n$, em $x=0$ daria $\sum 1/n$ (diverge) e em $x=-1$ daria $\sum (-1)^n/n$ (converge por Leibniz).`
                ],
                options: [
                  r`Centro $-1/2$, raio $1$; se fosse $/n$, seria $[-1, 0]$.`,
                  r`Centro $0$, raio $1/2$; se fosse $/n$, seria $(-1, 0)$.`,
                  r`Centro $-1/2$, raio $1/2$; se fosse $/n$, seria $(-1, 0]$.`,
                  r`Centro $-1/2$, raio $1/2$; se fosse $/n$, o intervalo seria $[-1, 0)$ (fecha só em $-1$ por Leibniz).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Com $n^1$ no denominador, o extremo positivo ($2x+1=+1$, em $x=0$) vira harmônica divergente, enquanto o negativo ($2x+1=-1$, em $x=-1$) vira harmônica alternada convergente.`,
                  steps: [
                    r`<strong>Passo 1 (Centro e Raio):</strong> $x_0 = \frac{-1 + 0}{2} = -\frac{1}{2}$, $R = \frac{0 - (-1)}{2} = \frac{1}{2}$.`,
                    r`<strong>Passo 2 (Com $n$ no denominador):</strong> Em $x=0$: $\sum \frac{1}{n}$ diverge; em $x=-1$: $\sum \frac{(-1)^n}{n}$ converge $\implies [-1, 0)$.`
                  ],
                  pitfalls: r`Inverter qual extremidade fecha no caso $/n$.`,
                  shortcut: r`Veja onde $2x + 1 = +1$ ($x=0$): lá todos os termos têm sinal positivo (harmônica $\to$ abre!). Onde $2x+1 = -1$ ($x=-1$): alterna sinais (Leibniz $\to$ fecha!).`
                }
              }
            ]
          },
          {
            id: 'a5_cx2',
            title: 'Série de arctan(x) e Soma Alternada Clássica',
            represents: 'Arquétipo: Integração termo a termo e cálculo de π/4',
            statement: r`Sabemos que $\frac{1}{1 + t^2} = \sum_{n=0}^\infty (-1)^n t^{2n}$ para $|t| < 1$. Vamos deduzir a série de $\arctan x$ e usá-la.`,
            checkpoints: [
              {
                id: 'a5_cx2_s1',
                title: 'Etapa 1: Integrar termo a termo',
                prompt: r`Integrando $\frac{1}{1+t^2}$ de $0$ até $x$ ($|x| < 1$), qual série obtemos para $\arctan x$?`,
                hints: [
                  r`Integre $t^{2n}$ de $0$ até $x$: $\int_0^x t^{2n}\,dt = \frac{x^{2n+1}}{2n+1}$.`,
                  r`Note que $\int_0^x \frac{1}{1+t^2}\,dt = \arctan x - \arctan 0 = \arctan x$.`
                ],
                options: [
                  r`$\arctan x = \sum_{n=0}^\infty \frac{(-1)^n}{2n+1} x^{2n+1} = x - \frac{x^3}{3} + \frac{x^5}{5} - \dots$`,
                  r`$\arctan x = \sum_{n=0}^\infty (-1)^n x^{2n+1}$`,
                  r`$\arctan x = \sum_{n=0}^\infty \frac{x^{2n+1}}{2n+1}$`,
                  r`$\arctan x = \sum_{n=1}^\infty \frac{(-1)^n}{2n} x^{2n}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como $\frac{d}{dt}(\arctan t) = \frac{1}{1+t^2}$, integramos a série geométrica de $0$ a $x$ dentro de $(-1, 1)$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $\arctan x = \int_0^x \frac{1}{1+t^2}\,dt = \int_0^x \left(\sum_{n=0}^\infty (-1)^n t^{2n}\right)dt$.`,
                    r`<strong>Passo 2 (Integrar termo a termo):</strong> $= \sum_{n=0}^\infty (-1)^n \left[\frac{t^{2n+1}}{2n+1}\right]_0^x = \sum_{n=0}^\infty \frac{(-1)^n}{2n+1}x^{2n+1}$.`
                  ],
                  pitfalls: r`Confundir com $\ln(1+x)$ (que tem todas as potências e denominador $n$) ou $\sin x$ (que tem $(2n+1)!$ fatorial!).`,
                  shortcut: r`$\arctan x$ é ímpar (só potências $2n+1$) e vem de integral de potência (denominador $2n+1$ SEM fatorial)!`
                }
              },
              {
                id: 'a5_cx2_s2',
                title: 'Etapa 2: Comportamento nos extremos x = ±1',
                prompt: r`O que acontece com a série de $\arctan x$ quando $x = 1$ e $x = -1$?`,
                hints: [
                  r`Substitua $x = 1$: $1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots$ (e em $x=-1$ fica o negativo disso).`,
                  r`Teste convergência absoluta ($\sum \frac{1}{2n+1}$) vs condicional (Leibniz).`
                ],
                options: [
                  r`Diverge em ambos os extremos.`,
                  r`Converge condicionalmente em ambos os extremos (pelo Critério de Leibniz), dando $\frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots$ em $x = 1$.`,
                  r`Converge absolutamente em $[-1, 1]$.`,
                  r`Converge só em $x = 1$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Em $x = \pm 1$, a série vira uma série alternada cujo termo geral $\frac{1}{2n+1}$ decresce a zero.`,
                  steps: [
                    r`<strong>Passo 1 (Em $x = \pm 1$):</strong> $\frac{1}{2n+1}$ é positiva, decrescente e tende a $0$, logo converge pelo Critério de Leibniz.`,
                    r`<strong>Passo 2 (Não é absoluta):</strong> $\sum \frac{1}{2n+1}$ diverge por comparação no limite com $\sum \frac{1}{n}$, logo a convergência é <em>condicional</em>.`,
                    r`<strong>Passo 3 (Valor da soma):</strong> Pelo Teorema de Abel, a soma em $x=1$ iguala $\arctan(1) = \pi/4$ (Série de Leibniz).`
                  ],
                  pitfalls: r`Afirmar que converge absolutamente em $[-1, 1]$ (só converge absolutamente no aberto $(-1, 1)$).`,
                  shortcut: r`$\arctan(1) = \pi/4 \implies 1 - 1/3 + 1/5 - 1/7 + \dots = \pi/4$!`
                }
              },
              {
                id: 'a5_cx2_s3',
                title: 'Etapa 3: Extrair derivada alta de arctan(x)',
                prompt: r`Usando a série de $\arctan x$, quanto vale a $7ª$ derivada de $\arctan x$ em $x = 0$?`,
                hints: [
                  r`Ache o termo de $x^7$ em $\sum \frac{(-1)^n}{2n+1}x^{2n+1}$ resolvendo $2n+1 = 7 \implies n = 3$.`,
                  r`Multiplique o coeficiente $a_7 = \frac{(-1)^3}{7} = -\frac{1}{7}$ por $7!$.`
                ],
                options: [
                  r`$-1/7$`,
                  r`$+6!$`,
                  r`$-6!$ (pois $\frac{f^{(7)}(0)}{7!} = \frac{(-1)^3}{7} = -\frac{1}{7} \implies f^{(7)}(0) = -\frac{7!}{7} = -6!$)`,
                  r`$0$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Igualamos o coeficiente de $x^7$ na série de $\arctan x$ a $\frac{f^{(7)}(0)}{7!}$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $2n + 1 = 7 \implies n = 3$.`,
                    r`<strong>Passo 2:</strong> $a_7 = \frac{(-1)^3}{7} = -\frac{1}{7}$.`,
                    r`<strong>Passo 3:</strong> $f^{(7)}(0) = 7! \cdot \left(-\frac{1}{7}\right) = -\frac{7 \cdot 6!}{7} = -6! = -720$.`
                  ],
                  pitfalls: r`Esquecer de multiplicar por $7!$ ou usar $n=7$ no sinal $(-1)^n$.`,
                  shortcut: r`Conte os termos ímpares: $x^1 (+)$, $x^3 (-)$, $x^5 (+)$, $x^7 (-)$ $\implies$ sinal negativo e $\frac{7!}{7} = 6! \implies -6!$!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // MÓDULO 6 — INTEGRAL DE RIEMANN E TFC
      // =========================================================================
      {
        id: 'a6',
        title: 'Integral de Riemann e Teorema Fundamental',
        listRef: 'Integral de Riemann & TFC',
        description: 'Domine somas superiores e inferiores, refinamento de partições, funções de Dirichlet/Thomae/Cantor, TFC, Regra de Leibniz, Cauchy-Schwarz e TVM para integrais.',
        steps: [
          {
            id: 'a6_d1',
            shortTitle: 'Somas S(f,P) & s(f,P)',
            title: 'Degrau 1 · Somas de Darboux/Riemann e Critério de Integrabilidade',
            concept: {
              body: r`<p>Para $f:[a,b]\to\mathbb{R}$ limitada e uma partição $P = \{t_0 < \dots < t_n\}$, definimos $m_i = \inf_{I_i} f$, $M_i = \sup_{I_i} f$, a <strong>Soma Inferior</strong> $s(f,P) = \sum m_i \Delta t_i$ e a <strong>Soma Superior</strong> $S(f,P) = \sum M_i \Delta t_i$.</p>
              <ul>
                <li><strong>Teorema do Refinamento</strong>: se $P \subset Q$, então $s(f,P) \le s(f,Q) \le S(f,Q) \le S(f,P)$.</li>
                <li><strong>Critério de Integrabilidade</strong>: $f$ é integrável $\iff \forall \varepsilon > 0,\; \exists P$ tal que $S(f,P) - s(f,P) = \sum (M_i - m_i)\Delta t_i < \varepsilon$.</li>
              </ul>`,
              intuition: r`Refinar uma partição só pode SUBIR a soma inferior e DESCER a soma superior. Quando as duas encostam ($S - s \to 0$), a função é integrável!`,
              shortcut: r`<strong>Truque da densidade de $\mathbb{Q}$ e $\mathbb{R}\setminus\mathbb{Q}$:</strong> se $f(x)=g(x)$ nos racionais e $f(x)=h(x)$ nos irracionais (com $g < h$ contínuas), então $\underline{\int} f = \int g$ e $\overline{\int} f = \int h$ sem fazer conta de partição!`
            },
            visualizer: { type: 'riemannSums' },
            example: {
              title: 'Exemplo Guiado · Função Escada Infinita 1/2ⁿ em [0, 1]',
              body: r`<p>Defina $f(0)=0$ e $f(x) = 1/2^n$ para $x \in (1/2^{n+1},\; 1/2^n]$ ($n \ge 0$). Como calcular $\int_0^1 f(x)\,dx$?</p>
              <p><strong>Passo 1 (Integrabilidade):</strong> As descontinuidades ocorrem apenas nos pontos $\{1/2^n\}$ (enumerável $\implies$ medida nula), logo $f$ é Riemann-integrável.</p>
              <p><strong>Passo 2 (Comprimento de cada degrau):</strong> No intervalo $(1/2^{n+1},\; 1/2^n]$, o comprimento é $\frac{1}{2^n} - \frac{1}{2^{n+1}} = \frac{1}{2^{n+1}}$ e a altura é $\frac{1}{2^n}$.</p>
              <p><strong>Passo 3 (Somar a PG):</strong> $\int_0^1 f = \sum_{n=0}^\infty \frac{1}{2^n}\cdot\frac{1}{2^{n+1}} = \frac{1}{2}\sum_{n=0}^\infty \left(\frac{1}{4}\right)^n = \frac{1/2}{1 - 1/4} = \frac{2}{3}$.</p>`
            },
            fixations: [
              {
                id: 'a6_d1_f1',
                level: 1,
                source: 'Aquecimento · Por que s(f,P) ≤ S(f,Q) para quaisquer partições?',
                prompt: r`Se $P$ e $Q$ são duas partições QUAISQUER de $[a, b]$ (não necessariamente uma dentro da outra), por que sempre vale $s(f, P) \le S(f, Q)$?`,
                hints: [
                  r`Como $P$ e $Q$ podem ter pontos diferentes, junte os pontos de ambas na partição $R = P \cup Q$.`,
                  r`Note que $R$ refina tanto $P$ ($P \subset R$) quanto $Q$ ($Q \subset R$), e aplique o Teorema do Refinamento!`
                ],
                options: [
                  r`Porque toda partição tem o mesmo número de pontos.`,
                  r`Porque usando o refinamento comum $R = P \cup Q$, temos $s(f,P) \le s(f,R) \le S(f,R) \le S(f,Q)$.`,
                  r`Só vale se $f$ for contínua.`,
                  r`Só vale se $P \subset Q$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`O refinamento comum $R = P \cup Q$ serve de ponte entre quaisquer duas partições $P$ e $Q$.`,
                  steps: [
                    r`<strong>Passo 1 (Construir a ponte):</strong> Seja $R = P \cup Q$. Claramente $P \subset R$ e $Q \subset R$.`,
                    r`<strong>Passo 2 (Aplicar o Teorema do Refinamento):</strong> Como $R$ refina $P$, $s(f,P) \le s(f,R)$. Como na mesma partição $R$ o ínfimo é $\le$ supremo, $s(f,R) \le S(f,R)$. Como $R$ refina $Q$, $S(f,R) \le S(f,Q)$.`,
                    r`<strong>Passo 3:</strong> Encadeando: $s(f,P) \le s(f,R) \le S(f,R) \le S(f,Q)$.`
                  ],
                  pitfalls: r`Tentar comparar $s(f,P)$ e $S(f,Q)$ diretamente sem construir o refinamento comum $P \cup Q$.`,
                  shortcut: r`Sempre que precisar comparar duas partições $P$ e $Q$, invoque a palavra mágica: <strong>refinamento comum $P \cup Q$</strong>!`
                }
              },
              {
                id: 'a6_d1_f2',
                level: 2,
                source: 'Aplicação · Variante da Função de Dirichlet',
                prompt: r`Seja $f:[a,b]\to\mathbb{R}$ ($a < b$) definida por $f(x) = x$ se $x \in \mathbb{Q}$ e $f(x) = x + 1$ se $x \notin \mathbb{Q}$. Quais são as integrais inferior e superior de $f$?`,
                hints: [
                  r`Em qualquer subintervalo $[t_{i-1}, t_i]$, existem tanto racionais ($f(x)=x$) quanto irracionais ($f(x)=x+1$).`,
                  r`Logo o ínfimo de $f$ em cada subintervalo é o ínfimo de $x$, e o supremo é o supremo de $x + 1$!`
                ],
                options: [
                  r`É integrável e vale $\frac{b^2-a^2}{2}$.`,
                  r`$\underline{\int}_a^b f = 0$ e $\overline{\int}_a^b f = 1$.`,
                  r`$\underline{\int}_a^b f = \frac{b^2-a^2}{2}$ e $\overline{\int}_a^b f = \frac{b^2-a^2}{2} + (b-a)$, logo NÃO é integrável.`,
                  r`Ambas valem $\frac{b^2-a^2}{2} + \frac{b-a}{2}$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $\mathbb{Q}$ e $\mathbb{R}\setminus\mathbb{Q}$ são densos em $\mathbb{R}$, a soma inferior sente só o ramo menor ($x$) e a soma superior sente só o ramo maior ($x+1$).`,
                  steps: [
                    r`<strong>Passo 1 (Ínfimo e Supremo em cada $I_i$):</strong> Em todo subintervalo $I_i$, $x < x+1$, logo $\inf_{I_i} f = t_{i-1}$ (igual a $x$) e $\sup_{I_i} f = t_i + 1$ (igual a $x+1$).`,
                    r`<strong>Passo 2 (Integral inferior):</strong> $\underline{\int}_a^b f = \int_a^b x\,dx = \left[\frac{x^2}{2}\right]_a^b = \frac{b^2 - a^2}{2}$.`,
                    r`<strong>Passo 3 (Integral superior):</strong> $\overline{\int}_a^b f = \int_a^b (x+1)\,dx = \frac{b^2 - a^2}{2} + (b - a) \neq \underline{\int}_a^b f \implies$ não integrável.`
                  ],
                  pitfalls: r`Achar que $\mathbb{Q}$ tem peso zero na integral de Riemann (na integral de <em>Lebesgue</em> sim, mas na de <em>Riemann</em> os racionais densos alteram o supremo/ínfimo!).`,
                  shortcut: r`Diferença entre os dois ramos é constante $1$? Então $\overline{\int} - \underline{\int} = \int_a^b 1\,dx = b - a$!`
                }
              }
            ]
          },
          {
            id: 'a6_d2',
            shortTitle: 'Thomae, Cantor & Medida Nula',
            title: 'Degrau 2 · Critério de Lebesgue: Thomae, Cantor e Medida Nula',
            concept: {
              body: r`<p>Pelo <strong>Teorema de Lebesgue</strong>, uma função limitada $f:[a,b]\to\mathbb{R}$ é Riemann-integrável $\iff$ o conjunto de suas descontinuidades tem <strong>medida nula</strong>.</p>
              <ul>
                <li>Todo conjunto <strong>enumerável</strong> (como $\mathbb{Q}$, ou descontinuidades de função monótona) tem medida nula.</li>
                <li>O <strong>Conjunto de Cantor $K$</strong> NÃO é enumerável, mas tem medida nula (comprimento restante após $n$ passos é $(2/3)^n \to 0$) $\implies$ sua função característica $\chi_K$ É integrável com $\int_0^1 \chi_K = 0$!</li>
              </ul>`,
              intuition: r`Na integral de Riemann, você pode ter infinitas descontinuidades (até não-enumeráveis, como no Conjunto de Cantor!), desde que caibam dentro de intervalos cuja soma de comprimentos vai a $0$.`,
              shortcut: r`<strong>Guia relâmpago de integrabilidade (Lebesgue):</strong> Contínua $\implies$ Sim; Monótona $\implies$ Sim; Enumerável descontinuidades (Thomae, escada $1/2^n$) $\implies$ Sim; Cantor $\chi_K$ $\implies$ Sim; Descontínua em TODO ponto ou em $[a,b]$ (Dirichlet) $\implies$ Não!`
            },
            example: {
              title: 'Exemplo Guiado · Função de Thomae em [0, 1]',
              body: r`<p>Seja $f(x) = 1/q$ se $x = p/q \in \mathbb{Q}$ (fração irredutível, $q \ge 1$) e $f(x) = 0$ se $x \notin \mathbb{Q}$.</p>
              <p><strong>Passo 1 (Onde $f$ é contínua?):</strong> Nos racionais ($f(x) > 0$) é descontínua pois há irracionais ($f=0$) arbitrariamente perto. Nos irracionais, para todo $\varepsilon > 0$ há só um nº FINITO de frações $p/q$ com $1/q \ge \varepsilon$, logo $f$ é contínua em todos os irracionais!</p>
              <p><strong>Passo 2 (Integrabilidade e valor):</strong> Descontinuidades = $\mathbb{Q}\cap[0,1]$ (enumerável $\implies$ medida nula $\implies$ integrável!). Como todo subintervalo tem irracionais, $s(f,P)=0 \implies \int_0^1 f = 0$.</p>`
            },
            fixations: [
              {
                id: 'a6_d2_f1',
                level: 1,
                source: 'Aquecimento · Integrabilidade de |f| e Recíproca',
                prompt: r`Sobre integrabilidade de Riemann em $[a, b]$, qual afirmação está CORRETA?`,
                hints: [
                  r`Use a desigualdade triangular reversa $\big||f(x)| - |f(y)|\big| \le |f(x) - f(y)|$ para comparar as oscilações de $|f|$ e $f$.`,
                  r`Para testar a recíproca, pense em $f(x) = +1$ em $\mathbb{Q}$ e $-1$ em $\mathbb{R}\setminus\mathbb{Q}$.`
                ],
                options: [
                  r`Se $|f|$ é integrável, então $f$ é necessariamente integrável.`,
                  r`Toda função integrável tem no máximo um número finito de descontinuidades.`,
                  r`Nenhuma função com infinitas descontinuidades não-enumeráveis pode ser integrável.`,
                  r`Se $f$ é integrável, então $|f|$ é integrável e $\left|\int_a^b f\right| \le \int_a^b |f|$; porém a recíproca é falsa.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`O módulo nunca aumenta a oscilação de uma função, mas pode esconder oscilações entre $+1$ e $-1$.`,
                  steps: [
                    r`<strong>Passo 1 (Ida verdadeira):</strong> Pela desigualdade triangular reversa, $\big||f(x)|-|f(y)|\big| \le |f(x)-f(y)|$, logo a oscilação $\omega_i(|f|) \le \omega_i(f)$.`,
                    r`<strong>Passo 2:</strong> Assim $S(|f|,P)-s(|f|,P) \le S(f,P)-s(f,P) < \varepsilon \implies |f|$ é integrável, e como $-|f| \le f \le |f|$, segue $|\int f| \le \int |f|$.`,
                    r`<strong>Passo 3 (Volta falsa):</strong> Para $f(x)=1$ ($x\in\mathbb{Q}$) e $-1$ ($x\notin\mathbb{Q}$), $|f| \equiv 1$ é integrável, mas $f$ não é!`
                  ],
                  pitfalls: r`Lembrar também que (C) é falsa por causa da função característica do Conjunto de Cantor $\chi_K$!`,
                  shortcut: r`Contraexemplo de bolso para $|f|$ integrável $\not\Rightarrow f$ integrável: $+1$ nos racionais e $-1$ nos irracionais!`
                }
              },
              {
                id: 'a6_d2_f2',
                level: 2,
                source: 'Aplicação · Descontinuidades de Funções Monótonas',
                prompt: r`Por que toda função monótona $f:[a,b]\to\mathbb{R}$ é Riemann-integrável?`,
                hints: [
                  r`Tome a partição uniforme de $[a,b]$ em $n$ pedaços de comprimento $\Delta t_i = \frac{b-a}{n}$.`,
                  r`Se $f$ é não-decrescente, em cada subintervalo $[t_{i-1}, t_i]$, o ínfimo é $f(t_{i-1})$ e o supremo é $f(t_i)$, formando uma soma telescópica!`
                ],
                options: [
                  r`Porque o conjunto de saltos de uma função monótona é no máximo enumerável (logo tem medida nula), ou diretamente via soma telescópica $S(f,P)-s(f,P) \le \frac{b-a}{n}[f(b)-f(a)]$.`,
                  r`Porque toda função monótona é contínua.`,
                  r`Porque toda função monótona é derivável.`,
                  r`Porque $s(f,P) = S(f,P)$ para qualquer partição.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Com partição uniforme, a diferença $S(f,P) - s(f,P)$ colapsa numa soma telescópica limitada por $\frac{b-a}{n}[f(b)-f(a)] \to 0$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Divida $[a,b]$ em $n$ partes iguais de largura $\Delta t = \frac{b-a}{n}$.`,
                    r`<strong>Passo 2 (Para $f$ não-decrescente):</strong> $m_i = f(t_{i-1})$ e $M_i = f(t_i)$, logo $S(f,P)-s(f,P) = \frac{b-a}{n}\sum_{i=1}^n [f(t_i)-f(t_{i-1})]$.`,
                    r`<strong>Passo 3 (Telescópica):</strong> Os termos intermediários cancelam, restando $\frac{b-a}{n}[f(b) - f(a)] \xrightarrow{n\to\infty} 0$.`
                  ],
                  pitfalls: r`Achar que função monótona precisa ser contínua (pode ter infinitos saltos enumeráveis!).`,
                  shortcut: r`Soma telescópica com partição uniforme $\frac{b-a}{n}$: $M_i - m_i = f(t_i) - f(t_{i-1})$ soma sempre $f(b) - f(a)$!`
                }
              }
            ]
          },
          {
            id: 'a6_d3',
            shortTitle: 'TFC, Leibniz & Cauchy-Schwarz',
            title: 'Degrau 3 · Teorema Fundamental do Cálculo, Regra de Leibniz e Desigualdades',
            concept: {
              body: r`<ul>
                <li><strong>TFC (Parte 1)</strong>: se $f:[a,b]\to\mathbb{R}$ é integrável, então $F(x) = \int_a^x f(t)\,dt$ é <strong>Lipschitziana</strong> (contínua), e em todo ponto $x_0$ onde $f$ é <strong>contínua</strong> vale $F'(x_0) = f(x_0)$.</li>
                <li><strong>Regra de Leibniz</strong>: $\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f(v(x))v'(x) - f(u(x))u'(x)$.</li>
                <li><strong>Cauchy-Schwarz</strong>: $\left(\int_a^b f(x)g(x)\,dx\right)^2 \le \left(\int_a^b f(x)^2\,dx\right)\left(\int_a^b g(x)^2\,dx\right)$.</li>
              </ul>`,
              warning: r`A hipótese de continuidade de $f$ em $x_0$ no TFC é essencial: se $f(x_0)=1$ e $f(x)=0$ para $x\neq x_0$, então $F(x)\equiv 0$ tem $F'(x_0) = 0 \neq f(x_0)$!`,
              shortcut: r`<strong>Leibniz em 2 segundos:</strong> substitua o limite de cima na função e multiplique pela derivada dele; subtraia o mesmo para o limite de baixo!`
            },
            example: {
              title: 'Exemplo Guiado · Derivada de g(x) = ∫_{2x}^{x²} √(1 + t⁴) dt',
              body: r`<p><strong>Passo 1 (Identificar os limites):</strong> $v(x) = x^2 \implies v'(x) = 2x$; $u(x) = 2x \implies u'(x) = 2$.</p>
              <p><strong>Passo 2 (Aplicar Regra de Leibniz):</strong> $g'(x) = f(v(x))v'(x) - f(u(x))u'(x)$.</p>
              <p><strong>Passo 3 (Substituir em $f(t) = \sqrt{1 + t^4}$):</strong> $g'(x) = \sqrt{1 + (x^2)^4}\cdot(2x) - \sqrt{1 + (2x)^4}\cdot 2 = 2x\sqrt{1+x^8} - 2\sqrt{1+16x^4}$.</p>`
            },
            fixations: [
              {
                id: 'a6_d3_f1',
                level: 1,
                source: 'Aquecimento · TFC Duplo e 2ª Derivada',
                prompt: r`Seja $F(x) = \int_0^x \left(\int_0^t \sqrt{1 + u^8}\,du\right) dt$. Quanto vale $F''(2)$?`,
                hints: [
                  r`Aplique o TFC uma vez para achar $F'(x) = \int_0^x \sqrt{1 + u^8}\,du$.`,
                  r`Aplique o TFC uma segunda vez para achar $F''(x) = \sqrt{1 + x^8}$ e substitua $x = 2$ ($2^8 = 256$).`
                ],
                options: [
                  r`$\sqrt{17}$`,
                  r`$\sqrt{257}$`,
                  r`$16$`,
                  r`$\frac{1}{2\sqrt{17}}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como o integrando $h(t) = \int_0^t \sqrt{1+u^8}\,du$ é contínuo (e até derivável!), aplicamos o TFC duas vezes seguidas.`,
                  steps: [
                    r`<strong>Passo 1 (1ª derivada via TFC):</strong> $F'(x) = \int_0^x \sqrt{1 + u^8}\,du$.`,
                    r`<strong>Passo 2 (2ª derivada via TFC):</strong> Derivando novamente, $F''(x) = \sqrt{1 + x^8}$.`,
                    r`<strong>Passo 3 (Avaliar em $x = 2$):</strong> $2^8 = 256 \implies F''(2) = \sqrt{1 + 256} = \sqrt{257}$.`
                  ],
                  pitfalls: r`Derivar $\sqrt{1 + x^8}$ pela regra da cadeia uma vez a mais, ou confundir $2^8 = 256$ com $2^4 = 16$.`,
                  shortcut: r`Duas integrais aninhadas $\int_0^x \int_0^t f(u)\,du\,dt$ derivadas duas vezes devolvem exatamente o integrando $f(x)$!`
                }
              },
              {
                id: 'a6_d3_f2',
                level: 2,
                source: 'Aplicação · TVM Ponderado para Integrais',
                prompt: r`Se $f:[a,b]\to\mathbb{R}$ é contínua e $p:[a,b]\to\mathbb{R}$ é integrável com $p(x) \ge 0$, o que garante o <strong>TVM Ponderado para Integrais</strong>?`,
                hints: [
                  r`Como $f$ é contínua em $[a,b]$ compacto, atinge mínimo $m$ e máximo $M$: $m \le f(x) \le M$.`,
                  r`Multiplique por $p(x) \ge 0$ (preserva o sinal das desigualdades!) e integre de $a$ até $b$.`
                ],
                options: [
                  r`$\int_a^b f(x)p(x)\,dx = \int_a^b f(x)\,dx \cdot \int_a^b p(x)\,dx$.`,
                  r`Só vale se $p$ for constante.`,
                  r`Existe $c \in [a,b]$ tal que $\int_a^b f(x)p(x)\,dx = f(c)\int_a^b p(x)\,dx$.`,
                  r`Existe $c \in [a,b]$ tal que $f(c) = p(c)$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $p(x) \ge 0$, a razão $\frac{\int fp}{\int p}$ é uma média ponderada de $f$, que fica presa entre $\min f$ e $\max f$ — e o TVI garante um $c$ onde $f(c)$ atinge essa média.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Se $\int_a^b p = 0$, então de $m p \le fp \le M p$ sai $0 \le \int fp \le 0 \implies \int fp = 0$, e qualquer $c$ serve.`,
                    r`<strong>Passo 2:</strong> Se $\int_a^b p > 0$, integrando $m p(x) \le f(x)p(x) \le M p(x)$ e dividindo por $\int_a^b p$, temos $m \le \frac{\int_a^b f(x)p(x)\,dx}{\int_a^b p(x)\,dx} \le M$.`,
                    r`<strong>Passo 3:</strong> Como $f$ é contínua em $[a,b]$, pelo TVI existe $c \in [a,b]$ tal que $f(c) = \frac{\int fp}{\int p} \implies \int_a^b f(x)p(x)\,dx = f(c)\int_a^b p(x)\,dx$.`
                  ],
                  pitfalls: r`Esquecer a hipótese $p(x) \ge 0$: se $p$ trocar de sinal, multiplicar por $p(x)$ inverte $m \le f \le M$ e o teorema pode falhar!`,
                  shortcut: r`Pense em $p(x)/\int p$ como uma "densidade de probabilidade" ($\ge 0$): a esperança $E[f(X)]$ sempre cai entre $\min f$ e $\max f$!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'a6_cx1',
            title: 'Prova Guiada: ∫ₐᵇ f(x)² dx = 0 com f Contínua Implica f ≡ 0',
            represents: 'Arquétipo: Prova clássica por contradição + conservação de sinal',
            statement: r`Seja $f:[a,b]\to\mathbb{R}$ contínua tal que $\int_a^b f(x)^2\,dx = 0$. Vamos provar que $f(x) = 0$ para todo $x \in [a,b]$.`,
            checkpoints: [
              {
                id: 'a6_cx1_s1',
                title: 'Etapa 1: Hipótese por contradição e vizinhança positiva',
                prompt: r`Suponha por contradição que existe $x_0 \in [a,b]$ com $f(x_0) \neq 0$, logo $f(x_0)^2 = L > 0$. Por que existe um subintervalo $[c, d] \subset [a, b]$ ($c < d$) onde $f(x)^2 > L/2$?`,
                hints: [
                  r`Se $f$ é contínua em $x_0$, então $f^2$ também é contínua em $x_0$.`,
                  r`Aplique a conservação de sinal tomando $\varepsilon = L/2 > 0$ na definição de continuidade!`
                ],
                options: [
                  r`Porque $f^2$ é monótona.`,
                  r`Porque $f$ é derivável.`,
                  r`Porque $f^2$ é contínua em $x_0$ e $f(x_0)^2 = L > 0$, logo pela conservação de sinal existe $\delta > 0$ tal que em $[c,d] = [x_0-\delta, x_0+\delta]\cap[a,b]$ temos $f(x)^2 > L/2$.`,
                  r`Porque $f$ é limitada.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A continuidade impede que $f^2$ caia bruscamente de $L > 0$ para $0$, criando um degrau positivo de largura $d - c > 0$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Como $f$ é contínua, $g(x) = f(x)^2$ é contínua em $[a,b]$ com $g(x_0) = L > 0$.`,
                    r`<strong>Passo 2:</strong> Pela definição de continuidade com $\varepsilon = L/2$, existe $\delta > 0$ tal que para $x \in (x_0-\delta, x_0+\delta)\cap[a,b]$ vale $g(x) > L - L/2 = L/2$.`,
                    r`<strong>Passo 3:</strong> Esse conjunto contém um subintervalo fechado $[c, d] \subset [a,b]$ com $c < d$ onde $f(x)^2 > L/2$.`
                  ],
                  pitfalls: r`Se $f$ não fosse contínua (ex: $f(x_0)=1$ e $0$ fora), não haveria subintervalo $[c,d]$ positivo e o resultado seria FALSO!`,
                  shortcut: r`Fluxo padrão: $f(x_0)^2 = L > 0 \xrightarrow{\text{continuidade}} \text{intervalo } [c,d]$ com altura $> L/2$!`
                }
              },
              {
                id: 'a6_cx1_s2',
                title: 'Etapa 2: Minorar a integral por baixo',
                prompt: r`Como $f(x)^2 \ge 0$ em todo $[a,b]$ e $f(x)^2 > L/2$ em $[c,d]$, que cota inferior obtemos para $\int_a^b f(x)^2\,dx$?`,
                hints: [
                  r`Quebre $\int_a^b f^2 = \int_a^c f^2 + \int_c^d f^2 + \int_d^b f^2$.`,
                  r`Como $f^2 \ge 0$, descarte $\int_a^c f^2 \ge 0$ e $\int_d^b f^2 \ge 0$, ficando só com o pedaço $\int_c^d (L/2)\,dx$.`
                ],
                options: [
                  r`$\int_a^b f(x)^2\,dx = 0$`,
                  r`$\int_a^b f(x)^2\,dx < 0$`,
                  r`Não é possível comparar integrais.`,
                  r`$\int_a^b f(x)^2\,dx \ge \int_c^d f(x)^2\,dx \ge \frac{L}{2}(d - c) > 0$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Descartamos os pedaços $\ge 0$ fora de $[c,d]$ e integramos o piso constante $L/2$ em $[c,d]$, gerando área $> 0$.`,
                  steps: [
                    r`<strong>Passo 1 (Aditividade):</strong> $\int_a^b f(x)^2\,dx = \int_a^c f(x)^2\,dx + \int_c^d f(x)^2\,dx + \int_d^b f(x)^2\,dx$.`,
                    r`<strong>Passo 2 (Positividade):</strong> Como $f(x)^2 \ge 0$, os termos em $[a,c]$ e $[d,b]$ são $\ge 0$, logo $\int_a^b f^2 \ge \int_c^d f^2$.`,
                    r`<strong>Passo 3 (Monotonicidade):</strong> Em $[c,d]$, $f(x)^2 > L/2 \implies \int_c^d f^2 \ge \int_c^d \frac{L}{2}\,dx = \frac{L}{2}(d - c) > 0$, contradizendo $\int_a^b f^2 = 0$!`
                  ],
                  pitfalls: r`Esquecer de justificar por que é válido descartar $[a,c]$ e $[d,b]$ (só vale porque $f^2 \ge 0$ lá!).`,
                  shortcut: r`Área de um retângulo de base $(d-c)>0$ e altura $L/2 > 0$ sob a curva já dá $> 0$!`
                }
              },
              {
                id: 'a6_cx1_s3',
                title: 'Etapa 3: E se tirarmos o quadrado (apenas ∫ f = 0)?',
                prompt: r`Se tivéssemos apenas $f$ contínua com $\int_a^b f(x)\,dx = 0$ (sem o quadrado e sem $f \ge 0$), poderíamos concluir $f \equiv 0$?`,
                hints: [
                  r`Pense em qualquer função ímpar integrada em um intervalo simétrico $[-1, 1]$, como $f(x) = x$.`,
                  r`Qualquer função ímpar em intervalo simétrico (como $x$ em $[-1,1]$) tem integral zero.`],
                options: [
                  r`Não! Funções que trocam de sinal (ex: $f(x)=x$ em $[-1,1]$) têm $\int_{-1}^1 x\,dx = 0$ sem serem identicamente nulas.`,
                  r`Sim, o quadrado é apenas decorativo.`,
                  r`Sim, desde que $a = 0$.`,
                  r`Sim, pelo TFC.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Sem a hipótese $f \ge 0$ (garantida pelo quadrado $f^2 \ge 0$), regiões positivas e negativas se cancelam na integral.`,
                  steps: [
                    r`<strong>Passo 1 (Contraexemplo):</strong> Tome $f(x) = x$ em $[-1, 1]$.`,
                    r`<strong>Passo 2:</strong> $\int_{-1}^1 x\,dx = \left[\frac{x^2}{2}\right]_{-1}^1 = \frac{1}{2} - \frac{1}{2} = 0$, mas $f(1) = 1 \neq 0$.`
                  ],
                  pitfalls: r`Esquecer que $f \ge 0$ é indispensável para $\int f = 0 \implies f \equiv 0$.`,
                  shortcut: r`Contraexemplo de bolso: $\int_{-1}^1 x\,dx = 0$!`
                }
              }
            ]
          },
          {
            id: 'a6_cx2',
            title: 'Prova Guiada: Desigualdade de Cauchy-Schwarz para Integrais',
            represents: 'Arquétipo: Demonstração via discriminante Δ ≤ 0 de trinômio positivo',
            statement: r`Sejam $f, g: [a,b]\to\mathbb{R}$ integráveis. Queremos provar que $\left(\int_a^b f(x)g(x)\,dx\right)^2 \le \left(\int_a^b f(x)^2\,dx\right)\left(\int_a^b g(x)^2\,dx\right)$.`,
            checkpoints: [
              {
                id: 'a6_cx2_s1',
                title: 'Etapa 1: Construir o polinômio quadrático P(t) ≥ 0',
                prompt: r`Para qualquer $t \in \mathbb{R}$, definimos $P(t) = \int_a^b \big(f(x) + t\, g(x)\big)^2\,dx$. Por que $P(t) \ge 0$ e quais são seus coeficientes em $t$?`,
                hints: [
                  r`Como o integrando é um quadrado $(f(x)+tg(x))^2 \ge 0$, a integral $P(t)$ é sempre $\ge 0$.`,
                  r`Expanda $(f + tg)^2 = f^2 + 2t\,fg + t^2 g^2$ e tire a constante $t$ para fora das integrais.`
                ],
                options: [
                  r`$P(t) = A t^2 + B t + C$ pode ser negativo para $t < 0$.`,
                  r`$P(t) = \left(\int g^2\right) t^2 + 2\left(\int fg\right) t + \left(\int f^2\right) \ge 0$ para todo $t \in \mathbb{R}$ (pois o integrando $(f+tg)^2 \ge 0$).`,
                  r`$P(t) = \left(\int g^2\right) t^2 + \left(\int f^2\right)$ sem termo cruzado.`,
                  r`$P(t)$ não é um polinômio em $t$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Um quadrado real é sempre $\ge 0$, e tirar $t$ para fora da integral revela uma parábola $At^2 + Bt + C \ge 0$.`,
                  steps: [
                    r`<strong>Passo 1 (Sinal):</strong> Para todo $t \in \mathbb{R}$ e $x \in [a,b]$, $(f(x)+tg(x))^2 \ge 0 \implies P(t) = \int_a^b (f+tg)^2\,dx \ge 0$.`,
                    r`<strong>Passo 2 (Expandir e usar linearidade):</strong> $P(t) = \int_a^b \big(t^2 g(x)^2 + 2t f(x)g(x) + f(x)^2\big)\,dx$.`,
                    r`<strong>Passo 3 (Tirar $t$):</strong> $P(t) = \left(\int_a^b g^2\right) t^2 + 2\left(\int_a^b fg\right) t + \left(\int_a^b f^2\right) \ge 0$.`
                  ],
                  pitfalls: r`Esquecer o fator $2$ do produto notável $(f+tg)^2 = f^2 + 2tfg + t^2g^2$.`,
                  shortcut: r`O truque $\int (f + tg)^2 \ge 0$ prova Cauchy-Schwarz em qualquer espaço com produto interno!`
                }
              },
              {
                id: 'a6_cx2_s2',
                title: 'Etapa 2: Aplicar a condição Δ ≤ 0',
                prompt: r`Se $\int_a^b g^2 > 0$, o trinômio $A t^2 + B t + C \ge 0$ para todo $t \in \mathbb{R}$ implica $\Delta = B^2 - 4AC \le 0$. O que $\Delta \le 0$ produz diretamente?`,
                hints: [
                  r`Identifique $A = \int_a^b g^2$, $B = 2\int_a^b fg$ e $C = \int_a^b f^2$.`,
                  r`Substitua em $B^2 - 4AC \le 0$ e divida ambos os lados por $4$.`
                ],
                options: [
                  r`$\int fg \le 0$`,
                  r`$4\left(\int fg\right)^2 - \left(\int f^2\right)\left(\int g^2\right) \le 0$`,
                  r`$4\left(\int_a^b fg\right)^2 - 4\left(\int_a^b f^2\right)\left(\int_a^b g^2\right) \le 0 \implies \left(\int_a^b fg\right)^2 \le \left(\int_a^b f^2\right)\left(\int_a^b g^2\right)$`,
                  r`$\left(\int f^2\right)\left(\int g^2\right) = 0$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Um trinômio do 2º grau com $A > 0$ que nunca fica negativo tem no máximo 1 raiz real, logo $\Delta \le 0$.`,
                  steps: [
                    r`<strong>Passo 1 (Calcular $\Delta$):</strong> $\Delta = B^2 - 4AC = \left(2\int_a^b fg\right)^2 - 4\left(\int_a^b g^2\right)\left(\int_a^b f^2\right) \le 0$.`,
                    r`<strong>Passo 2 (Dividir por $4$):</strong> $\left(\int_a^b fg\right)^2 - \left(\int_a^b f^2\right)\left(\int_a^b g^2\right) \le 0$.`,
                    r`<strong>Passo 3 (Passar para o outro lado):</strong> $\left(\int_a^b fg\right)^2 \le \left(\int_a^b f^2\right)\left(\int_a^b g^2\right)$. (E se $\int g^2 = 0$, $P(t) = Bt + C \ge 0\;\forall t$ força $B = 0$, dando $0 \le 0$!)`
                  ],
                  pitfalls: r`Esquecer de mencionar o caso degenerado $\int g^2 = 0$ (onde $A=0$, então não é parábola e $\Delta$ não se aplica).`,
                  shortcut: r`$A t^2 + B t + C \ge 0\;\forall t \implies \Delta \le 0$, e o $4$ de $(2\int fg)^2$ sempre cancela o $4$ de $4AC$!`
                }
              },
              {
                id: 'a6_cx2_s3',
                title: 'Etapa 3: Corolário para a integral simples |∫ f|',
                prompt: r`Aplicando Cauchy-Schwarz com $g(x) \equiv 1$ em $[a, b]$, que desigualdade útil obtemos para $\left(\int_a^b f(x)\,dx\right)^2$?`,
                hints: [
                  r`Substitua $g(x) = 1$ nos três pedaços de Cauchy-Schwarz: $\int fg = \int f$, e $\int g^2 = \int_a^b 1^2\,dx$.`,
                  r`Quanto vale $\int_a^b 1\,dx$?`
                ],
                options: [
                  r`$\left(\int_a^b f(x)\,dx\right)^2 \le \int_a^b f(x)^2\,dx$ sempre`,
                  r`$\left(\int_a^b f(x)\,dx\right)^2 \ge (b-a)\int_a^b f(x)^2\,dx$`,
                  r`$\int_a^b f(x)\,dx = (b-a)$`,
                  r`$\left(\int_a^b f(x)\,dx\right)^2 \le (b - a)\int_a^b f(x)^2\,dx$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Escolher $g \equiv 1$ faz surgir o comprimento $(b - a)$ multiplicando $\int_a^b f^2$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Com $g(x) \equiv 1$, temos $\int_a^b f(x)g(x)\,dx = \int_a^b f(x)\,dx$ e $\int_a^b g(x)^2\,dx = \int_a^b 1\,dx = b - a$.`,
                    r`<strong>Passo 2:</strong> Substituindo em Cauchy-Schwarz: $\left(\int_a^b f(x)\,dx\right)^2 \le (b - a)\int_a^b f(x)^2\,dx$.`
                  ],
                  pitfalls: r`Esquecer o fator $(b - a)$ (que só vale $1$ quando $b - a = 1$, como em $[0, 1]$!).`,
                  shortcut: r`<strong>Teste dimensional / constante $f \equiv 1$:</strong> lado esquerdo dá $(b-a)^2$; lado direito dá $(b-a)(b-a) = (b-a)^2$ (bate exato!).`
                }
              }
            ]
          }
        ]
      }
    ],

    // =========================================================================
    // CONCEITOS & INTERPRETAÇÕES (ANÁLISE NA RETA)
    // =========================================================================
    interpretations: {
      cards: [
        {
          title: '1. Interseção/União Infinita de Abertos e Fechados',
          topic: 'Topologia',
          meaning: r`Abertos são fechados por união <em>arbitrária</em> e interseção <em>finita</em>. Fechados são fechados por interseção <em>arbitrária</em> e união <em>finita</em>.`,
          goodModel: r`"$\bigcap_{n=1}^\infty (-1/n, 1/n) = \{0\}$ (fechado, não aberto) e $\bigcup_{n=1}^\infty [1/n, 1] = (0, 1]$ (não fechado)."`,
          badTrap: r`NUNCA aplique estabilidade no infinito para interseção de abertos ou união de fechados!`
        },
        {
          title: '2. Ponto Aderente (Fecho) vs. Ponto de Acumulação',
          topic: 'Topologia',
          meaning: r`$a \in \bar{X}$ exige algum ponto de $X$ perto de $a$ (pode ser o próprio $a$!). $a \in X'$ exige um ponto de $X$ <strong>diferente de $a$</strong> em toda vizinhança.`,
          goodModel: r`"Todo ponto de $\mathbb{Z}$ é aderente a $\mathbb{Z}$ ($\bar{\mathbb{Z}}=\mathbb{Z}$), mas nenhum é ponto de acumulação ($\mathbb{Z}' = \emptyset$), pois todos são pontos isolados."`,
          badTrap: r`Confundir $\bar{X}$ com $X'$: se $X$ é finito, $\bar{X}=X$, mas $X' = \emptyset$.`
        },
        {
          title: '3. Compacidade = Fechado + Limitado (Heine-Borel)',
          topic: 'Compacidade',
          meaning: r`Em $\mathbb{R}$, faltar UM ponto de acumulação (como $0$ em $\{1/n\}$) destrói ser fechado; ser ilimitado (como $\mathbb{Z}$) destrói compacidade.`,
          goodModel: r`"$\{1/n : n\in\mathbb{N}^*\} \cup \{0\}$ é compacto porque é limitado e contém seu único ponto de acumulação $0$."`,
          badTrap: r`Achar que "todo subconjunto de um compacto é compacto" (só todo subconjunto FECHADO é compacto!).`
        },
        {
          title: '4. Limite do Módulo vs. Módulo do Limite',
          topic: 'Limites',
          meaning: r`$\lim f = L \implies \lim |f| = |L|$. A recíproca só é verdadeira quando $L = 0$!`,
          goodModel: r`"Para $f(x) = \text{sgn}(x)$, $|f(x)| \to 1$, mas $\lim_{x\to 0} f(x)$ não existe."`,
          badTrap: r`Concluir existência de $\lim f(x)$ a partir de $\lim |f(x)| = 2$.`
        },
        {
          title: '5. Derivada Simétrica vs. Derivada Real',
          topic: 'Derivadas',
          meaning: r`Se $f'(a)$ existe, $\frac{f(a+h)-f(a-h)}{2h} \to f'(a)$. Porém o quociente simétrico pode convergir mesmo com bico ou descontinuidade.`,
          goodModel: r`"Em $f(x)=|x|$, $\frac{|h|-|-h|}{2h} = 0$ para todo $h \neq 0$, mas $f'(0)$ não existe porque as derivadas laterais são $-1 \neq +1$."`,
          badTrap: r`Usar o limite simétrico para provar diferenciabilidade.`
        },
        {
          title: '6. Função C∞ que NÃO é Analítica (e^{-1/x²})',
          topic: 'Taylor',
          meaning: r`Ter derivadas de todas as ordens não garante que a série de Taylor convirja para $f(x)$!`,
          goodModel: r`"Para $f(x)=e^{-1/x^2}$ ($x\neq 0$), $f^{(n)}(0)=0$ para todo $n$, logo sua série de Maclaurin é identicamente $0$, diferindo de $f(x)$ para todo $x \neq 0$."`,
          badTrap: r`Assumir que toda função $C^\infty$ coincide com sua série de Taylor.`
        },
        {
          title: '7. Regra dos Extremos em Séries de Potências',
          topic: 'Séries',
          meaning: r`Razão e Raiz encontram o raio $R$, mas nunca decidem os extremos $x_0 \pm R$. Cada extremo deve ser testado separadamente.`,
          goodModel: r`"Em $\sum x^n/n$, $R=1$: em $x=1$ dá harmônica (diverge), em $x=-1$ dá alternada de Leibniz (converge), logo o intervalo é $[-1, 1)$."`,
          badTrap: r`Deixar o intervalo sempre aberto sem checar as pontas.`
        },
        {
          title: '8. TFC Exige Continuidade no Ponto',
          topic: 'Riemann & TFC',
          meaning: r`Se $f$ é integrável, $F(x) = \int_a^x f$ é sempre contínua, mas $F'(x_0) = f(x_0)$ exige que $f$ seja contínua em $x_0$.`,
          goodModel: r`"Se $f(0)=1$ e $f(x)=0$ para $x\neq 0$, $F(x) \equiv 0 \implies F'(0) = 0 \neq f(0)$."`,
          badTrap: r`Aplicar $F'(x)=f(x)$ cegamente em pontos de descontinuidade de $f$.`
        }
      ],
      quiz: [
        {
          id: 'a_interp_q1',
          level: 1,
          source: 'Conceito · Interior da União',
          prompt: r`É sempre verdade que $\text{int}(A \cup B) = \text{int}(A) \cup \text{int}(B)$?`,
          hints: [r`Teste $A = [0,1]$ e $B = [1,2]$: observe o que acontece com o ponto $1$.`],
          options: [
            r`Sim, o interior sempre comuta com a união.`,
            r`Não: vale $\text{int}(A)\cup\text{int}(B) \subseteq \text{int}(A\cup B)$; para $A=[0,1]$ e $B=[1,2]$, o ponto $1$ está em $\text{int}(A\cup B)=(0,2)$ mas não em $\text{int}(A)\cup\text{int}(B)$.`,
            r`Sim, se $A$ e $B$ forem fechados.`,
            r`Não: vale $\text{int}(A\cup B) \subseteq \text{int}(A)\cup\text{int}(B)$.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Unir dois conjuntos pode colar fronteiras e criar novos pontos interiores na emenda.`,
            steps: [
              r`<strong>Passo 1:</strong> Para $A=[0,1]$ e $B=[1,2]$, temos $\text{int}(A)=(0,1)$ e $\text{int}(B)=(1,2) \implies \text{int}(A)\cup\text{int}(B) = (0,1)\cup(1,2)$.`,
              r`<strong>Passo 2:</strong> Já $A\cup B = [0,2] \implies \text{int}(A\cup B) = (0,2)$, que inclui o ponto $1$.`
            ],
            pitfalls: r`Confundir união com interseção (na interseção, $\text{int}(A\cap B)=\text{int}A\cap\text{int}B$ vale sempre!).`,
            shortcut: r`Contraexemplo de bolso: $[0,1] \cup [1,2] = [0,2]$ cola no $1$!`
          }
        },
        {
          id: 'a_interp_q2',
          level: 1,
          source: 'Conceito · Limite Nulo × Limitada',
          prompt: r`Se $\lim_{x\to 0} f(x) = 0$ e $\lim_{x\to 0} g(x)$ NÃO existe, o produto $\lim_{x\to 0} f(x)g(x)$ necessariamente não existe?`,
          hints: [r`Teste $f(x)=x$ e $g(x)=\sin(1/x)$, que oscila em $[-1, 1]$.`],
          options: [
            r`Sim, o limite do produto só existe se ambos os limites existirem.`,
            r`Só existe se $g$ for contínua.`,
            r`Não: se $g$ for localmente limitada perto de $0$ (como $\sin(1/x)$), então $f(x)g(x) \to 0$!`,
            r`O produto sempre diverge para $\infty$.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Um fator indo a $0$ esmaga qualquer fator limitado, mesmo que ele oscile sem convergir.`,
            steps: [
              r`<strong>Passo 1:</strong> Tome $f(x) = x \to 0$ e $g(x) = \sin(1/x)$ (cujo limite em $0$ não existe).`,
              r`<strong>Passo 2:</strong> Como $|\sin(1/x)| \le 1$, temos $0 \le |x\sin(1/x)| \le |x| \xrightarrow{x\to 0} 0 \implies \lim_{x\to 0} f(x)g(x) = 0$.`
            ],
            pitfalls: r`Aplicar $\lim(fg) = \lim f \cdot \lim g$ como se fosse condição necessária para o limite existir.`,
            shortcut: r`Zero $\times$ Limitada = Zero!`
          }
        },
        {
          id: 'a_interp_q3',
          level: 2,
          source: 'Conceito · Classe de |x|³',
          prompt: r`Qual é a maior classe de diferenciabilidade $C^k(\mathbb{R})$ a que pertence $f(x) = |x|^3$?`,
          hints: [r`Calcule $f'(x) = 3x|x|$ e $f''(x) = 6|x|$, e veja o bico em $f''(x)$ em $x=0$.`],
          options: [
            r`$C^0(\mathbb{R})$ apenas.`,
            r`$C^1(\mathbb{R})$ apenas.`,
            r`$C^3(\mathbb{R})$ e $C^\infty(\mathbb{R})$.`,
            r`$C^2(\mathbb{R})$ (pois $f''(x) = 6|x|$ é contínua, mas $f'''(0)$ não existe!).`
          ],
          correctIndex: 3,
          explanation: {
            idea: r`A 2ª derivada ainda é contínua ($6|x|$), mas forma um bico em $x=0$ que impede a 3ª derivada.`,
            steps: [
              r`<strong>Passo 1:</strong> $f'(x) = 3x|x|$ (contínua); $f''(x) = 6|x|$ (contínua em $\mathbb{R} \implies f \in C^2$).`,
              r`<strong>Passo 2:</strong> As derivadas laterais de $f''(x) = 6|x|$ em $0$ são $-6$ (esquerda) e $+6$ (direita), logo $f'''(0)$ não existe.`
            ],
            pitfalls: r`Achar que $|x|^3$ é $C^3$ por causa do expoente $3$.`,
            shortcut: r`Para $k$ ímpar, $|x|^k$ é sempre $C^{k-1}(\mathbb{R})$!`
          }
        },
        {
          id: 'a_interp_q4',
          level: 1,
          source: 'Conceito · Darboux e Saltos',
          prompt: r`Se uma função $h:[0,1]\to\mathbb{R}$ tem uma descontinuidade de salto em $x = 1/2$, ela pode ser a derivada $F'$ de alguma função $F$?`,
          hints: [r`Lembre que o Teorema de Darboux garante a Propriedade do Valor Intermediário para toda derivada.`],
          options: [
            r`Não: pelo Teorema de Darboux, toda derivada possui a propriedade do valor intermediário, logo nunca pode ter saltos.`,
            r`Sim, desde que $h$ seja limitada.`,
            r`Sim, pelo Teorema Fundamental do Cálculo.`,
            r`Sim, se o salto for menor que $1$.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`Derivadas podem ter descontinuidades oscilatórias (como $\cos(1/x)$), mas nunca dão saltos.`,
            steps: [
              r`<strong>Passo 1:</strong> Se $F' = h$, o Teorema de Darboux exige que $h$ assuma todos os valores entre $h(a)$ e $h(b)$ perto do salto.`,
              r`<strong>Passo 2:</strong> Como um salto pula um intervalo inteiro de valores sem assumi-los localmente, $h$ não pode ser derivada em todo $[0,1]$.`
            ],
            pitfalls: r`Confundir integrabilidade (funções com saltos são integráveis!) com ter primitiva derivável em todo ponto.`,
            shortcut: r`Salto $\implies$ não tem primitiva derivável (Darboux)!`
          }
        },
        {
          id: 'a_interp_q5',
          level: 2,
          source: 'Conceito · C∞ vs Analítica',
          prompt: r`Se $f \in C^\infty(\mathbb{R})$ satisfaz $f^{(n)}(0) = 0$ para todo $n \ge 0$, podemos garantir que $f(x) = 0$ para todo $x$?`,
          hints: [r`Lembre da função clássica $e^{-1/x^2}$ estendida com $f(0)=0$.`],
          options: [
            r`Sim, pela Fórmula de Taylor.`,
            r`Não: $f(x) = e^{-1/x^2}$ ($f(0)=0$) é $C^\infty$ com todas as derivadas nulas em $0$, mas $f(x) > 0$ para $x \neq 0$.`,
            r`Sim, desde que $f$ seja contínua.`,
            r`Sim, pelo TVM de Lagrange.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Ter série de Maclaurin identicamente nula não obriga o Resto de Lagrange $R_n(x)$ a convergir para zero.`,
            steps: [
              r`<strong>Passo 1:</strong> Para $f(x)=e^{-1/x^2}$ ($x\neq 0$) e $f(0)=0$, todas as derivadas em $0$ valem $0$, logo $P_n(x) \equiv 0$.`,
              r`<strong>Passo 2:</strong> Portanto $R_n(x) = f(x) - 0 = e^{-1/x^2} \not\to 0$ quando $x \neq 0$, mostrando que $f$ é $C^\infty$ mas não analítica.`
            ],
            pitfalls: r`Confundir função infinitamente derivável ($C^\infty$) com função analítica ($R_n \to 0$).`,
            shortcut: r`Contraexemplo de bolso: $e^{-1/x^2}$ é o clássico "$C^\infty$ mas não analítica"!`
          }
        },
        {
          id: 'a_interp_q6',
          level: 2,
          source: 'Conceito · Conjunto de Cantor e Riemann',
          prompt: r`A função característica do Conjunto de Cantor $\chi_K$ em $[0,1]$ é descontínua nos pontos de $K$ (que é não-enumerável). Ela é Riemann-integrável?`,
          hints: [r`No passo $n$, $K$ está coberto por $2^n$ intervalos de tamanho $3^{-n}$, somando comprimento $(2/3)^n \to 0$.`],
          options: [
            r`Não, porque $K$ é não-enumerável.`,
            r`Não, porque $\chi_K$ vale $1$ nos extremos.`,
            r`Sim, porque $K$ tem medida nula (comprimento restante $(2/3)^n \to 0$), logo $\int_0^1 \chi_K(x)\,dx = 0$.`,
            r`Sim, e sua integral vale $1/3$.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Ser não-enumerável não impede um conjunto de ter medida nula; pelo critério de Lebesgue, medida nula das descontinuidades basta para integrabilidade.`,
            steps: [
              r`<strong>Passo 1:</strong> Em cada etapa da construção de Cantor, remove-se o terço médio, sobrando $2/3$ do comprimento anterior.`,
              r`<strong>Passo 2:</strong> Após $n$ passos, $K$ é coberto por $2^n$ intervalos de soma total $(2/3)^n \to 0$, logo $K$ tem medida nula e $\int_0^1 \chi_K(x)\,dx = 0$.`
            ],
            pitfalls: r`Achar que apenas conjuntos enumeráveis têm medida nula.`,
            shortcut: r`Conjunto de Cantor: <strong>não-enumerável, compacto e de medida nula</strong> ($\int \chi_K = 0$)!`
          }
        },
        {
          id: 'a_interp_q7',
          level: 1,
          source: 'Conceito · ∫ |f| vs |∫ f| e Recíproca',
          prompt: r`Se $|f|$ é Riemann-integrável em $[a, b]$, então $f$ é necessariamente integrável?`,
          hints: [r`Teste $f(x) = +1$ em $\mathbb{Q}$ e $f(x) = -1$ em $\mathbb{R}\setminus\mathbb{Q}$.`],
          options: [
            r`Sim, porque $\left|\int f\right| \le \int |f|$.`,
            r`Sim, se $f$ for limitada.`,
            r`Sim, sempre.`,
            r`Não: se $f(x)=1$ em $\mathbb{Q}$ e $-1$ em $\mathbb{R}\setminus\mathbb{Q}$, então $|f| \equiv 1$ é integrável, mas $f$ não é!`
          ],
          correctIndex: 3,
          explanation: {
            idea: r`A integrabilidade de $f$ implica a de $|f|$, mas o módulo pode esconder saltos entre $+1$ e $-1$ tornando a volta falsa.`,
            steps: [
              r`<strong>Passo 1:</strong> Defina $f(x) = 1$ se $x \in \mathbb{Q}$ e $f(x) = -1$ se $x \notin \mathbb{Q}$.`,
              r`<strong>Passo 2:</strong> Então $|f(x)| = 1$ para todo $x \in [a,b]$ (constante $\implies$ integrável!), mas para $f$ temos $s(f,P) = -(b-a) \neq +(b-a) = S(f,P)$.`
            ],
            pitfalls: r`Inverter a implicação $f \text{ integrável} \implies |f| \text{ integrável}$.`,
            shortcut: r`Mesma lógica de $|f| \to |L|$: o módulo apaga sinais $+1/-1$!`
          }
        },
        {
          id: 'a_interp_q8',
          level: 2,
          source: 'Conceito · Lipschitz em F(x) = ∫ₐˣ f',
          prompt: r`Se $f:[a,b]\to\mathbb{R}$ é integrável (mesmo descontínua em vários pontos), o que é sempre verdade sobre $F(x) = \int_a^x f(t)\,dt$?`,
          hints: [r`Toda função Riemann-integrável é limitada: $|f(t)| \le M$. Use isso em $|F(x) - F(y)| = |\int_y^x f(t)dt|$.`],
          options: [
            r`$F$ é sempre Lipschitziana (logo contínua) em $[a,b]$, mesmo quando $f$ tem saltos.`,
            r`$F$ é sempre derivável em todo $[a,b]$ com $F'=f$.`,
            r`$F$ tem os mesmos saltos que $f$.`,
            r`$F$ é sempre constante.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`A integral suaviza a função: mesmo quando $f$ tem saltos, $F(x)=\int_a^x f$ é Lipschitziana (portanto contínua).`,
            steps: [
              r`<strong>Passo 1:</strong> Como $f$ é integrável em $[a,b]$, existe $M > 0$ tal que $|f(t)| \le M$ para todo $t \in [a,b]$.`,
              r`<strong>Passo 2:</strong> Para quaisquer $x, y \in [a,b]$, $|F(x) - F(y)| = \left|\int_y^x f(t)\,dt\right| \le \left|\int_y^x M\,dt\right| = M|x - y|$ (Lipschitziana!).`
            ],
            pitfalls: r`Achar que $F$ é derivável nos pontos de salto de $f$ (nos saltos de $f$, $F$ é contínua mas forma um bico, com derivadas laterais distintas!).`,
            shortcut: r`Integrar melhora 1 degrau na escada de regularidade: Limitada integrável $\xrightarrow{\int}$ Lipschitz (Contínua) $\xrightarrow{\text{se contínua}}$ $C^1$!`
          }
        }
      ]
    },

    summaries: {
      decisionTree: [
        { question: 'Classificar ponto em X (interior, acumulação, isolado) ou testar compacidade?', answer: r`Interior: cabe $(a-\varepsilon,a+\varepsilon)\subset X$. Acumulação: toda vizinhança tem ponto de $X$ $\neq a$. Compacto em $\mathbb{R}$ $\iff$ fechado ($X'\subset X$) e limitado (<strong>Heine-Borel</strong>).` },
        { question: 'Provar limite pela definição ε-δ?', answer: r`Fatore $|f(x)-L| = |x-a|\cdot g(x)$. Se $g(x)$ tiver denominador com $x$, trunque $|x-a|<1$ para limitar $g(x) \le M$ e escolha $\delta = \min\{1, \varepsilon/M\}$.` },
        { question: 'Provar existência de raiz ou ponto fixo?', answer: r`Passe tudo para um lado ($g(x) = f(x)-x$), verifique continuidade em $[a,b]$ e sinais opostos nas bordas $\implies$ <strong>TVI</strong>.` },
        { question: 'Provar desigualdade ou constância usando derivada?', answer: r`Aplique <strong>TVM de Lagrange</strong> no intervalo $[x,y]$ (ou $[0,x]$) e controle $f'(c)$. Para quociente de duas funções, <strong>TVM de Cauchy</strong>.` },
        { question: 'Estimar erro de aproximação polinomial ou achar derivada de ordem alta f⁽²⁰⁰³⁾(0)?', answer: r`Erro numérico: <strong>Resto de Lagrange</strong> $\frac{|f^{(n+1)}(c)|}{(n+1)!}|x-a|^{n+1}$. Derivada alta: expanda por série geométrica e use $f^{(k)}(0) = k! \cdot a_k$.` },
        { question: 'Achar intervalo completo de convergência de série de potências?', answer: r`1) Razão ou Raiz dá o raio $R$ e o aberto $(x_0-R, x_0+R)$. 2) Substitua $x = x_0 - R$ e $x = x_0 + R$ manualmente (harmônica, Leibniz, série-$p$).` },
        { question: 'Provar integrabilidade ou usar TFC?', answer: r`Somas de Darboux $S(f,P)-s(f,P) < \varepsilon$, ou medida nula das descontinuidades (Lebesgue). Em $g(x)=\int_{u(x)}^{v(x)} f(t)dt$, aplique a <strong>Regra de Leibniz</strong>.` }
      ],
      shortcuts: [
        {
          title: '1. Kit de 6 Contraexemplos de Bolso (V/F)',
          trigger: r`Questões de Verdadeiro ou Falso em Topologia, Limites, Derivadas ou Riemann`,
          trick: r`Teste na hora:<ul><li>$\bigcap (-1/n,1/n)=\{0\}$ (interseção inf. de abertos);</li><li>$\bigcup [1/n,1]=(0,1]$ (união inf. de fechados);</li><li>$|x|$ (derivada simétrica existe, mas não é derivável);</li><li>$x^2\sin(1/x)$ (derivável não-$C^1$);</li><li>$e^{-1/x^2}$ ($C^\infty$ não analítica);</li><li>Dirichlet $+1/-1$ ($|f|$ integrável, $f$ não).</li></ul>`,
          example: r`Com esses 6 exemplos na manga, 80% das pegadinhas de V/F caem em segundos.`
        },
        {
          title: '2. Receita ε-δ com Truncamento |x - a| < 1',
          trigger: r`Limites de polinômios ou frações racionais por ε-δ`,
          trick: r`<ol><li>Fatore $|f(x)-L| = |x-a|\cdot g(x)$.</li><li>Imponha $|x-a| < 1$ (ou metade da distância ao polo) para achar um teto constante $g(x) < M$.</li><li>Responda $\delta = \min\{1,\; \varepsilon/M\}$.</li></ol>`,
          example: r`Para $x^2 \to 9$ ($x\to 3$): $|x-3|<1 \implies |x+3|<7 \implies \delta = \min\{1, \varepsilon/7\}$.`
        },
        {
          title: '3. TVI em 2 Linhas (Raízes & Pontos Fixos)',
          trigger: r`Provar que $A(x) = B(x)$ tem solução em $(a,b)$`,
          trick: r`Crie $h(x) = A(x) - B(x)$, cite que $h$ é contínua em $[a,b]$ e calcule $h(a)$ e $h(b)$: sinais opostos garantem raiz pelo TVI!`,
          example: r`Para ponto fixo $f(x)=x$ em $[a,b]$, $h(x)=f(x)-x$ tem $h(a) \ge 0$ e $h(b) \le 0$.`
        },
        {
          title: '4. TVM para Desigualdades Clássicas',
          trigger: r`Provar desigualdades do tipo $e^x > 1+x$ ou $|\cos x - \cos y| \le |x-y|$`,
          trick: r`Aplique o TVM de Lagrange no intervalo $[0, x]$ (ou $[x, y]$) e substitua $f'(c)$ pelo seu teto ou piso.`,
          example: r`$e^x - 1 = e^c x$; como $c > 0 \implies e^c > 1 \implies e^x > 1 + x$ para $x > 0$.`
        },
        {
          title: '5. Derivadas Altas f⁽²⁰⁰³⁾(0) via Resto Modular',
          trigger: r`Pedir derivada de ordem muito alta de função racional simples`,
          trick: r`<ol><li>Expanda $\frac{x^r}{1 + c x^d} = \sum_{k=0}^\infty (-c)^k x^{dk + r}$.</li><li>Resolva $dk + r = n$:<ul><li>Se $k$ não for inteiro, a derivada é $0$;</li><li>Se $k$ for inteiro, vale $n! (-c)^k$.</li></ul></li></ol>`,
          example: r`Em $x^5/(1+x^6)$: $2003 - 5 = 1998 = 6\times 333$ ($k=333$ ímpar) $\implies -2003!$.`
        },
        {
          title: '6. Raio de Convergência pela Singularidade Mais Próxima',
          trigger: r`Achar o raio $R$ de funções racionais ou $\ln, \arctan$ centradas em $x_0$`,
          trick: r`O raio $R$ é a distância (no plano real ou complexo!) do centro $x_0$ até o primeiro ponto onde o denominador zera ou a função explode.`,
          example: r`$\frac{1}{1-x}$ centrada em $x_0=2$: polo em $x=1 \implies R = |2 - 1| = 1 \implies (1, 3)$.`
        },
        {
          title: '7. Checagem Rápida dos 2 Extremos de Séries',
          trigger: r`Fechar ou abrir colchetes no intervalo de convergência $[x_0-R, x_0+R]$`,
          trick: r`<ul><li><strong>Denominador $n^p$ com $p > 1$ (ex: $n^2$):</strong> fecha os dois lados!</li><li><strong>Denominador $n^1$ (ex: $/n$):</strong> onde o termo fica todo positivo vira harmônica (abre); onde alterna sinal vira Leibniz (fecha).</li></ul>`,
          example: r`$\sum (2x+1)^n/n^2 \implies [-1, 0]$; já $\sum (2x+1)^n/n \implies [-1, 0)$.`
        },
        {
          title: '8. Critério de Medida Nula & Escada de Regularidade',
          trigger: r`Decidir integrabilidade de Riemann ou existência de primitiva`,
          trick: r`<ul><li><strong>Descontinuidades enumeráveis</strong> (Thomae, escada) ou Cantor $\chi_K$ $\implies$ medida nula $\implies$ integrável!</li><li><strong>Salto</strong> $\implies$ integrável, MAS nunca é derivada (Teorema de Darboux).</li></ul>`,
          example: r`Integrar melhora a regularidade: limitada integrável $\xrightarrow{\int}$ Lipschitz (contínua).`
        }
      ],
      customTables: [
        {
          title: 'Teoremas Mestres de Análise na Reta',
          headers: ['Teorema', 'Hipóteses Essenciais', 'Conclusão'],
          rows: [
            ['Heine-Borel', r`$K \subset \mathbb{R}$`, r`$K$ compacto $\iff K$ fechado e limitado`],
            ['Bolzano-Weierstrass', r`$X \subset \mathbb{R}$ infinito e limitado`, r`Existe pelo menos um ponto de acumulação $a \in X'$`],
            ['TVI (Bolzano)', r`$f:[a,b]\to\mathbb{R}$ contínua, $f(a) < d < f(b)$`, r`Existe $c\in(a,b)$ com $f(c)=d$`],
            ['TVM de Lagrange', r`$f$ contínua em $[a,b]$, derivável em $(a,b)$`, r`Existe $c\in(a,b)$ com $f(b)-f(a)=f'(c)(b-a)$`],
            ['Darboux', r`$f$ derivável em $[a,b]$`, r`$f'$ tem a propriedade do valor intermediário (sem saltos)`],
            ['Taylor (Lagrange)', r`$f \in C^{n}$ em $[a,x]$ e derivável $(n+1)$ vezes`, r`$R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$`]
          ]
        },
        {
          title: 'Séries de Maclaurin Essenciais & Raios de Convergência',
          headers: ['Função', 'Série em x₀ = 0', 'Intervalo de Convergência'],
          rows: [
            [r`$\frac{1}{1-x}$`, r`$\sum_{n=0}^\infty x^n$`, r`$(-1, 1)$ ($R=1$)`],
            [r`$e^x$`, r`$\sum_{n=0}^\infty \frac{x^n}{n!}$`, r`$\mathbb{R}$ ($R=\infty$)`],
            [r`$\sin x$`, r`$\sum_{n=0}^\infty \frac{(-1)^n}{(2n+1)!}x^{2n+1}$`, r`$\mathbb{R}$ ($R=\infty$)`],
            [r`$\cos x$`, r`$\sum_{n=0}^\infty \frac{(-1)^n}{(2n)!}x^{2n}$`, r`$\mathbb{R}$ ($R=\infty$)`],
            [r`$\ln(1+x)$`, r`$\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}x^n$`, r`$(-1, 1]$ ($R=1$)`],
            [r`$\arctan x$`, r`$\sum_{n=0}^\infty \frac{(-1)^n}{2n+1}x^{2n+1}$`, r`$[-1, 1]$ ($R=1$)`]
          ]
        }
      ]
    }
  };
})();
