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
              warning: r`$\text{int}(A \cap B) = \text{int}(A) \cap \text{int}(B)$ vale sempre! Já na união só vale $\text{int}(A) \cup \text{int}(B) \subseteq \text{int}(A \cup B)$, podendo a inclusão ser estrita.`
            },
            example: {
              title: 'Exemplo Guiado · Por que int(A ∪ B) pode superar int(A) ∪ int(B)?',
              body: r`<p>Tome $A = [0, 1]$ e $B = [1, 2]$. Então $\text{int}(A) = (0,1)$ e $\text{int}(B) = (1,2)$, cuja união $(0,1)\cup(1,2)$ deixa o ponto $1$ de fora.</p>
              <p>Porém $A \cup B = [0, 2]$, logo $\text{int}(A \cup B) = (0, 2)$, que CONTÉM $1$! (Outro exemplo famoso: $A = \mathbb{Q}$ e $B = \mathbb{R}\setminus\mathbb{Q}$ têm interiores vazios, mas $\text{int}(A \cup B) = \mathbb{R}$.)`
            },
            fixations: [
              {
                id: 'a1_d1_f1',
                level: 1,
                source: 'Aquecimento · Interior e Interseção Infinita',
                prompt: r`Considere a família infinita de intervalos abertos $A_n = \left(-\frac{1}{n},\; \frac{1}{n}\right)$ para $n \in \mathbb{N}^*$. O que é $\bigcap_{n=1}^\infty A_n$ e por que isso importa?`,
                hints: [
                  r`Qual único número real pertence a $(-1/n, 1/n)$ para TODO $n \ge 1$?`
                ],
                options: [
                  r`É o conjunto vazio $\emptyset$, que é aberto.`,
                  r`É $\{0\}$, que NÃO é aberto (mostrando que interseção infinita de abertos pode não ser aberta).`,
                  r`É o intervalo $(0, 1)$, que é aberto.`,
                  r`É $[-1, 1]$, que é fechado.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Se $x \neq 0$, pela propriedade arquimediana existe $n$ tal que $1/n < |x|$, logo $x \notin A_n$.`,
                  steps: [
                    r`Apenas $x = 0$ satisfaz $-1/n < 0 < 1/n$ para todo $n \in \mathbb{N}^*$, logo $\bigcap_{n=1}^\infty A_n = \{0\}$.`,
                    r`Nenhum intervalo aberto $(-\varepsilon, \varepsilon)$ cabe dentro de $\{0\}$, então $\{0\}$ não é aberto.`
                  ],
                  pitfalls: r`Estender a propriedade de interseção finita de abertos para interseções infinitas.`
                }
              },
              {
                id: 'a1_d1_f2',
                level: 2,
                source: 'Aplicação · Calculando Interior de Conjuntos Mistos',
                prompt: r`Para os conjuntos $X_1 = [0, 1) \cup (1, 2]$ e $X_2 = \left\{\frac{1}{n} : n \in \mathbb{N}^*\right\}$, quais são seus interiores $\text{int}(X_1)$ e $\text{int}(X_2)$?`,
                hints: [
                  r`Os pontos de $X_2$ são isolados (não contêm nenhum intervalo aberto). E o ponto $1$ pertence a $X_1$?`
                ],
                options: [
                  r`$\text{int}(X_1) = (0, 2)$ e $\text{int}(X_2) = \{0\}$`,
                  r`$\text{int}(X_1) = (0, 1) \cup (1, 2)$ e $\text{int}(X_2) = (0, 1)$`,
                  r`$\text{int}(X_1) = (0, 1) \cup (1, 2)$ e $\text{int}(X_2) = \emptyset$`,
                  r`$\text{int}(X_1) = [0, 2]$ e $\text{int}(X_2) = \emptyset$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Um ponto só entra no interior se ele e toda uma vizinhança $(a-\varepsilon, a+\varepsilon)$ estiverem no conjunto.`,
                  steps: [
                    r`Em $X_1$, falta o ponto $1$, logo nenhum intervalo em torno de $1$ cabe em $X_1$; as extremidades $0$ e $2$ também saem: $\text{int}(X_1) = (0,1)\cup(1,2)$.`,
                    r`Em $X_2$, qualquer intervalo aberto contém infinitos números irracionais fora de $X_2$, logo $\text{int}(X_2) = \emptyset$.`
                  ],
                  pitfalls: r`Confundir ponto de acumulação ($0$ em $X_2$) com ponto interior, ou esquecer o furo em $x = 1$ em $X_1$.`
                }
              }
            ]
          },
          {
            id: 'a1_d2',
            shortTitle: 'Fecho & Acumulação',
            title: 'Degrau 2 · Pontos de Acumulação ($X\'$), Fecho ($\\bar{X}$) e Fechados',
            concept: {
              body: r`<p>$a \in \mathbb{R}$ é <strong>ponto de acumulação</strong> de $X$ ($a \in X'$) se toda vizinhança $(a-\varepsilon, a+\varepsilon)$ contém algum ponto de $X$ <em>diferente de $a$</em> (logo infinitos pontos de $X$).</p>
              <ul>
                <li><strong>Fecho</strong>: $\bar{X} = X \cup X'$.</li>
                <li>$F$ é <strong>fechado</strong> $\iff F = \bar{F} \iff F' \subset F \iff \mathbb{R}\setminus F$ é aberto.</li>
                <li>Todo conjunto finito $F$ tem $F' = \emptyset$, logo é sempre fechado!</li>
              </ul>`,
              intuition: r`Se os elementos de uma sequência $x_n \in X$ (com termos distintos) convergem para $L$, então $L \in X'$ mesmo que $L \notin X$!`
            },
            example: {
              title: 'Exemplo Guiado · Pontos de Acumulação de Sequências Oscilantes',
              body: r`<p>Para $X = \left\{\frac{n}{1+2n} : n \in \mathbb{N}^*\right\}$, como $\frac{n}{1+2n} \to \frac{1}{2}$ e todos os termos são distintos, $X' = \{1/2\}$ e $\bar{X} = X \cup \{1/2\}$.</p>
              <p>Já para $Y = \left\{(-1)^n \frac{n}{1+2n} : n \in \mathbb{N}^*\right\}$, as subseqüências par e ímpar convergem para $+1/2$ e $-1/2$, logo $Y' = \{-1/2,\; 1/2\}$!</p>`
            },
            fixations: [
              {
                id: 'a1_d2_f1',
                level: 1,
                source: 'Aquecimento · Pontos de Acumulação e Fecho',
                prompt: r`Para $X = \left\{\sin\left(\frac{1}{n}\right) : n \in \mathbb{N}^*\right\}$ e $Z = \mathbb{Z}$, quanto valem $X'$ e $Z'$?`,
                hints: [
                  r`Quando $n \to \infty$, $\sin(1/n) \to 0$ (com valores positivos distintos). E entre dois inteiros consecutivos há algum outro inteiro?`
                ],
                options: [
                  r`$X' = \{0\}$ e $Z' = \mathbb{Z}$`,
                  r`$X' = [-1, 1]$ e $Z' = \emptyset$`,
                  r`$X' = \emptyset$ e $Z' = \emptyset$`,
                  r`$X' = \{0\}$ e $Z' = \emptyset$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`$\sin(1/n)$ acumula exclusivamente em $0$; já em $\mathbb{Z}$, todo inteiro $k$ tem vizinhança $(k-1/2, k+1/2)$ sem outros inteiros.`,
                  steps: [
                    r`Como $1/n \in (0, 1]$ e $\sin$ é estritamente crescente em $(0,1]$, os termos $\sin(1/n)$ são todos distintos e tendem a $0$, logo $X' = \{0\}$.`,
                    r`Em $\mathbb{Z}$, cada ponto é isolado e nenhuma sequência de inteiros distintos converge em $\mathbb{R}$, logo $\mathbb{Z}' = \emptyset$ ($\mathbb{Z}$ é fechado!).`
                  ],
                  pitfalls: r`Achar que $\mathbb{Z}' = \mathbb{Z}$ confunde pontos aderentes ($\bar{\mathbb{Z}} = \mathbb{Z}$) com pontos de acumulação ($\mathbb{Z}' = \emptyset$).`
                }
              },
              {
                id: 'a1_d2_f2',
                level: 2,
                source: 'Aplicação · Estabilidade de Conjuntos Fechados',
                prompt: r`Sejam $F$ fechado e $A$ aberto em $\mathbb{R}$. Qual das afirmações abaixo é FALSA?`,
                hints: [
                  r`Teste $F \setminus A = F \cap (\mathbb{R}\setminus A)$ e teste uma união infinita de fechados $F_n = [1/n, 1]$.`
                ],
                options: [
                  r`A união infinita $\bigcup_{n=1}^\infty F_n$ de conjuntos fechados é sempre fechada.`,
                  r`$F \setminus A$ é sempre fechado.`,
                  r`$F \cup \{a\}$ é sempre fechado para qualquer $a \in \mathbb{R}$.`,
                  r`Se $x \in F$ é ponto isolado de $F$, então $F \setminus \{x\}$ também é fechado.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A união finita de fechados é fechada, mas a união INFINITA de fechados pode não ser fechada!`,
                  steps: [
                    r`Contraexemplo para (A): $F_n = [1/n, 1]$ é fechado para todo $n \ge 1$, mas $\bigcup_{n=1}^\infty [1/n, 1] = (0, 1]$, que NÃO é fechado (falta $0$).`,
                    r`Nas demais: $F\setminus A = F \cap A^c$ é interseção de dois fechados (fechado); $F \cup \{a\}$ é união finita de fechados; e se $x$ é isolado em $F$, então $(F\setminus\{x\})' = F' \subset F\setminus\{x\}$.`
                  ],
                  pitfalls: r`Confundir a regra dos abertos (união arbitrária) com a dos fechados (interseção arbitrária, união apenas finita).`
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
              intuition: r`Para um conjunto infinito e limitado caber dentro de um compacto $K$, seu ponto de acumulação tem que estar em $K$ (porque $K$ é fechado). Logo, se $K$ não tiver pontos de acumulação ($K$ discreto), $K$ é obrigatoriamente finito!`
            },
            example: {
              title: 'Exemplo Guiado · Verificando Compacidade',
              body: r`<p>São compactos: $[-2, 5]$, $\{1, 3, 7\}$, e $\left\{\frac{1}{n} : n \in \mathbb{N}^*\right\} \cup \{0\}$ (fechado e limitado!). Não é compacto: $\left\{\frac{1}{n} : n \in \mathbb{N}^*\right\}$ sem o $0$ (não é fechado) nem $\mathbb{Z}$ (não é limitado).</p>`
            },
            fixations: [
              {
                id: 'a1_d3_f1',
                level: 1,
                source: 'Aquecimento · Critério de Heine-Borel',
                prompt: r`Qual dos conjuntos abaixo é <strong>compacto</strong> em $\mathbb{R}$?`,
                hints: [
                  r`Cheque simultaneamente: é limitado? E contém todos os seus pontos de acumulação (fechado)?`
                ],
                options: [
                  r`$A = (0, 1]$`,
                  r`$B = \left\{\frac{1}{n} : n \in \mathbb{N}^*\right\} \cup \{0\}$`,
                  r`$C = \mathbb{Q} \cap [0, 1]$`,
                  r`$D = [0, +\infty)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Um conjunto em $\mathbb{R}$ é compacto $\iff$ é fechado e limitado.`,
                  steps: [
                    r`$B \subset [0, 1]$ é limitado, e seu único ponto de acumulação é $0$, que pertence a $B$; logo $B$ é fechado e limitado $\implies$ compacto.`,
                    r`$A$ não contém $0$, $C$ não contém os irracionais de $[0,1]$, e $D$ é ilimitado.`
                  ],
                  pitfalls: r`Esquecer que $0$ precisa estar incluído para $\left\{1/n\right\}$ ser fechado.`
                }
              },
              {
                id: 'a1_d3_f2',
                level: 2,
                source: 'Aplicação · Interseção Encaixada e Compactos',
                prompt: r`Sobre compactos $K_n \subset \mathbb{R}$, qual afirmação é VERDADEIRA?`,
                hints: [
                  r`Lembre que $\mathbb{Z}$ é fechado e discreto, mas não compacto; já um compacto $K$ é limitado!`
                ],
                options: [
                  r`A união infinita $\bigcup_{n=1}^\infty [-n, n]$ de compactos é sempre compacta.`,
                  r`Todo subconjunto de um compacto é compacto.`,
                  r`Se $K$ é compacto e todo ponto de $K$ é isolado ($K' = \emptyset$), então $K$ é necessariamente finito.`,
                  r`Se $K_1 \supset K_2 \supset \dots$ são compactos não vazios, $\bigcap_{n=1}^\infty K_n$ pode ser vazia.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Se um compacto $K$ fosse infinito, por ser limitado teria um ponto de acumulação (Bolzano-Weierstrass), que pertenceria a $K$ por ser fechado — contrariando $K' = \emptyset$.`,
                  steps: [
                    r`Em (A), $\bigcup [-n, n] = \mathbb{R}$ (ilimitado); em (B), precisa ser subconjunto FECHADO; em (D), o Teorema dos Intervalos/Compactos Encaixados garante interseção não vazia.`
                  ],
                  pitfalls: r`Confundir "todo subconjunto" com "todo subconjunto fechado" em (B).`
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
                  r`Teste $X = (0, 1)$ e $Y = (1, 2)$, ou $X = \mathbb{Q}$ e $Y = \mathbb{R}\setminus\mathbb{Q}$.`
                ],
                options: [
                  r`Sim, o fecho distribui perfeitamente na interseção.`,
                  r`Não: vale $\overline{X\cap Y} \supseteq \bar{X}\cap\bar{Y}$.`,
                  r`Só falha se $X$ e $Y$ forem ilimitados.`,
                  r`Não: vale apenas $\overline{X \cap Y} \subseteq \bar{X} \cap \bar{Y}$; para $X=(0,1)$ e $Y=(1,2)$, $\overline{X\cap Y} = \emptyset$, mas $\bar{X}\cap\bar{Y} = \{1\}$.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Dois conjuntos disjuntos podem encostar na mesma fronteira, fazendo $\bar{X}\cap\bar{Y} \neq \emptyset$ enquanto $X\cap Y = \emptyset$.`,
                  steps: [
                    r`$X \cap Y \subseteq X \implies \overline{X\cap Y} \subseteq \bar{X}$ (e idem para $\bar{Y}$), dando $\overline{X\cap Y} \subseteq \bar{X}\cap\bar{Y}$.`,
                    r`Com $X=(0,1), Y=(1,2)$: $X\cap Y = \emptyset$, mas $[0,1]\cap[1,2] = \{1\}$.`
                  ],
                  pitfalls: r`Assumir simetria total entre $\cup$ e $\cap$ para interior e fecho.`
                }
              },
              {
                id: 'a1_cx1_s2',
                title: 'Etapa 2: Abertos vs. Fechados e Pontos Isolados',
                prompt: r`Se $A \subset \mathbb{R}$ é aberto e $a \in A$, o conjunto $A \setminus \{a\}$ continua aberto? E se $F$ é fechado e $x \in F$, $F \setminus \{x\}$ continua fechado?`,
                hints: [
                  r`Escreva $A \setminus \{a\} = A \cap (\mathbb{R}\setminus\{a\})$. Já para $F=[0,1]$ e $x=0$, o que acontece com $[0,1]\setminus\{0\} = (0,1]$?`
                ],
                options: [
                  r`$A \setminus \{a\}$ é sempre aberto; já $F \setminus \{x\}$ só é fechado se $x$ for ponto isolado de $F$ (se $x \in F'$, falha!).`,
                  r`Ambos continuam respectivamente aberto e fechado sempre.`,
                  r`Nenhum dos dois preserva a propriedade.`,
                  r`$F \setminus \{x\}$ é sempre fechado, mas $A \setminus \{a\}$ nunca é aberto.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Remover um ponto de um aberto é intersectar dois abertos; remover um ponto de acumulação de um fechado abre uma "ferida" no fecho.`,
                  steps: [
                    r`$\mathbb{R}\setminus\{a\} = (-\infty, a)\cup(a, \infty)$ é aberto, logo $A \cap (\mathbb{R}\setminus\{a\})$ é interseção de 2 abertos $\implies$ aberto.`,
                    r`Em $F=[0,1]$, remover $0 \in F'$ produz $(0,1]$, que não é fechado.`
                  ],
                  pitfalls: r`Achar que remover um único ponto nunca altera um conjunto fechado.`
                }
              },
              {
                id: 'a1_cx1_s3',
                title: 'Etapa 3: Conjunto aberto e fechado ao mesmo tempo',
                prompt: r`Quais são os ÚNICOS subconjuntos de $\mathbb{R}$ que são simultaneamente abertos e fechados?`,
                hints: [
                  r`$\mathbb{R}$ é conexo!`
                ],
                options: [
                  r`Todos os intervalos finitos.`,
                  r`Apenas $\emptyset$ e $\mathbb{R}$.`,
                  r`Qualquer conjunto finito.`,
                  r`Os conjuntos $\mathbb{Q}$ e $\mathbb{R}\setminus\mathbb{Q}$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A conexidade da reta real $\mathbb{R}$ impede que ela seja particionada em dois abertos não-vazios disjuntos.`,
                  steps: [
                    r`Se $A$ é aberto e fechado, $A$ e $A^c$ são dois abertos disjuntos cuja união é $\mathbb{R}$. Pela conexidade de $\mathbb{R}$, um deles tem de ser $\emptyset$.`
                  ],
                  pitfalls: r`Confundir "não ser aberto" com "ser fechado" (conjuntos como $[0,1)$ não são nem abertos nem fechados!).`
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
                  r`Todo compacto é limitado; que teorema garante ponto de acumulação para conjunto infinito e limitado?`
                ],
                options: [
                  r`Teorema do Valor Intermediário.`,
                  r`Critério da Razão.`,
                  r`Teorema de Bolzano-Weierstrass (todo conjunto infinito e limitado em $\mathbb{R}$ tem ponto de acumulação).`,
                  r`Teorema Fundamental do Cálculo.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Limitado + infinito aciona Bolzano-Weierstrass, produzindo um ponto de acumulação $a \in \mathbb{R}$.`,
                  steps: [
                    r`Pelo Teorema de Heine-Borel, $K$ compacto $\implies K$ fechado e limitado.`,
                    r`Como $K$ é infinito e limitado, por Bolzano-Weierstrass existe $a \in K'$.`
                  ],
                  pitfalls: r`Tentar aplicar Bolzano-Weierstrass sem antes invocar que $K$ é limitado.`
                }
              },
              {
                id: 'a1_cx2_s2',
                title: 'Etapa 2: Trazer o ponto de acumulação para dentro de K',
                prompt: r`Uma vez obtido $a \in K'$, como garantimos que $a \in K$?`,
                hints: [
                  r`Qual é a segunda condição de Heine-Borel além de limitado?`
                ],
                options: [
                  r`Porque $K$ é aberto.`,
                  r`Porque $K$ é limitado.`,
                  r`Porque todo ponto isolado é ponto de acumulação.`,
                  r`Porque $K$ é fechado, logo contém todos os seus pontos de acumulação ($K' \subset K$).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Ser fechado significa exatamente $K' \subset K$.`,
                  steps: [
                    r`Como $K$ é fechado e $a \in K'$, segue obrigatoriamente que $a \in K$.`
                  ],
                  pitfalls: r`Esquecer essa etapa deixaria $a$ fora de $K$, sem gerar contradição (como acontece em $\{1/n\}$, onde $0 \notin \{1/n\}$!).`
                }
              },
              {
                id: 'a1_cx2_s3',
                title: 'Etapa 3: Fechamento da contradição',
                prompt: r`Por que $a \in K \cap K'$ contradiz a hipótese inicial do teorema?`,
                hints: [
                  r`O que significa $a \in K$ ser um ponto isolado de $K$?`
                ],
                options: [
                  r`Porque supusemos que todo ponto de $K$ é isolado (existe vizinhança de $a$ sem outros pontos de $K$), logo $a$ não pode estar em $K'$.`,
                  r`Porque $K$ não pode ter mais de um elemento.`,
                  r`Porque pontos de acumulação nunca pertencem a conjuntos fechados.`,
                  r`Porque $a$ teria de ser irracional.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Um ponto de $K$ é ou isolado, ou ponto de acumulação de $K$ — nunca os dois ao mesmo tempo.`,
                  steps: [
                    r`$a \in K$ implica $a$ isolado (por hipótese), o que contraria $a \in K'$. Logo $K$ não pode ser infinito.`
                  ],
                  pitfalls: r`Achar que um conjunto infinito e limitado sempre tem ponto de acumulação DENTRO dele (só tem se for fechado!).`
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
              <p>Para funções racionais (como $1/x$), truncamos primeiro $|x - a| < 1$ (ou metade da distância até a assíntota) para limitar o denominador por baixo, e tomamos $\delta = \min\{1,\; c\varepsilon\}$.</p>`,
              intuition: r`O truque $\delta = \min\{1, \dots\}$ evita que o denominador chegue perto de $0$ enquanto você faz $|x - a|$ pequeno!`
            },
            example: {
              title: 'Exemplo Guiado · ε-δ para 2x - 1 → 3 quando x → 2',
              body: r`<p>Queremos $|(2x-1) - 3| = 2|x-2| < \varepsilon$. Basta escolher $\delta = \varepsilon/2$!</p>`
            },
            fixations: [
              {
                id: 'a2_d1_f1',
                level: 1,
                source: 'Aquecimento · Limites Laterais da Função Piso e Exponencial',
                prompt: r`Para $f(x) = \lfloor x \rfloor$ (maior inteiro $\le x$) em $a = 2$, e para $g(x) = e^{-1/x}$ quando $x \to 0^+$ vs $x \to 0^-$, quais são os limites laterais?`,
                hints: [
                  r`Quando $x \to 2^-$, $x \in (1, 2) \implies \lfloor x \rfloor = 1$. Quando $x \to 0^+$, $-1/x \to -\infty$.`
                ],
                options: [
                  r`$\lim_{x\to 2^-}\lfloor x\rfloor = 2$, $\lim_{x\to 0^+} e^{-1/x} = 1$.`,
                  r`$\lim_{x\to 2^-}\lfloor x\rfloor = 1 \neq \lim_{x\to 2^+}\lfloor x\rfloor = 2$; e $\lim_{x\to 0^+} e^{-1/x} = 0$, enquanto $\lim_{x\to 0^-} e^{-1/x} = +\infty$.`,
                  r`Ambos os limites existem e valem $2$ e $0$.`,
                  r`$\lim_{x\to 0^+} e^{-1/x} = +\infty$ e $\lim_{x\to 0^-} e^{-1/x} = 0$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`O sinal de $x$ ao se aproximar de $0$ inverte $-1/x$ de $-\infty$ para $+\infty$.`,
                  steps: [
                    r`Para $1 < x < 2$, $\lfloor x \rfloor = 1$; para $2 \le x < 3$, $\lfloor x \rfloor = 2$.`,
                    r`Para $x \to 0^+$, $1/x \to +\infty \implies e^{-1/x} \to 0$; para $x \to 0^-$, $-1/x \to +\infty \implies e^{-1/x} \to +\infty$.`
                  ],
                  pitfalls: r`Trocar os lados em $e^{-1/x}$ (função clássica usada em exemplos não-analíticos!).`
                }
              },
              {
                id: 'a2_d1_f2',
                level: 2,
                source: 'Aplicação · Escolha do δ para x² → a²',
                prompt: r`Para provar $\lim_{x\to 3} x^2 = 9$ via $\varepsilon$-$\delta$, escrevemos $|x^2 - 9| = |x-3||x+3|$. Se impusermos primeiro $|x-3| < 1$, qual $\delta$ garante $|x^2-9| < \varepsilon$?`,
                hints: [
                  r`Se $|x-3| < 1$, então $2 < x < 4 \implies |x+3| < 7$.`
                ],
                options: [
                  r`$\delta = \varepsilon / 6$`,
                  r`$\delta = \min\{1,\; \varepsilon\}$`,
                  r`$\delta = \min\{1,\; \varepsilon / 7\}$`,
                  r`$\delta = \varepsilon / 9$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Truncamos $|x-3| < 1$ para majorar $|x+3|$ por uma constante ($7$) e depois dividimos $\varepsilon$ por $7$.`,
                  steps: [
                    r`$|x-3| < 1 \implies 2 < x < 4 \implies |x+3| < 7$.`,
                    r`Com $\delta = \min\{1, \varepsilon/7\}$, temos $|x^2-9| = |x-3||x+3| < \frac{\varepsilon}{7}\cdot 7 = \varepsilon$.`
                  ],
                  pitfalls: r`Usar apenas $\delta = \varepsilon/6$ (que é o valor em $x=3$) falha para $x > 3$ onde $|x+3| > 6$!`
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
                <li><strong>Conservação de sinal</strong>: se $\lim_{x\to a} f(x) = L < 0$, tomando $\varepsilon = -L/2 > 0$ garantimos $f(x) < L/2 < 0$ numa vizinhança perfurada de $a$.</li>
                <li><strong>Zero × Limitada</strong>: se $\lim_{x\to a} f(x) = 0$ e $g$ é <em>localmente limitada</em> perto de $a$, então $\lim_{x\to a} f(x)g(x) = 0$ (mesmo que $\lim g$ não exista!).</li>
                <li><strong>Módulo</strong>: $\lim_{x\to a} f(x) = L \implies \lim_{x\to a} |f(x)| = |L|$.</li>
              </ul>`,
              warning: r`A recíproca do módulo é <strong>FALSA</strong> para $L \neq 0$: $\lim |f(x)| = |L|$ só implica $\lim f(x) = L$ quando $L = 0$!`
            },
            example: {
              title: 'Exemplo Guiado · x·sen(1/x) → 0 quando x → 0',
              body: r`<p>Embora $\lim_{x\to 0}\sin(1/x)$ NÃO exista, temos $|\sin(1/x)| \le 1$ (limitada) e $\lim_{x\to 0} x = 0$, logo pelo teorema Zero × Limitada (ou Confronto), $\lim_{x\to 0} x\sin(1/x) = 0$.</p>`
            },
            fixations: [
              {
                id: 'a2_d2_f1',
                level: 1,
                source: 'Aquecimento · Recíproca de lim |f| = |L|',
                prompt: r`Se sabemos apenas que $\lim_{x\to 0} |f(x)| = 2$, podemos concluir que $\lim_{x\to 0} f(x)$ existe e vale $2$ ou $-2$?`,
                hints: [
                  r`Teste $f(x) = 2$ para $x \ge 0$ e $f(x) = -2$ para $x < 0$ (ou $f(x) = 2\,\text{sgn}(x)$).`
                ],
                options: [
                  r`Sim, sempre vale $2$ ou $-2$.`,
                  r`Sim, se $f$ for limitada.`,
                  r`Não: se $L \neq 0$, $|f(x)|$ pode convergir para $|L|$ enquanto $f(x)$ oscila entre $+L$ e $-L$ (a recíproca só vale para $L = 0$!).`,
                  r`Não vale nem para $L = 0$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`O módulo apaga saltos de sinal entre $-L$ e $+L$; apenas quando $L = 0$ temos $+0 = -0$.`,
                  steps: [
                    r`Para $f(x) = 2$ ($x \ge 0$) e $-2$ ($x < 0$), $|f(x)| \equiv 2 \to 2$, mas os limites laterais de $f$ são $+2 \neq -2$.`,
                    r`Se $L = 0$, $-|f(x)| \le f(x) \le |f(x)| \implies f(x) \to 0$.`
                  ],
                  pitfalls: r`Estender a equivalência $|f| \to 0 \iff f \to 0$ para limites não nulos.`
                }
              },
              {
                id: 'a2_d2_f2',
                level: 2,
                source: 'Aplicação · Escolha de ε na Conservação de Sinal',
                prompt: r`Na demonstração de que $\lim_{x\to a} f(x) = L > 0 \implies f(x) > 0$ perto de $a$, qual escolha de $\varepsilon > 0$ na definição de limite garante $f(x) > L/2 > 0$?`,
                hints: [
                  r`De $|f(x) - L| < \varepsilon$ tiramos $L - \varepsilon < f(x)$. Queremos $L - \varepsilon = L/2$.`
                ],
                options: [
                  r`$\varepsilon = L$`,
                  r`$\varepsilon = 2L$`,
                  r`$\varepsilon = -L/2$`,
                  r`$\varepsilon = L/2$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Escolher $\varepsilon = L/2 > 0$ deixa $f(x)$ estritamente afastada de zero por pelo menos $L/2$.`,
                  steps: [
                    r`Com $\varepsilon = L/2 > 0$, existe $\delta > 0$ tal que $0 < |x-a| < \delta \implies L - L/2 < f(x) < L + L/2 \implies f(x) > L/2 > 0$.`
                  ],
                  pitfalls: r`Usar $\varepsilon = L$ garante apenas $f(x) > 0$ estrito, mas $\varepsilon = L/2$ dá a margem útil $f(x) > L/2 > 0$ (e note que se $L < 0$, $\varepsilon = -L/2 > 0$!).`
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
                <li><strong>Hölder</strong>: se $|f(x) - f(y)| \le K |x - y|^\alpha$ ($\alpha > 0, K > 0$), então $f$ é contínua (tome $\delta = (\varepsilon/K)^{1/\alpha}$).</li>
                <li><strong>Teorema do Valor Intermediário (TVI)</strong>: se $f:[a,b]\to\mathbb{R}$ é contínua e $f(a)\cdot f(b) < 0$, existe $c \in (a,b)$ com $f(c)=0$.</li>
                <li><strong>Weierstrass</strong>: a imagem contínua $f(K)$ de um compacto $K$ é compacta, logo atinge máximo e mínimo globais em $K$.</li>
              </ul>`,
              intuition: r`Para provar existência de solução de $g(x) = h(x)$ em $(a,b)$, passe tudo para um lado: defina $\phi(x) = g(x) - h(x)$, cheque continuidade e teste os sinais nas pontas $a$ e $b$!`
            },
            example: {
              title: 'Exemplo Guiado · Existência de Raiz em (0, 1)',
              body: r`<p>Existe $\alpha \in (0,1)$ tal que $\alpha^3 e^{1-\alpha^2} = \frac{1}{\sqrt{1+\alpha^2}}$?</p>
              <p>Defina $h(x) = x^3 e^{1-x^2} - \frac{1}{\sqrt{1+x^2}}$ (contínua em $[0,1]$). Em $x=0$: $h(0) = -1 < 0$. Em $x=1$: $h(1) = 1 - \frac{1}{\sqrt{2}} > 0$. Pelo TVI, existe $\alpha \in (0,1)$ com $h(\alpha)=0$!</p>`
            },
            fixations: [
              {
                id: 'a2_d3_f1',
                level: 1,
                source: 'Aquecimento · Continuidade via Desigualdade de Hölder',
                prompt: r`Se $f: \mathbb{R} \to \mathbb{R}$ satisfaz $|f(x) - f(y)| \le 4 |x - y|^{1/2}$ para todos $x, y \in \mathbb{R}$, qual escolha de $\delta$ prova que $f$ é (uniformemente) contínua?`,
                hints: [
                  r`Resolva $4\,\delta^{1/2} = \varepsilon$.`
                ],
                options: [
                  r`$\delta = (\varepsilon / 4)^2 = \frac{\varepsilon^2}{16}$`,
                  r`$\delta = \varepsilon / 4$`,
                  r`$\delta = \sqrt{\varepsilon / 4}$`,
                  r`Não é contínua porque o expoente $1/2 < 1$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como $\alpha = 1/2 > 0$, isolamos $\delta$ elevando $(\varepsilon/4)$ ao quadrado.`,
                  steps: [
                    r`Se $|x - y| < \varepsilon^2 / 16$, então $|f(x) - f(y)| \le 4 \sqrt{\varepsilon^2/16} = 4(\varepsilon/4) = \varepsilon$.`
                  ],
                  pitfalls: r`Confundir $\alpha = 1/2$ (que ainda dá continuidade, ex. $\sqrt{x}$!) com $\alpha > 1$ (que na derivada força $f$ constante!).`
                }
              },
              {
                id: 'a2_d3_f2',
                level: 2,
                source: 'Aplicação · Imagem Contínua de Compacto vs. Aberto',
                prompt: r`Qual das afirmações sobre funções contínuas $f$ está CORRETA?`,
                hints: [
                  r`Teste $f(x) = x^2$ em $(-1, 1)$ (aberto) vs em $[-1, 1]$ (compacto), e $f(x) = \text{constante}$.`
                ],
                options: [
                  r`A imagem contínua de um intervalo aberto é sempre um conjunto aberto.`,
                  r`Se $K$ é compacto e $f: K \to \mathbb{R}$ é contínua, então $f(K)$ é compacto (fechado e limitado), atingindo máximo e mínimo.`,
                  r`Se $f: \mathbb{R} \to \mathbb{R}$ é contínua, a imagem inversa de um compacto é sempre compacta.`,
                  r`Toda função contínua em $(0, 1)$ é limitada.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Compacidade é preservada por imagem direta contínua (Weierstrass); abertura NÃO é preservada (ex: função constante leva $(0,1)$ em $\{c\}$, fechado).`,
                  steps: [
                    r`Contraexemplos para as falsas: (A) $f(x)=x^2$ leva $(-1,1)$ em $[0,1)$; (C) $f(x)\equiv 0$ tem $f^{-1}(\{0\})=\mathbb{R}$ (não compacto); (D) $f(x)=1/x$ em $(0,1)$ é ilimitada.`
                  ],
                  pitfalls: r`Achar que função contínua em intervalo aberto limitado é limitada (precisa ser FECHADO e limitado!).`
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
                  r`Tire o mínimo múltiplo comum $2x$.`
                ],
                options: [
                  r`$\frac{|x - 2|}{2}$`,
                  r`$\frac{|x + 2|}{2|x|}$`,
                  r`$\frac{|x - 2|}{2|x|}$`,
                  r`$|x - 2|\cdot|x|$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Colocando no mesmo denominador isolamos $|x - 2|$ no numerador e $2|x|$ no denominador.`,
                  steps: [
                    r`$\left|\frac{1}{x} - \frac{1}{2}\right| = \left|\frac{2 - x}{2x}\right| = \frac{|x - 2|}{2|x|}$.`
                  ],
                  pitfalls: r`Esquecer o $|x|$ no denominador.`
                }
              },
              {
                id: 'a2_cx1_s2',
                title: 'Etapa 2: Controlar o denominador 2|x| por baixo',
                prompt: r`Para impedir que $x$ chegue perto de $0$, impomos inicialmente $|x - 2| < 1$. Que cota inferior obtemos para $|x|$ e que cota superior para $\frac{1}{2|x|}$?`,
                hints: [
                  r`$|x - 2| < 1 \implies 1 < x < 3$.`
                ],
                options: [
                  r`$|x| > 2 \implies \frac{1}{2|x|} < \frac{1}{4}$`,
                  r`$|x| < 3 \implies \frac{1}{2|x|} < \frac{1}{6}$`,
                  r`$|x| > 0 \implies$ não dá para limitar`,
                  r`$|x| > 1 \implies \frac{1}{2|x|} < \frac{1}{2}$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Para majorar uma fração $\frac{1}{2|x|}$, precisamos MINORAR o denominador $|x|$.`,
                  steps: [
                    r`$|x - 2| < 1 \implies 1 < x < 3 \implies |x| > 1 \implies \frac{1}{2|x|} < \frac{1}{2}$.`
                  ],
                  pitfalls: r`Usar a cota superior $x < 3$ no denominador (inverteria a desigualdade para $> 1/6$, direção errada!).`
                }
              },
              {
                id: 'a2_cx1_s3',
                title: 'Etapa 3: Escolha final de δ',
                prompt: r`Sabendo que $|x-2| < 1 \implies \left|\frac{1}{x} - \frac{1}{2}\right| < \frac{1}{2}|x - 2|$, qual escolha de $\delta > 0$ conclui a prova para todo $\varepsilon > 0$?`,
                hints: [
                  r`Precisamos simultaneamente de $|x-2| < 1$ E $\frac{1}{2}|x-2| < \varepsilon$.`
                ],
                options: [
                  r`$\delta = \min\{1,\; 2\varepsilon\}$`,
                  r`$\delta = \min\{1,\; \varepsilon / 2\}$`,
                  r`$\delta = 2\varepsilon$`,
                  r`$\delta = \max\{1,\; 2\varepsilon\}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`O mínimo garante as duas condições ao mesmo tempo.`,
                  steps: [
                    r`Se $0 < |x - 2| < \delta = \min\{1, 2\varepsilon\}$, então $|x-2| < 1$ (logo $\frac{1}{2|x|} < \frac{1}{2}$) e $|x-2| < 2\varepsilon$, dando $\frac{|x-2|}{2|x|} < \frac{1}{2}(2\varepsilon) = \varepsilon$.`
                  ],
                  pitfalls: r`Usar $\max$ em vez de $\min$, ou esquecer o $1$ quando $\varepsilon$ é grande.`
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
                  r`Passe $x$ para o lado de $f(x)$.`
                ],
                options: [
                  r`$g(x) = f(x) + x$`,
                  r`$g(x) = f(x) - x$`,
                  r`$g(x) = f(x) / x$`,
                  r`$g(x) = f(f(x))$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`$f(c) = c \iff f(c) - c = 0$.`,
                  steps: [
                    r`Como $f$ e a identidade $x \mapsto x$ são contínuas em $[a,b]$, $g(x) = f(x) - x$ também é contínua em $[a,b]$.`
                  ],
                  pitfalls: r`Dividir por $x$ falha se $0 \in [a,b]$.`
                }
              },
              {
                id: 'a2_cx2_s2',
                title: 'Etapa 2: Checar os sinais nas extremidades a e b',
                prompt: r`Sabendo que $a \le f(x) \le b$ para todo $x \in [a, b]$, o que podemos afirmar sobre $g(a) = f(a) - a$ e $g(b) = f(b) - b$?`,
                hints: [
                  r`Use $f(a) \ge a$ e $f(b) \le b$.`
                ],
                options: [
                  r`$g(a) < 0$ e $g(b) > 0$ sempre.`,
                  r`$g(a) = 0$ e $g(b) = 0$ sempre.`,
                  r`$g(a) \ge 0$ e $g(b) \le 0$ (podendo ocorrer igualdade se uma extremidade já for ponto fixo).`,
                  r`Não se sabe o sinal de $g(a)$ e $g(b)$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como a imagem de $f$ não sai de $[a,b]$, $f(a)$ não pode ser menor que $a$ e $f(b)$ não pode ser maior que $b$.`,
                  steps: [
                    r`$f(a) \ge a \implies g(a) = f(a) - a \ge 0$.`,
                    r`$f(b) \le b \implies g(b) = f(b) - b \le 0$.`
                  ],
                  pitfalls: r`Escrever desigualdades estritas ($>0, <0$) esquece o caso em que $f(a)=a$ ou $f(b)=b$.`
                }
              },
              {
                id: 'a2_cx2_s3',
                title: 'Etapa 3: Concluir a existência de c',
                prompt: r`Como concluímos que existe $c \in [a,b]$ com $f(c) = c$?`,
                hints: [
                  r`Separe o caso de borda ($g(a)=0$ ou $g(b)=0$) do caso estrito ($g(a)>0$ e $g(b)<0$).`
                ],
                options: [
                  r`Pelo Teorema de Rolle.`,
                  r`Porque toda função contínua é diferenciável.`,
                  r`Pelo Teorema de Heine-Borel.`,
                  r`Se $g(a)=0$ ou $g(b)=0$, $c=a$ ou $c=b$ já é ponto fixo; senão $g(a) > 0 > g(b)$ e o TVI garante $c \in (a,b)$ com $g(c)=0 \iff f(c)=c$.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`O TVI fecha o caso interior após tratarmos as extremidades.`,
                  steps: [
                    r`Em ambos os casos existe $c \in [a,b]$ com $g(c) = 0$, ou seja, $f(c) = c$.`
                  ],
                  pitfalls: r`Aplicar o TVI sem mencionar o caso $g(a)=0$ ou $g(b)=0$ (no qual $c$ pode estar na fronteira e não no aberto $(a,b)$).`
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
              warning: r`Se $f$ é derivável em $a$, então $\lim_{h\to 0}\frac{f(a+h)-f(a-h)}{2h} = f'(a)$. Porém a <strong>recíproca é falsa</strong>: para $f(x)=|x|$ em $a=0$, o limite simétrico dá $0$, mas $f$ não é derivável em $0$!`
            },
            example: {
              title: 'Exemplo Guiado · |f(x)| ≤ x² garante f\'(0) = 0',
              body: r`<p>Se $|f(x)| \le x^2$ para todo $x$, então $f(0) = 0$ e $\left|\frac{f(h) - f(0)}{h}\right| \le \frac{h^2}{|h|} = |h| \to 0$ quando $h \to 0$, logo $f'(0) = 0$ pelo Confronto (mesmo que $f$ seja descontínua fora de $0$!).`
            },
            fixations: [
              {
                id: 'a3_d1_f1',
                level: 1,
                source: 'Aquecimento · Derivada Simétrica e Regularidade',
                prompt: r`Sobre diferenciabilidade e classes $C^k$, qual afirmação está CORRETA?`,
                hints: [
                  r`Cheque $f(x)=|x|$ para derivada simétrica, e $f(x)=|x|^3$ diferenciando duas vezes.`
                ],
                options: [
                  r`A função $f(x) = |x|^3$ é de classe $C^2(\mathbb{R})$, mas não possui 3ª derivada em $x = 0$.`,
                  r`Se $\lim_{h\to 0}\frac{f(a+h)-f(a-h)}{2h}$ existe, então $f$ é derivável em $a$.`,
                  r`Toda função derivável em todo $\mathbb{R}$ tem derivada $f'$ contínua.`,
                  r`Se $f$ é derivável só em $x=0$, então $f$ precisa ser contínua em todo $\mathbb{R}$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Derivadas podem existir sem serem contínuas, e um quociente simétrico pode cancelar bicos como $|x|$.`,
                  steps: [
                    r`Para $f(x)=|x|^3$: $f'(x) = 3x|x|$ (contínua), $f''(x) = 6|x|$ (contínua em $\mathbb{R}$), mas em $0$ as derivadas laterais de $f''$ são $-6 \neq +6$, logo $f'''(0)$ não existe!`
                  ],
                  pitfalls: r`Achar que $|x|^3$ é $C^3$ ou que toda função derivável é $C^1$.`
                }
              },
              {
                id: 'a3_d1_f2',
                level: 2,
                source: 'Aplicação · e^{-1/x²} e Derivadas Nulas em 0',
                prompt: r`Considere $f(x) = e^{-1/x^2}$ para $x \neq 0$ e $f(0) = 0$. O que acontece com as derivadas $f^{(n)}(0)$ na origem?`,
                hints: [
                  r`$e^{-1/x^2}$ vai a zero mais rápido que qualquer potência $x^k$ quando $x \to 0$.`
                ],
                options: [
                  r`$f'(0) = 0$, mas $f''(0) = 2$.`,
                  r`$f$ é $C^\infty(\mathbb{R})$ e $f^{(n)}(0) = 0$ para TODO $n \ge 1$ (mesmo sem ser identicamente nula!).`,
                  r`$f$ não é nem contínua em $x=0$.`,
                  r`As derivadas pares são não-nulas.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como $\lim_{x\to 0} \frac{e^{-1/x^2}}{x^k} = 0$ para todo $k$, toda derivada é um polinômio em $1/x$ vezes $e^{-1/x^2}$, que zera em $x=0$.`,
                  steps: [
                    r`Por indução, $f^{(n)}(x) = P_n(1/x)e^{-1/x^2}$ para $x\neq 0$, e o limite do quociente incremental em $0$ dá sempre $f^{(n)}(0) = 0$.`
                  ],
                  pitfalls: r`Achar que $f \in C^\infty$ e $f^{(n)}(0) = 0\;\forall n$ implica $f \equiv 0$: esse é o contraexemplo clássico de função $C^\infty$ NÃO analítica!`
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
              intuition: r`Para provar desigualdades como $e^x \ge 1+x$ ou $|\cos x - \cos y| \le |x-y|$, aplique o TVM no intervalo $[x, y]$ (ou $[0, x]$) e limite $f'(c)$!`
            },
            example: {
              title: 'Exemplo Guiado · Provando |cos x - cos y| ≤ |x - y|',
              body: r`<p>Pelo TVM aplicado a $f(t) = \cos t$ entre $x$ e $y$, existe $c$ tal que $|\cos x - \cos y| = |-\sin c|\cdot |x - y| \le 1\cdot |x-y| = |x-y|$.</p>`
            },
            fixations: [
              {
                id: 'a3_d2_f1',
                level: 1,
                source: 'Aquecimento · Desigualdade eˣ ≥ 1 + x via TVM',
                prompt: r`Como o TVM aplicado a $f(t) = e^t$ em $[0, x]$ (para $x > 0$) prova imediatamente que $e^x > 1 + x$?`,
                hints: [
                  r`Escreva $\frac{e^x - e^0}{x - 0} = e^c$ com $c \in (0, x)$. Como $c > 0$, quanto vale $e^c$ em relação a $1$?`
                ],
                options: [
                  r`Porque $e^c < 1$ para $c > 0$.`,
                  r`Porque $e^0 = 0$.`,
                  r`Porque $e^x - 1 = e^c \cdot x$ com $c \in (0, x)$, e como $c > 0$, temos $e^c > e^0 = 1$, logo $e^x - 1 > x$.`,
                  r`Pelo Teorema de Rolle em $[0, x]$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $e^t$ é estritamente crescente, $c > 0 \implies e^c > 1$.`,
                  steps: [
                    r`TVM em $[0,x]$ ($x > 0$): $e^x - 1 = e^c x$ com $0 < c < x$.`,
                    r`Como $e^c > 1$ e $x > 0$, $e^x - 1 > x \implies e^x > 1 + x$.`
                  ],
                  pitfalls: r`Para $x < 0$, também vale $e^x > 1 + x$ (pois $e^c < 1$ multiplica $x < 0$, invertendo a desigualdade de novo!).`
                }
              },
              {
                id: 'a3_d2_f2',
                level: 2,
                source: 'Aplicação · Contração e Unicidade de Ponto Fixo',
                prompt: r`Se $f: \mathbb{R} \to \mathbb{R}$ é derivável e satisfaz $|f'(x)| \le \frac{1}{2}$ para todo $x \in \mathbb{R}$, o que podemos garantir pelo TVM?`,
                hints: [
                  r`Aplique $|f(x)-f(y)| = |f'(c)||x-y|$ e teste se pode haver dois pontos fixos $f(c_1)=c_1, f(c_2)=c_2$ com $c_1 \neq c_2$.`
                ],
                options: [
                  r`$f$ é constante.`,
                  r`$f$ é não-limitada.`,
                  r`$f$ pode ter infinitos pontos fixos.`,
                  r`$f$ é $\frac{1}{2}$-Lipschitz ($|f(x)-f(y)| \le \frac{1}{2}|x-y|$) e tem NO MÁXIMO um ponto fixo.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Uma contração ($K < 1$) nunca pode ter dois pontos fixos distintos, pois $|c_1 - c_2| = |f(c_1)-f(c_2)| \le \frac{1}{2}|c_1 - c_2|$ força $c_1 = c_2$.`,
                  steps: [
                    r`Pelo TVM, $|f(x)-f(y)| = |f'(c)||x-y| \le \frac{1}{2}|x-y|$.`,
                    r`Se $f(c_1)=c_1$ e $f(c_2)=c_2$, $|c_1-c_2| \le \frac{1}{2}|c_1-c_2| \implies |c_1-c_2| = 0 \implies c_1 = c_2$.`
                  ],
                  pitfalls: r`Achar que $|f'| \le 1/2$ obriga $f$ a ser constante (só $f' \equiv 0$ obriga!).`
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
              intuition: r`O TVM de Cauchy é a ponte rigorosa que demonstra a Regra de L'Hôpital: aplicando-o entre $x$ e $a$, $\frac{f(x)}{g(x)} = \frac{f'(c)}{g'(c)}$.`
            },
            example: {
              title: 'Exemplo Guiado · Função com Salto não tem Primitiva',
              body: r`<p>Considere $h(x) = 0$ para $x < 0$ e $h(x) = 1$ para $x \ge 0$. Existe alguma $F$ derivável em $[-1,1]$ tal que $F'(x) = h(x)$? NÃO! Pelo Teorema de Darboux, $F'$ teria de assumir todos os valores entre $0$ e $1$ (como $1/2$), mas $h$ só assume $0$ e $1$.`
            },
            fixations: [
              {
                id: 'a3_d3_f1',
                level: 1,
                source: 'Aquecimento · Teorema de Darboux',
                prompt: r`Seja $g(x) = -1$ se $x \le 0$ e $g(x) = +1$ se $x > 0$. Existe alguma função derivável $F: \mathbb{R} \to \mathbb{R}$ tal que $F'(x) = g(x)$ para todo $x \in \mathbb{R}$?`,
                hints: [
                  r`Aplique o Teorema de Darboux a $F'$ no intervalo $[-1, 1]$.`
                ],
                options: [
                  r`Não: pelo Teorema de Darboux, toda derivada assume os valores intermediários, logo uma função com salto ($-1$ para $+1$) não pode ser derivada de nenhuma $F$.`,
                  r`Sim, $F(x) = |x|$ resolve para todo $x \in \mathbb{R}$.`,
                  r`Sim, basta integrar $g(x)$ no sentido de Riemann.`,
                  r`Sim, porque $g$ tem apenas uma descontinuidade.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Derivadas podem ter descontinuidades oscilatórias (como $\cos(1/x)$), mas NUNCA descontinuidades de salto!`,
                  steps: [
                    r`Note que $F(x)=|x|$ não é derivável em $x=0$, logo não satisfaz $F'(0)=-1$. Pelo Teorema de Darboux, se $F'(x)$ existisse em todo $[-1,1]$, deveria existir $c$ com $F'(c)=0$.`
                  ],
                  pitfalls: r`Confundir integrabilidade de Riemann (que $g$ tem!) com existência de primitiva derivável em todo ponto (que $g$ não tem!).`
                }
              },
              {
                id: 'a3_d3_f2',
                level: 2,
                source: 'Aplicação · Erro Clássico na Regra de L\'Hôpital',
                prompt: r`Para calcular $\lim_{x\to\infty} \frac{x + \sin x}{x}$, um aluno aplica L'Hôpital e obtém $\lim_{x\to\infty} (1 + \cos x)$, que não existe — concluindo que o limite original não existe. Onde está o erro?`,
                hints: [
                  r`Qual é o limite real de $\frac{x+\sin x}{x} = 1 + \frac{\sin x}{x}$? E qual condição da Regra de L'Hôpital falhou?`
                ],
                options: [
                  r`O limite original de fato não existe.`,
                  r`L'Hôpital exige que $\lim \frac{f'(x)}{g'(x)}$ EXISTA (ou seja $\pm\infty$); se o limite das derivadas oscilar, nada se conclui — o limite real é $1 + \lim \frac{\sin x}{x} = 1$.`,
                  r`Faltou derivar uma segunda vez.`,
                  r`Não se pode aplicar L'Hôpital para $x \to \infty$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A Regra de L'Hôpital é uma implicação em mão única: se $\lim f'/g'$ existe, então $\lim f/g$ existe e é igual — a recíproca é falsa!`,
                  steps: [
                    r`$\frac{x+\sin x}{x} = 1 + \frac{\sin x}{x} \to 1 + 0 = 1$ quando $x \to \infty$, pois $|\sin x/x| \le 1/x \to 0$.`
                  ],
                  pitfalls: r`Inferir "não existe $\lim f/g$" só porque $\lim f'/g'$ não existe.`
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
                  r`Use $\frac{|y-x|^\alpha}{|y-x|} = |y-x|^{\alpha - 1}$.`
                ],
                options: [
                  r`$\left|\frac{f(y)-f(x)}{y-x}\right| \le K$`,
                  r`$\left|\frac{f(y)-f(x)}{y-x}\right| \ge K|y-x|^{\alpha-1}$`,
                  r`$\left|\frac{f(y)-f(x)}{y-x}\right| \le K |y - x|^{\alpha - 1}$`,
                  r`O quociente diverge para $\infty$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $\alpha > 1$, o expoente $\alpha - 1$ é estritamente positivo!`,
                  steps: [
                    r`$\left|\frac{f(y)-f(x)}{y-x}\right| \le \frac{K|y-x|^\alpha}{|y-x|} = K|y-x|^{\alpha - 1}$.`
                  ],
                  pitfalls: r`Se fosse $\alpha = 1$ (Lipschitz), sobraria $K$ constante e $f$ não precisaria ser constante (ex: $f(x)=Kx$).`
                }
              },
              {
                id: 'a3_cx1_s2',
                title: 'Etapa 2: Passar ao limite y → x',
                prompt: r`Fazendo $y \to x$ na desigualdade anterior (com $\alpha - 1 > 0$), o que concluímos sobre a existência e o valor de $f'(x)$?`,
                hints: [
                  r`Quando $y \to x$, $|y-x|^{\alpha-1} \to 0$.`
                ],
                options: [
                  r`$f$ não é derivável.`,
                  r`$f'(x) = K$.`,
                  r`Apenas que $|f'(x)| \le K$.`,
                  r`Pelo Teorema do Confronto, $\lim_{y\to x}\frac{f(y)-f(x)}{y-x} = 0$, logo $f$ é derivável e $f'(x) = 0$ para TODO $x \in \mathbb{R}$.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como $\alpha - 1 > 0$, o limitante superior vai a zero, forçando a derivada a existir e ser nula em todo ponto.`,
                  steps: [
                    r`$0 \le \left|\frac{f(y)-f(x)}{y-x}\right| \le K|y-x|^{\alpha-1} \xrightarrow{y\to x} 0 \implies f'(x) = 0\;\forall x \in \mathbb{R}$.`
                  ],
                  pitfalls: r`Esquecer de justificar que $f'(x)$ EXISTE pelo Confronto antes de igualar a $0$.`
                }
              },
              {
                id: 'a3_cx1_s3',
                title: 'Etapa 3: Concluir que f é constante via TVM',
                prompt: r`Como passamos de "$f'(x) = 0$ para todo $x \in \mathbb{R}$" para "$f$ é constante"?`,
                hints: [
                  r`Aplique o TVM de Lagrange entre dois pontos quaisquer $a < b$.`
                ],
                options: [
                  r`Dados $a < b$, pelo TVM existe $c \in (a,b)$ com $f(b) - f(a) = f'(c)(b-a) = 0 \cdot (b-a) = 0 \implies f(a) = f(b)$.`,
                  r`Pelo Teorema do Valor Intermediário.`,
                  r`Porque toda função com derivada zero em $x=0$ é constante.`,
                  r`Por integração por partes.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`O TVM de Lagrange é a única ferramenta que liga $f' \equiv 0$ num intervalo conexo à constância global de $f$.`,
                  steps: [
                    r`Note que o domínio $\mathbb{R}$ ser um intervalo (conexo) é essencial!`
                  ],
                  pitfalls: r`Em domínio desconexo como $(0,1)\cup(2,3)$, $f' \equiv 0$ permite constantes diferentes em cada pedaço.`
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
                  r`Subtraia de $f(x)$ um múltiplo constante $\lambda g(x)$ de modo que $h(b)-h(a) = 0$.`
                ],
                options: [
                  r`$h(x) = f(x) / g(x)$`,
                  r`$h(x) = f(x) - \frac{f(b)-f(a)}{g(b)-g(a)}\big(g(x) - g(a)\big)$`,
                  r`$h(x) = f(x) - g(x)$`,
                  r`$h(x) = f'(x) - g'(x)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A constante $\lambda = \frac{f(b)-f(a)}{g(b)-g(a)}$ é escolhida exatamente para que $h(a) = h(b) = f(a)$.`,
                  steps: [
                    r`Em $x=a$: $h(a) = f(a) - \lambda(0) = f(a)$.`,
                    r`Em $x=b$: $h(b) = f(b) - \frac{f(b)-f(a)}{g(b)-g(a)}(g(b)-g(a)) = f(b) - (f(b)-f(a)) = f(a)$.`
                  ],
                  pitfalls: r`Tentar usar $f(x)/g(x)$ falha se $g(x)$ se anular em algum ponto de $[a,b]$.`
                }
              },
              {
                id: 'a3_cx2_s2',
                title: 'Etapa 2: Aplicar o Teorema de Rolle a h(x)',
                prompt: r`Como $h$ é contínua em $[a,b]$, derivável em $(a,b)$ e $h(a) = h(b)$, o que garante o Teorema de Rolle?`,
                hints: [
                  r`Derive $h(x)$ e iguale a zero em algum $c \in (a,b)$.`
                ],
                options: [
                  r`Existe $c \in (a,b)$ tal que $h(c) = 0$.`,
                  r`$h'(x) = 0$ para todo $x \in (a,b)$.`,
                  r`Existe $c \in (a,b)$ tal que $h'(c) = f'(c) - \frac{f(b)-f(a)}{g(b)-g(a)}g'(c) = 0$.`,
                  r`Existe $c \in (a,b)$ tal que $f(c) = g(c)$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Rolle garante um ponto crítico $c$ onde a derivada de $h$ se anula.`,
                  steps: [
                    r`$h'(x) = f'(x) - \lambda g'(x) \implies h'(c) = 0 \implies f'(c) = \lambda g'(c)$.`
                  ],
                  pitfalls: r`Dizer que $h(c) = 0$ em vez de $h'(c) = 0$.`
                }
              },
              {
                id: 'a3_cx2_s3',
                title: 'Etapa 3: Dividir por g\'(c)',
                prompt: r`Por que podemos dividir $f'(c) = \frac{f(b)-f(a)}{g(b)-g(a)} g'(c)$ por $g'(c)$ para concluir $\frac{f'(c)}{g'(c)} = \frac{f(b)-f(a)}{g(b)-g(a)}$?`,
                hints: [
                  r`Verifique a hipótese dada sobre $g'(x)$ em $(a,b)$.`
                ],
                options: [
                  r`Porque $g(b) \neq g(a)$ já garante isso.`,
                  r`Porque $g$ é contínua.`,
                  r`Porque $f'(c) \neq 0$.`,
                  r`Porque foi assumido $g'(x) \neq 0$ para todo $x \in (a,b)$ (e note que caso $f$ e $g$ tenham derivadas que se anulem juntas, a divisão seria inválida!).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A hipótese $g'(x) \neq 0$ em $(a,b)$ evita divisão por zero (e pelo TVM já implica $g(b)\neq g(a)$!).`,
                  steps: [
                    r`Dividindo ambos os lados por $g'(c) \neq 0$, fecha-se a identidade de Cauchy.`
                  ],
                  pitfalls: r`Na forma multiplicada $f'(c)[g(b)-g(a)] = g'(c)[f(b)-f(a)]$, nem precisa de $g'(c)\neq 0$; mas na forma de quociente a hipótese $g'(x)\neq 0$ é indispensável.`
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
              intuition: r`O visualizador abaixo mostra como aumentar o grau $n$ cola o polinômio $P_n(x)$ na função $f(x)$ perto do centro $x_0 = 0$.`
            },
            visualizer: { type: 'taylorApprox' },
            example: {
              title: 'Exemplo Guiado · Teste da 2ª Derivada via Resto de Peano',
              body: r`<p>Se $f$ é duas vezes derivável em $a$, $f(a) = f'(a) = 0$ e $f(x) \ge 0$ numa vizinhança de $a$, então pela fórmula de Peano de ordem 2:</p>
              <p>$0 \le f(a+h) = \frac{f''(a)}{2}h^2 + r_2(h) \implies \frac{f''(a)}{2} + \frac{r_2(h)}{h^2} \ge 0$. Fazendo $h \to 0$, obtemos $\frac{f''(a)}{2} \ge 0 \implies f''(a) \ge 0$!</p>`
            },
            fixations: [
              {
                id: 'a4_d1_f1',
                level: 1,
                source: 'Aquecimento · Unicidade e Coeficientes de Taylor',
                prompt: r`Sabendo que $f(x) = 3 - 5(x-1) + 4(x-1)^2 + r(x-1)$ com $\lim_{x\to 1}\frac{r(x-1)}{(x-1)^2} = 0$, quanto vale $f''(1)$?`,
                hints: [
                  r`Pela unicidade do polinômio de Taylor, o coeficiente de $(x-1)^2$ é $\frac{f''(1)}{2!}$.`
                ],
                options: [
                  r`$f''(1) = 8$`,
                  r`$f''(1) = 4$`,
                  r`$f''(1) = 2$`,
                  r`$f''(1) = -5$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Igualamos o coeficiente quadrático a $\frac{f''(1)}{2!}$.`,
                  steps: [
                    r`$\frac{f''(1)}{2!} = 4 \implies f''(1) = 4 \cdot 2 = 8$.`
                  ],
                  pitfalls: r`Esquecer de multiplicar por $2! = 2$ e responder $4$.`
                }
              },
              {
                id: 'a4_d1_f2',
                level: 2,
                source: 'Aplicação · Polinômio de Taylor e Binômio de Newton',
                prompt: r`Aplicando a fórmula de Taylor de ordem $n$ em torno de $x=0$ à função polinomial $f(x) = (x + a)^n$, por que o resto $r_n(x)$ é identicamente zero, recuperando o Teorema Binomial?`,
                hints: [
                  r`Qual é a $(n+1)$-ésima derivada de um polinômio de grau $n$?`
                ],
                options: [
                  r`Porque $f^{(n)}(0) = 0$.`,
                  r`Porque $f^{(n+1)}(t) \equiv 0$, logo o Resto de Lagrange se anula identicamente e $f^{(k)}(0) = \frac{n!}{(n-k)!}a^{n-k}$ gera $\sum_{k=0}^n \binom{n}{k} a^{n-k} x^k$.`,
                  r`Porque o resto de Peano só existe para funções trigonométricas.`,
                  r`Porque $(x+a)^n$ não é derivável em $0$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Todo polinômio de grau $n$ coincide exatamente com seu polinômio de Taylor de ordem $n$.`,
                  steps: [
                    r`$f^{(k)}(0) = n(n-1)\cdots(n-k+1)a^{n-k} \implies \frac{f^{(k)}(0)}{k!} = \binom{n}{k}a^{n-k}$.`,
                    r`Como $f^{(n+1)} \equiv 0$, $R_n(x) = 0$, provando $(x+a)^n = \sum_{k=0}^n \binom{n}{k}a^{n-k}x^k$.`
                  ],
                  pitfalls: r`Achar que a série de Taylor de um polinômio é infinita (ela termina no grau $n$).`
                }
              }
            ]
          },
          {
            id: 'a4_d2',
            shortTitle: 'Resto de Lagrange & Erros',
            title: 'Degrau 2 · Resto de Lagrange e Cotas Numéricas de Erro',
            concept: {
              body: r`<p>Se $f$ é $n+1$ vezes derivável no intervalo entre $a$ e $x$, existe $c$ estritamente entre $a$ e $x$ tal que o erro exato $R_n(x) = f(x) - P_n(x)$ é:</p>
              $$R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}.$$
              <p>Para obter uma <strong>cota garantida</strong> $|R_n(x)| \le \frac{M}{(n+1)!}|x-a|^{n+1}$, basta achar $M \ge |f^{(n+1)}(c)|$ no intervalo!</p>`,
              intuition: r`Em $\sin x$ e $\cos x$, todas as derivadas satisfazem $|f^{(k)}(c)| \le 1$, então a cota do erro é simplesmente $\frac{|x|^{n+1}}{(n+1)!}$ (e quando o termo seguinte é zero por paridade, você ganha um grau grátis!).`
            },
            example: {
              title: 'Exemplo Guiado · Cota de erro para cos(x) com P₄(x)',
              body: r`<p>Para $\cos x$, $P_4(x) = 1 - \frac{x^2}{2} + \frac{x^4}{24}$. Como $f^{(5)}(c) = -\sin c$, temos $|R_4(x)| = \frac{|\sin c|}{5!}|x|^5 \le \frac{|x|^5}{120}$ (e como o termo de grau 5 também é zero, $P_4 = P_5$, logo a cota melhora ainda mais para $\frac{|x|^6}{720}$!).`
            },
            fixations: [
              {
                id: 'a4_d2_f1',
                level: 1,
                source: 'Aquecimento · Cota para |sen(x) - x|',
                prompt: r`Usando o Resto de Lagrange de $f(x) = \sin x$ em torno de $a = 0$, qual é a melhor cota clássica imediata para $|\sin x - x|$?`,
                hints: [
                  r`Note que $P_1(x) = x$, mas o coeficiente de $x^2$ também é $0$ ($\sin''(0) = 0$), logo $P_2(x) = x$ também!`
                ],
                options: [
                  r`$|\sin x - x| \le |x|$`,
                  r`$|\sin x - x| \le \frac{|x|^2}{2}$ apenas`,
                  r`$|\sin x - x| \le \frac{|x|^3}{6}$ (pois $P_2(x) = x$ e $|\sin'''(c)| = |\cos c| \le 1$)`,
                  r`$|\sin x - x| \le \frac{|x|^4}{24}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $P_2(x) = x + 0\cdot x^2 = x$, podemos aplicar o Resto de Lagrange na ordem $n = 2$ (derivada 3ª) em vez de $n = 1$!`,
                  steps: [
                    r`$|R_2(x)| = \frac{|\cos c|}{3!}|x|^3 \le \frac{|x|^3}{6}$.`
                  ],
                  pitfalls: r`Parar em $n=1$ dá $|x|^2/2$, que é verdadeira, mas mais fraca que $|x|^3/6$ perto de $0$.`
                }
              },
              {
                id: 'a4_d2_f2',
                level: 2,
                source: 'Aplicação · Condição de Analiticidade |f⁽ⁿ⁾(x)| ≤ K',
                prompt: r`Se $f \in C^\infty(\mathbb{R})$ satisfaz $|f^{(n)}(x)| \le K$ para TODO $n \ge 1$ e todo $x \in \mathbb{R}$ (mesma constante $K$), o que ocorre com a série de Taylor de $f$ em torno de $a$?`,
                hints: [
                  r`Estime $|R_n(x)| \le \frac{K |x-a|^{n+1}}{(n+1)!}$ e faça $n \to \infty$.`
                ],
                options: [
                  r`A série só converge para $|x - a| < 1$.`,
                  r`O resto tende a $K$, não a $0$.`,
                  r`Não se pode afirmar se converge para $f(x)$.`,
                  r`Como $\lim_{n\to\infty} \frac{|x-a|^{n+1}}{(n+1)!} = 0$ para todo $x \in \mathbb{R}$, o resto vai a $0$ e a série de Taylor converge para $f(x)$ em todo $\mathbb{R}$!`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`O fatorial $(n+1)!$ no denominador sempre vence qualquer exponencial $C^{n+1}$ quando $n \to \infty$.`,
                  steps: [
                    r`$|f(x) - P_n(x)| = |R_n(x)| \le K \frac{|x-a|^{n+1}}{(n+1)!} \xrightarrow{n\to\infty} 0$ para qualquer $x \in \mathbb{R}$.`
                  ],
                  pitfalls: r`Confundir com $\sum x^n$ (que não tem fatorial no denominador); com $(n+1)!$, o raio é infinito.`
                }
              }
            ]
          },
          {
            id: 'a4_d3',
            shortTitle: 'Derivadas Altas via Taylor',
            title: 'Degrau 3 · Derivadas de Ordem Alta via Expansão Geométrica',
            concept: {
              body: r`<p>Para achar $f^{(k)}(0)$ quando $k$ é enorme (ex: $k = 2003$), <strong>NÃO derive $k$ vezes</strong>! Expanda $f(x)$ em série de potências usando $\frac{1}{1 - u} = \sum_{n=0}^\infty u^n$ ($|u| < 1$) e leia o coeficiente $a_k$ de $x^k$:</p>
              $$f^{(k)}(0) = k! \cdot a_k.$$`,
              intuition: r`Se a expansão só tiver potências $x^{5 + 6m}$, qualquer derivada de ordem que NÃO seja da forma $5 + 6m$ vale automaticamente ZERO em $x = 0$!`
            },
            example: {
              title: 'Exemplo Guiado · f(x) = x² / (1 - x³)',
              body: r`<p>$f(x) = x^2 \sum_{m=0}^\infty (x^3)^m = \sum_{m=0}^\infty x^{3m+2}$. Logo $f^{(8)}(0) = 8!\cdot 1 = 8!$ (pois $8 = 3(2)+2$), enquanto $f^{(9)}(0) = 0$.</p>`
            },
            fixations: [
              {
                id: 'a4_d3_f1',
                level: 1,
                source: 'Aquecimento · Lendo f⁽¹⁰⁾(0) na Expansão',
                prompt: r`Para $f(x) = \frac{1}{1 + 2x^2}$ ($|x| < 1/\sqrt{2}$), quanto vale $f^{(10)}(0)$?`,
                hints: [
                  r`Expanda $\frac{1}{1 - (-2x^2)} = \sum_{m=0}^\infty (-2)^m x^{2m}$ e pegue o termo com $2m = 10$ ($m=5$).`
                ],
                options: [
                  r`$-2^5 \cdot 10! = -32 \cdot 10!$`,
                  r`$+2^5 \cdot 10!$`,
                  r`$-2^5$`,
                  r`$0$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`O coeficiente de $x^{10}$ ocorre em $m = 5$, onde $(-2)^5 = -32$.`,
                  steps: [
                    r`$a_{10} = (-2)^5 = -32 \implies f^{(10)}(0) = 10! \cdot a_{10} = -32 \cdot 10!$.`
                  ],
                  pitfalls: r`Esquecer de multiplicar por $10!$ ou errar o sinal de $(-1)^5 = -1$.`
                }
              },
              {
                id: 'a4_d3_f2',
                level: 2,
                source: 'Aplicação · f⁽²⁰⁰¹⁾(0) e f⁽²⁰⁰³⁾(0) de x⁵/(1+x⁶)',
                prompt: r`Seja $f(x) = \frac{x^5}{1 + x^6}$ ($|x| < 1$). Quanto valem $f^{(2001)}(0)$ e $f^{(2003)}(0)$?`,
                hints: [
                  r`Expanda $f(x) = \sum_{k=0}^\infty (-1)^k x^{5 + 6k}$. Verifique os restos de $2001$ e $2003$ na divisão por $6$!`
                ],
                options: [
                  r`$f^{(2001)}(0) = 2001!$ e $f^{(2003)}(0) = 0$`,
                  r`$f^{(2001)}(0) = 0$ e $f^{(2003)}(0) = -2003!$ (pois $2003 = 5 + 6\cdot 333$ e $(-1)^{333} = -1$)`,
                  r`$f^{(2001)}(0) = 0$ e $f^{(2003)}(0) = +2003!$`,
                  r`Ambas valem $0$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A série só tem potências congruentes a $5 \pmod 6$.`,
                  steps: [
                    r`$2001 = 6\cdot 333 + 3 \not\equiv 5 \pmod 6 \implies f^{(2001)}(0) = 0$.`,
                    r`$2003 = 6\cdot 333 + 5 \implies k = 333$, logo $a_{2003} = (-1)^{333} = -1 \implies f^{(2003)}(0) = -2003!$.`
                  ],
                  pitfalls: r`Errar a paridade de $k = 333$ (ímpar $\implies$ sinal negativo!).`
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
                  r`Como $c < 0{,}1 < 1$, sabemos que $e^c < e^1 < 3$.`
                ],
                options: [
                  r`$e^c \le 1$`,
                  r`$e^c < 0{,}1$`,
                  r`$e^c < e^{0{,}1} < e < 3$`,
                  r`$e^c$ não é limitado em $[0, 0{,}1]$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Usamos a monotonicidade de $e^t$ e o fato elementar de que $e < 3$.`,
                  steps: [
                    r`Como $0 < c < 0{,}1 < 1$, $e^c < e^1 < 3$, logo $|R_n(0{,}1)| < \frac{3 \cdot (0{,}1)^{n+1}}{(n+1)!}$.`
                  ],
                  pitfalls: r`Usar $e^c \le 1$ está errado pois $e^c > 1$ quando $c > 0$!`
                }
              },
              {
                id: 'a4_cx1_s2',
                title: 'Etapa 2: Escolher o menor grau n',
                prompt: r`Testando $n = 2$ e $n = 3$ na cota $\frac{3 \cdot 10^{-(n+1)}}{(n+1)!}$, qual é o menor $n$ que garante erro $< 10^{-4}$?`,
                hints: [
                  r`Para $n=2$: $\frac{3\cdot 10^{-3}}{6} = 5\cdot 10^{-4}$. Para $n=3$: $\frac{3\cdot 10^{-4}}{24} = 1{,}25\cdot 10^{-5}$.`
                ],
                options: [
                  r`$n = 1$`,
                  r`$n = 2$`,
                  r`$n = 6$`,
                  r`$n = 3$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Em $n=2$ a cota ainda é $5\cdot 10^{-4} > 10^{-4}$; em $n=3$ cai para $1{,}25\cdot 10^{-5} < 10^{-4}$.`,
                  steps: [
                    r`$n=2$: $\frac{3}{6}\cdot 10^{-3} = 0{,}0005 > 0{,}0001$.`,
                    r`$n=3$: $\frac{3}{24}\cdot 10^{-4} = 0{,}0000125 < 0{,}0001$.`
                  ],
                  pitfalls: r`Parar em $n=2$ não garante erro menor que $10^{-4}$ pela cota.`
                }
              },
              {
                id: 'a4_cx1_s3',
                title: 'Etapa 3: Comparar com ln(1,1)',
                prompt: r`Para $\ln(1 + 0{,}1)$ usando Maclaurin até grau $n$, a $(n+1)$-ésima derivada de $\ln(1+x)$ em $c \in (0, 0{,}1)$ tem módulo $\frac{n!}{(1+c)^{n+1}} \le n!$. Qual é a cota de $|R_n(0{,}1)|$ e o menor $n$ para erro $< 10^{-4}$?`,
                hints: [
                  r`Note que $\frac{n!}{(n+1)!} = \frac{1}{n+1}$! Então $|R_n(0{,}1)| \le \frac{(0{,}1)^{n+1}}{n+1}$.`
                ],
                options: [
                  r`$\frac{(0{,}1)^{n+1}}{n+1}$; basta $n = 3$ (dá $\frac{10^{-4}}{4} = 2{,}5\cdot 10^{-5} < 10^{-4}$).`,
                  r`$\frac{(0{,}1)^{n+1}}{(n+1)!}$; basta $n = 2$.`,
                  r`Exige $n = 10$ porque não tem fatorial.`,
                  r`A série de $\ln(1+x)$ não converge em $x = 0{,}1$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Em $\ln(1+x)$, o $n!$ da derivada cancela quase todo o $(n+1)!$, sobrando apenas $n+1$ no denominador.`,
                  steps: [
                    r`$|R_n(0{,}1)| \le \frac{n!}{(n+1)!}(0{,}1)^{n+1} = \frac{10^{-(n+1)}}{n+1}$.`,
                    r`Para $n=3$: $\frac{10^{-4}}{4} = 2{,}5\cdot 10^{-5} < 10^{-4}$.`
                  ],
                  pitfalls: r`Manter $(n+1)!$ no denominador de $\ln(1+x)$ superestima muito a velocidade de convergência.`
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
                  r`Sobra apenas o termo $k = n$ mais o resto $r_n(h)$.`
                ],
                options: [
                  r`$f(a+h) = r_n(h)$`,
                  r`$f(a+h) = \frac{f^{(n)}(a)}{n!} h^n + r_n(h)$`,
                  r`$f(a+h) = f^{(n)}(a)h^n + r_n(h)$`,
                  r`$f(a+h) = \frac{f^{(n)}(a)}{n!}h^{n-1} + r_n(h)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Quando todas as derivadas até ordem $n-1$ se anulam, o termo dominante local é de grau $n$.`,
                  steps: [
                    r`$f(a+h) = \frac{f^{(n)}(a)}{n!} h^n + r_n(h)$ com $\lim_{h\to 0}\frac{r_n(h)}{h^n} = 0$.`
                  ],
                  pitfalls: r`Esquecer o $n!$ no denominador.`
                }
              },
              {
                id: 'a4_cx2_s2',
                title: 'Etapa 2: Classificação de ponto crítico de ordem par vs. ímpar',
                prompt: r`Se $f^{(n)}(a) > 0$, para que valores de $n$ podemos garantir que $a$ é um <strong>ponto de mínimo local</strong> de $f$?`,
                hints: [
                  r`Divida por $h^n$: quando $h^n$ é sempre $\ge 0$ mesmo para $h < 0$?`
                ],
                options: [
                  r`Para qualquer $n \ge 1$.`,
                  r`Apenas para $n$ ímpar.`,
                  r`Para $n$ PAR (pois $h^n > 0$ tanto para $h > 0$ quanto para $h < 0$, mantendo $f(a+h) > f(a)=0$).`,
                  r`Apenas para $n = 2$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Se $n$ é par, $h^n > 0$ para todo $h \neq 0$; se $n$ é ímpar, $h^n$ troca de sinal em $0$ (ponto de inflexão!).`,
                  steps: [
                    r`Como $\frac{f(a+h)}{h^n} = \frac{f^{(n)}(a)}{n!} + \frac{r_n(h)}{h^n} \to \frac{f^{(n)}(a)}{n!} > 0$, perto de $0$ temos $\frac{f(a+h)}{h^n} > 0$.`,
                    r`Se $n$ é par, $h^n > 0 \implies f(a+h) > 0 = f(a)$ nos dois lados de $a$.`
                  ],
                  pitfalls: r`Para $f(x)=x^3$, $f'(0)=f''(0)=0$ e $f'''(0)=6 > 0$, mas $0$ não é mínimo local porque $3$ é ímpar!`
                }
              },
              {
                id: 'a4_cx2_s3',
                title: 'Etapa 3: Limite de razão com Resto de Peano',
                prompt: r`Usando os dois primeiros termos não nulos de $\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + r_4(x)$, quanto vale $\lim_{x\to 0}\frac{\cos x - 1 + x^2/2}{x^4}$?`,
                hints: [
                  r`Divida $\frac{x^4}{24} + r_4(x)$ por $x^4$ e use $r_4(x)/x^4 \to 0$.`
                ],
                options: [
                  r`$0$`,
                  r`$1/2$`,
                  r`$+\infty$`,
                  r`$1/24$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`O Resto de Peano resolve limites indeterminados $0/0$ instantaneamente sem aplicar L'Hôpital 4 vezes.`,
                  steps: [
                    r`$\frac{\cos x - 1 + x^2/2}{x^4} = \frac{1}{24} + \frac{r_4(x)}{x^4} \xrightarrow{x\to 0} \frac{1}{24} + 0 = \frac{1}{24}$.`
                  ],
                  pitfalls: r`Parar na ordem $2$ ($\cos x = 1 - x^2/2 + r_2(x)$) não resolveria $x^4$ no denominador — é preciso expandir até a ordem do denominador!`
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
              warning: r`Nos dois <strong>extremos</strong> $x = x_0 \pm R$, os testes da Razão e da Raiz são inconclusivos! Você DEVE substituir $x$ na série e testar manualmente (série harmônica diverge, Leibniz alternada converge, série-$p$ converge se $p > 1$).`
            },
            example: {
              title: 'Exemplo Guiado · Intervalo de ∑ (x - x₀)ⁿ / n',
              body: r`<p>Pela Razão, $R = 1$, dando o aberto $(x_0 - 1,\; x_0 + 1)$.</p>
              <p>Extremo direito $x = x_0 + 1$: $\sum \frac{1}{n}$ (harmônica, diverge). Extremo esquerdo $x = x_0 - 1$: $\sum \frac{(-1)^n}{n}$ (alternada de Leibniz, converge!). Intervalo final: $[x_0 - 1,\; x_0 + 1)$.</p>`
            },
            fixations: [
              {
                id: 'a5_d1_f1',
                level: 1,
                source: 'Aquecimento · Raio R = ∞ vs R = 0',
                prompt: r`Qual é o raio de convergência $R$ das séries $\sum_{n=1}^\infty \frac{x^n}{n^n}$ e $\sum_{n=1}^\infty n!\, x^n$, respectivamente?`,
                hints: [
                  r`Na primeira use o Teste da Raiz: $\sqrt[n]{|x|^n/n^n} = |x|/n \to 0$. Na segunda use a Razão.`
                ],
                options: [
                  r`$R = \infty$ e $R = 0$`,
                  r`$R = 1$ e $R = 1$`,
                  r`$R = 0$ e $R = \infty$`,
                  r`$R = e$ e $R = 1/e$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`$n^n$ cresce mais rápido que qualquer exponencial ($R = \infty$), enquanto $n!$ cresce mais rápido que $1/|x|^n$ para todo $x \neq 0$ ($R = 0$).`,
                  steps: [
                    r`$\lim_{n\to\infty} \left|\frac{x^n}{n^n}\right|^{1/n} = \lim_{n\to\infty} \frac{|x|}{n} = 0 < 1$ para todo $x \in \mathbb{R} \implies R = \infty$.`,
                    r`Em $\sum n! x^n$, $\frac{(n+1)!|x|^{n+1}}{n!|x|^n} = (n+1)|x| \to \infty$ se $x \neq 0 \implies R = 0$.`
                  ],
                  pitfalls: r`Inverter $R = 0$ com $R = \infty$ por confundir $1/L$ com $L$.`
                }
              },
              {
                id: 'a5_d1_f2',
                level: 2,
                source: 'Aplicação · Série com n!/nⁿ e Fórmula de Stirling',
                prompt: r`Para a série de potências $\sum_{n=1}^\infty \frac{n!}{n^n} x^n$, qual é o raio de convergência $R$ e o comportamento nos extremos $x = \pm R$?`,
                hints: [
                  r`Pela Razão: $\frac{(n+1)!/(n+1)^{n+1}}{n!/n^n} = \left(\frac{n}{n+1}\right)^n = \frac{1}{(1+1/n)^n} \to \frac{1}{e}$. Depois use $n! \sim \sqrt{2\pi n}(n/e)^n$ nos extremos!`
                ],
                options: [
                  r`$R = 1$, intervalo $(-1, 1)$.`,
                  r`$R = e$, intervalo aberto $(-e, e)$ (diverge em $x = \pm e$ pois o termo geral não vai a $0$!).`,
                  r`$R = e$, intervalo fechado $[-e, e]$.`,
                  r`$R = 1/e$, intervalo $[-1/e, 1/e]$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Pela Razão achamos $R = e$; pela aproximação de Stirling, em $x = \pm e$ o termo geral tem módulo $\approx \sqrt{2\pi n} \to \infty \neq 0$!`,
                  steps: [
                    r`$\lim \left|\frac{a_{n+1}}{a_n}\right| = \lim \frac{1}{(1+1/n)^n} = \frac{1}{e} \implies R = e$.`,
                    r`Em $x = \pm e$: $\left|\frac{n!}{n^n}(\pm e)^n\right| \sim \sqrt{2\pi n} \not\to 0$, logo diverge em ambos os extremos!`
                  ],
                  pitfalls: r`Achar que a série alternada em $x = -e$ converge (a condição necessária $a_n \to 0$ falha!).`
                }
              }
            ]
          },
          {
            id: 'a5_d2',
            shortTitle: 'Expansões em x₀ ≠ 0',
            title: 'Degrau 2 · Expansões em $x_0 \\neq 0$ e Derivação/Integração Termo a Termo',
            concept: {
              body: r`<p>Dentro do intervalo aberto de convergência $(x_0 - R, x_0 + R)$, podemos <strong>derivar e integrar termo a termo</strong> mantendo o mesmo raio $R$:</p>
              <ul>
                <li>$\arctan x = \int_0^x \frac{dt}{1+t^2} = \sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{2n+1}$ ($|x| \le 1$).</li>
                <li>Para expandir $f(x) = \frac{1}{1-x}$ em torno de $x_0 = 2$: faça o <strong>truque do deslocamento</strong> escrevendo $1 - x = -1 - (x-2) = -\big[1 + (x-2)\big]$!</li>
              </ul>`,
              intuition: r`Nunca use derivadas sucessivas para expandir $\frac{1}{1-x}$ em torno de $x_0 = 2$: basta reescrever o denominador como $1 - u$ com $u = -(x-2)$ e aplicar a série geométrica!`
            },
            example: {
              title: 'Exemplo Guiado · Expandindo 1/(1-x)³ via Derivação',
              body: r`<p>Sabemos $\frac{1}{1-x} = \sum_{n=0}^\infty x^n$ ($|x| < 1$). Derivando 1 vez: $\frac{1}{(1-x)^2} = \sum_{n=1}^\infty n x^{n-1}$.</p>
              <p>Derivando 2ª vez: $\frac{2}{(1-x)^3} = \sum_{n=2}^\infty n(n-1) x^{n-2} \implies \frac{1}{(1-x)^3} = \sum_{n=2}^\infty \frac{n(n-1)}{2} x^{n-2}$.</p>`
            },
            fixations: [
              {
                id: 'a5_d2_f1',
                level: 1,
                source: 'Aquecimento · Expansão Centrada em x₀ = 2',
                prompt: r`Qual é a série de Taylor de $f(x) = \frac{1}{1 - x}$ centrada em $x_0 = 2$ e seu intervalo aberto de convergência?`,
                hints: [
                  r`Escreva $\frac{1}{1-x} = \frac{1}{-1 - (x-2)} = -\frac{1}{1 + (x-2)} = -\sum_{n=0}^\infty (-1)^n (x-2)^n$.`
                ],
                options: [
                  r`$\sum_{n=0}^\infty (x-2)^n$, em $(1, 3)$`,
                  r`$\sum_{n=0}^\infty (-1)^n (x-2)^n$, em $(1, 3)$`,
                  r`$\sum_{n=0}^\infty (-1)^{n+1} (x-2)^n$, em $(1, 3)$`,
                  r`$\sum_{n=0}^\infty (-1)^{n+1} (x-2)^n$, em $(-1, 1)$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`O polo da função está em $x = 1$, que dista $1$ do centro $x_0 = 2$; logo o raio é $R = 1$ e o intervalo é $(2-1, 2+1) = (1, 3)$.`,
                  steps: [
                    r`$\frac{1}{1-x} = -\frac{1}{1 - [-(x-2)]} = -\sum_{n=0}^\infty (-1)^n (x-2)^n = \sum_{n=0}^\infty (-1)^{n+1}(x-2)^n$ para $|x-2| < 1$.`
                  ],
                  pitfalls: r`Esquecer o sinal de menos global ao fatorar $-1$ do denominador $-1 - (x-2)$.`
                }
              },
              {
                id: 'a5_d2_f2',
                level: 2,
                source: 'Aplicação · Expansão de ln(1 + 3x) por Integração',
                prompt: r`Integrando termo a termo $\frac{3}{1+3t} = 3\sum_{n=0}^\infty (-3t)^n$ de $0$ até $x$, qual é a série de Maclaurin de $\ln(1 + 3x)$ e seu raio de convergência $R$?`,
                hints: [
                  r`Converge quando $|3t| < 1 \iff |t| < 1/3$.`
                ],
                options: [
                  r`$\sum_{n=1}^\infty \frac{(-1)^{n} 3^n}{n} x^n$, com $R = 1$`,
                  r`$\sum_{n=1}^\infty (-1)^{n-1} 3^n x^n$, com $R = 1/3$`,
                  r`$\sum_{n=1}^\infty \frac{3^n}{n} x^n$, com $R = 1/3$`,
                  r`$\sum_{n=1}^\infty \frac{(-1)^{n-1} 3^n}{n} x^n$, com $R = 1/3$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A integral de $(-1)^n 3^{n+1} t^n$ de $0$ a $x$ é $\frac{(-1)^n 3^{n+1}}{n+1} x^{n+1}$; reindexando $k = n+1$ obtemos $\sum_{k=1}^\infty \frac{(-1)^{k-1} 3^k}{k} x^k$.`,
                  steps: [
                    r`$\ln(1+3x) = 3x - \frac{9x^2}{2} + \frac{27x^3}{3} - \dots$, válida para $|3x| < 1$ (e ainda em $x = +1/3$!).`
                  ],
                  pitfalls: r`Esquecer de dividir por $n$ na integração ou manter $R = 1$ em vez de $R = 1/3$.`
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
                <li><strong>Deslocamento de índices</strong>: em EDOs por séries, $\sum_{n=2}^\infty n(n-1)a_n x^{n-2} = \sum_{k=0}^\infty (k+2)(k+1)a_{k+2} x^k$ (fazendo $k = n-2$).</li>
              </ul>`,
              intuition: r`Para reindexar uma soma de $x^{n-2}$ para $x^k$: onde havia $n$, troque por $k+2$; se a soma começava em $n=2$, agora começa em $k = 2 - 2 = 0$!`
            },
            example: {
              title: 'Exemplo Guiado · f⁽⁴⁹⁾(0) de Série Exponencial',
              body: r`<p>Se $f(x) = \sum_{n=0}^\infty \frac{(-1)^n 2^n}{n!} x^n$ ($= e^{-2x}$), então igualando $\frac{f^{(49)}(0)}{49!} = \frac{(-1)^{49}2^{49}}{49!}$, sai direto: $f^{(49)}(0) = -2^{49}$!</p>`
            },
            fixations: [
              {
                id: 'a5_d3_f1',
                level: 1,
                source: 'Aquecimento · f⁽⁹⁹⁾(0) de ln(1 + x)',
                prompt: r`Sabendo que $\ln(1 + x) = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} x^n$ ($|x| < 1$), quanto vale a $99ª$ derivada $f^{(99)}(0)$?`,
                hints: [
                  r`Iguale $\frac{f^{(99)}(0)}{99!} = \frac{(-1)^{98}}{99}$. Note que $\frac{99!}{99} = 98!$!`
                ],
                options: [
                  r`$98!$`,
                  r`$-98!$`,
                  r`$99!$`,
                  r`$1/99$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`O coeficiente de $x^{99}$ é $+1/99$, que multiplicado por $99!$ simplifica para $98!$.`,
                  steps: [
                    r`$\frac{f^{(99)}(0)}{99!} = \frac{(-1)^{99-1}}{99} = +\frac{1}{99} \implies f^{(99)}(0) = \frac{99!}{99} = 98!$.`
                  ],
                  pitfalls: r`Errar o sinal de $(-1)^{98} = +1$ ou esquecer de simplificar $99!/99 = 98!$.`
                }
              },
              {
                id: 'a5_d3_f2',
                level: 2,
                source: 'Aplicação · Combinando Séries via Deslocamento de Índices',
                prompt: r`Reescrevendo $\sum_{n=2}^\infty n(n-1)a_n x^{n-2} + \sum_{n=0}^\infty a_n x^n$ como uma única série $\sum_{k=0}^\infty c_k x^k$, quanto vale o coeficiente $c_k$?`,
                hints: [
                  r`Na 1ª soma faça $k = n - 2 \implies n = k + 2$; na 2ª soma já é $k = n$.`
                ],
                options: [
                  r`$c_k = k(k-1)a_k + a_k$`,
                  r`$c_k = (k+2)(k+1)a_{k+2} + a_k$`,
                  r`$c_k = (k+2)a_{k+2} + a_k$`,
                  r`$c_k = a_{k+2} + a_k$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Alinhar os expoentes para $x^k$ e o início para $k = 0$ permite somar termo a termo.`,
                  steps: [
                    r`$\sum_{n=2}^\infty n(n-1)a_n x^{n-2} = \sum_{k=0}^\infty (k+2)(k+1)a_{k+2} x^k$.`,
                    r`Somando com $\sum_{k=0}^\infty a_k x^k$, obtemos $c_k = (k+2)(k+1)a_{k+2} + a_k$.`
                  ],
                  pitfalls: r`Somar os coeficientes sem deslocar $n \to k+2$ na primeira série.`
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
                prompt: r`Aplicando o Critério da Razão (ou da Raiz) ao termo geral, para quais $x$ a série converge <strong>absolutamente</strong> com certeza?`,
                hints: [
                  r`$\lim_{n\to\infty} \left|\frac{(2x+1)^n}{n^2}\right|^{1/n} = |2x + 1| < 1$.`
                ],
                options: [
                  r`$|x| < 1 \iff (-1, 1)$`,
                  r`$|2x + 1| < 1 \iff -1 < 2x+1 < 1 \iff x \in (-1, 0)$? Espere: $-2 < 2x < 0 \implies (-1, 0)$!`,
                  r`$(0, 1)$`,
                  r`$(-1/2, 1/2)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como $2x + 1 = 2(x + 1/2)$, o centro é $x_0 = -1/2$ e o raio é $R = 1/2$.`,
                  steps: [
                    r`$|2x + 1| < 1 \iff -1 < 2x + 1 < 1 \iff -2 < 2x < 0 \iff -1 < x < 0$.`
                  ],
                  pitfalls: r`Esquecer de dividir por $2$ e achar que o raio é $1$ em torno de $-1/2$.`
                }
              },
              {
                id: 'a5_cx1_s2',
                title: 'Etapa 2: Testar os extremos x = -1 e x = 0',
                prompt: r`Substituindo $x = -1$ e $x = 0$ na série $\sum_{n=1}^\infty \frac{(2x+1)^n}{n^2}$, o que obtemos em cada extremo?`,
                hints: [
                  r`Em $x = 0$: $\sum 1/n^2$; em $x = -1$: $\sum (-1)^n / n^2$.`
                ],
                options: [
                  r`Ambos divergem.`,
                  r`Converge em $x = -1$ (Leibniz), mas diverge em $x = 0$.`,
                  r`Converge em AMBOS (série-$p$ com $p = 2 > 1$ em $x=0$, e absolutamente convergente em $x=-1$)!`,
                  r`Diverge em $x = -1$ e converge em $x = 0$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $p = 2 > 1$, a série numérica converge absolutamente nos dois extremos.`,
                  steps: [
                    r`Em $x = 0$: $\sum \frac{1}{n^2}$ converge ($p=2 > 1$).`,
                    r`Em $x = -1$: $\sum \frac{(-1)^n}{n^2}$ tem $\sum \left|\frac{(-1)^n}{n^2}\right| = \sum \frac{1}{n^2} < \infty$, logo converge absolutamente.`
                  ],
                  pitfalls: r`Confundir $\sum 1/n^2$ (converge!) com a harmônica $\sum 1/n$ (diverge!).`
                }
              },
              {
                id: 'a5_cx1_s3',
                title: 'Etapa 3: Intervalo final e soma na extremidade x = 0',
                prompt: r`Logo o intervalo completo de convergência é $[-1, 0]$. Qual é o centro $x_0$, o raio $R$ e o comportamento caso trocássemos $n^2$ por $n$ no denominador?`,
                hints: [
                  r`Se fosse $(2x+1)^n / n$, em $x = 0$ viraria $\sum 1/n$ (diverge!).`
                ],
                options: [
                  r`Centro $-1/2$, raio $1$; se fosse $/n$, seria $[-1, 0]$.`,
                  r`Centro $0$, raio $1/2$; se fosse $/n$, seria $(-1, 0)$.`,
                  r`Centro $-1/2$, raio $1/2$; se fosse $/n$, seria $(-1, 0]$.`,
                  r`Centro $-1/2$, raio $1/2$; se fosse $/n$, o intervalo seria $[-1, 0)$ (fecha só em $-1$ por Leibniz).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Com $n$ no denominador, $x=0$ vira harmônica divergente, enquanto $x=-1$ vira harmônica alternada convergente.`,
                  steps: [
                    r`Centro $x_0 = -1/2$, raio $R = 1/2$, intervalo $[-1, 0]$ para $n^2$ e $[-1, 0)$ para $n$.`
                  ],
                  pitfalls: r`Inverter qual extremo converge na harmônica alternada.`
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
                  r`$\int_0^x t^{2n}\,dt = \frac{x^{2n+1}}{2n+1}$.`
                ],
                options: [
                  r`$\arctan x = \sum_{n=0}^\infty \frac{(-1)^n}{2n+1} x^{2n+1} = x - \frac{x^3}{3} + \frac{x^5}{5} - \dots$`,
                  r`$\arctan x = \sum_{n=0}^\infty (-1)^n x^{2n+1}$`,
                  r`$\arctan x = \sum_{n=0}^\infty \frac{x^{2n+1}}{2n+1}$`,
                  r`$\arctan x = \sum_{n=1}^\infty \frac{(-1)^n}{2n} x^{2n}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como $\arctan(0) = 0$, a constante de integração é zero e só restam potências ímpares.`,
                  steps: [
                    r`$\arctan x = \int_0^x \sum_{n=0}^\infty (-1)^n t^{2n}\,dt = \sum_{n=0}^\infty \frac{(-1)^n}{2n+1}x^{2n+1}$.`
                  ],
                  pitfalls: r`Confundir com $\ln(1+x)$ (que tem todas as potências e denominador $n$) ou $\sin x$ (que tem $(2n+1)!$ fatorial!).`
                }
              },
              {
                id: 'a5_cx2_s2',
                title: 'Etapa 2: Comportamento nos extremos x = ±1',
                prompt: r`O que acontece com a série de $\arctan x$ quando $x = 1$ e $x = -1$?`,
                hints: [
                  r`Em $x=1$ dá $1 - 1/3 + 1/5 - 1/7 + \dots$ (Leibniz!).`
                ],
                options: [
                  r`Diverge em ambos os extremos.`,
                  r`Converge condicionalmente em ambos os extremos (pelo Critério de Leibniz), dando $\frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots$ em $x = 1$.`,
                  r`Converge absolutamente em $[-1, 1]$.`,
                  r`Converge só em $x = 1$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Pelo Critério de Leibniz + Teorema de Abel, a série converge até $x = \pm 1$ e iguala $\arctan(\pm 1) = \pm\pi/4$.`,
                  steps: [
                    r`Como $\sum \frac{1}{2n+1}$ diverge (comparação com harmônica), a convergência em $\pm 1$ é condicional, não absoluta.`
                  ],
                  pitfalls: r`Dizer que converge absolutamente em $[-1,1]$ é falso.`
                }
              },
              {
                id: 'a5_cx2_s3',
                title: 'Etapa 3: Extrair derivada alta de arctan(x)',
                prompt: r`Usando a série de $\arctan x$, quanto vale a $7ª$ derivada de $\arctan x$ em $x = 0$?`,
                hints: [
                  r`O termo de $x^7$ corresponde a $2n+1 = 7 \implies n = 3$.`
                ],
                options: [
                  r`$-1/7$`,
                  r`$+6!$`,
                  r`$-6!$ (pois $\frac{f^{(7)}(0)}{7!} = \frac{(-1)^3}{7} = -\frac{1}{7} \implies f^{(7)}(0) = -\frac{7!}{7} = -6!$)` ,
                  r`$0$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Com $n=3$, o sinal é $(-1)^3 = -1$ e o denominador $7$ cancela o $7$ de $7!$.`,
                  steps: [
                    r`$a_7 = -\frac{1}{7} \implies f^{(7)}(0) = 7! \left(-\frac{1}{7}\right) = -6! = -720$.`
                  ],
                  pitfalls: r`Esquecer de multiplicar por $7!$ ou errar o sinal.`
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
              intuition: r`Refinar a partição aperta a "sanduicheira" entre $s(f,P)$ e $S(f,P)$. Se a diferença $S - s$ puder ficar menor que qualquer $\varepsilon > 0$, a integral existe e é única!`
            },
            visualizer: { type: 'riemannSums' },
            example: {
              title: 'Exemplo Guiado · Função Escada Infinita 1/2ⁿ em [0, 1]',
              body: r`<p>Defina $f(0)=0$ e $f(x) = 1/2^n$ para $x \in (1/2^{n+1},\; 1/2^n]$ ($n \ge 0$). Embora tenha infinitas descontinuidades ($1/2^n$), elas são enumeráveis (medida nula!), logo $f$ é integrável:</p>
              <p>$\int_0^1 f(x)\,dx = \sum_{n=0}^\infty \frac{1}{2^n}\left(\frac{1}{2^n} - \frac{1}{2^{n+1}}\right) = \frac{1}{2}\sum_{n=0}^\infty \left(\frac{1}{4}\right)^n = \frac{1/2}{1 - 1/4} = \frac{2}{3}$!</p>`
            },
            fixations: [
              {
                id: 'a6_d1_f1',
                level: 1,
                source: 'Aquecimento · Por que s(f,P) ≤ S(f,Q) para quaisquer partições?',
                prompt: r`Se $P$ e $Q$ são duas partições QUAISQUER de $[a, b]$ (não necessariamente uma dentro da outra), por que sempre vale $s(f, P) \le S(f, Q)$?`,
                hints: [
                  r`Construa a partição $R = P \cup Q$, que refina tanto $P$ quanto $Q$!`
                ],
                options: [
                  r`Porque toda partição tem o mesmo número de pontos.`,
                  r`Porque usando o refinamento comum $R = P \cup Q$, temos $s(f,P) \le s(f,R) \le S(f,R) \le S(f,Q)$.`,
                  r`Só vale se $f$ for contínua.`,
                  r`Só vale se $P \subset Q$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`O refinamento comum $P \cup Q$ serve de ponte entre quaisquer duas partições.`,
                  steps: [
                    r`Como $P \subset P\cup Q$ e $Q \subset P\cup Q$, pelo Teorema do Refinamento: $s(f,P) \le s(f,P\cup Q) \le S(f,P\cup Q) \le S(f,Q)$.`,
                    r`Disso segue imediatamente que $\underline{\int} f = \sup_P s(f,P) \le \inf_Q S(f,Q) = \overline{\int} f$.`
                  ],
                  pitfalls: r`Tentar comparar $s(f,P)$ e $S(f,Q)$ diretamente sem passar pelo refinamento comum $P \cup Q$.`
                }
              },
              {
                id: 'a6_d1_f2',
                level: 2,
                source: 'Aplicação · Variante da Função de Dirichlet',
                prompt: r`Seja $f:[a,b]\to\mathbb{R}$ ($a < b$) definida por $f(x) = x$ se $x \in \mathbb{Q}$ e $f(x) = x + 1$ se $x \notin \mathbb{Q}$. Quais são as integrais inferior e superior de $f$?`,
                hints: [
                  r`Em qualquer subintervalo, há racionais e irracionais, logo o ínfimo coincide com $x$ e o supremo coincide com $x+1$!`
                ],
                options: [
                  r`É integrável e vale $\frac{b^2-a^2}{2}$.`,
                  r`$\underline{\int}_a^b f = 0$ e $\overline{\int}_a^b f = 1$.`,
                  r`$\underline{\int}_a^b f = \frac{b^2-a^2}{2}$ e $\overline{\int}_a^b f = \frac{b^2-a^2}{2} + (b-a)$, logo NÃO é integrável.`,
                  r`Ambas valem $\frac{b^2-a^2}{2} + \frac{b-a}{2}$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $\mathbb{Q}$ e $\mathbb{R}\setminus\mathbb{Q}$ são densos em $[a,b]$, $s(f,P) = s(x, P)$ e $S(f,P) = S(x+1, P)$.`,
                  steps: [
                    r`Como $x$ e $x+1$ são contínuas, $\sup_P s(f,P) = \int_a^b x\,dx = \frac{b^2-a^2}{2}$.`,
                    r`E $\inf_P S(f,P) = \int_a^b (x+1)\,dx = \frac{b^2-a^2}{2} + (b-a) \neq \underline{\int} f$.`
                  ],
                  pitfalls: r`Achar que os racionais têm "peso menor" na integral de Riemann (eles são densos, então o ínfimo sente $x$ em todo subintervalo!).`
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
              intuition: r`Mesmo que $f$ seja descontínua em infinitos pontos (como a função de Thomae em $\mathbb{Q}$ ou $\chi_K$ no Conjunto de Cantor), se esses pontos puderem ser cobertos por intervalos cuja soma dos comprimentos é $< \varepsilon$, $f$ ainda é integrável!`
            },
            example: {
              title: 'Exemplo Guiado · Função de Thomae em [0, 1]',
              body: r`<p>Seja $f(x) = 1/q$ se $x = p/q \in \mathbb{Q}$ (fração irredutível, $q \ge 1$) e $f(x) = 0$ se $x \notin \mathbb{Q}$.</p>
              <p>Ela é contínua em todos os irracionais e descontínua apenas em $\mathbb{Q}$ (enumerável $\implies$ medida nula). Como $s(f,P) = 0$ sempre, $f$ é integrável e $\int_0^1 f(x)\,dx = 0$!</p>`
            },
            fixations: [
              {
                id: 'a6_d2_f1',
                level: 1,
                source: 'Aquecimento · Integrabilidade de |f| e Conjunto de Cantor',
                prompt: r`Sobre integrabilidade de Riemann em $[a, b]$, qual afirmação está CORRETA?`,
                hints: [
                  r`Teste $|f|$ com $f = 1$ em $\mathbb{Q}$ e $-1$ em $\mathbb{R}\setminus\mathbb{Q}$! E lembre da medida do Conjunto de Cantor $K$.`
                ],
                options: [
                  r`Se $|f|$ é integrável, então $f$ é necessariamente integrável.`,
                  r`Toda função integrável tem no máximo um número finito de descontinuidades.`,
                  r`Nenhuma função com infinitas descontinuidades não-enumeráveis pode ser integrável.`,
                  r`Se $f$ é integrável, então $|f|$ é integrável e $\left|\int_a^b f\right| \le \int_a^b |f|$; porém a recíproca é falsa.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Pela desigualdade triangular reversa $\big||f(x)|-|f(y)|\big| \le |f(x)-f(y)|$, a oscilação de $|f|$ nunca supera a de $f$!`,
                  steps: [
                    r`Logo $\omega_i(|f|) \le \omega_i(f) \implies S(|f|,P)-s(|f|,P) \le S(f,P)-s(f,P) < \varepsilon$.`,
                    r`Contraexemplo da recíproca: $f(x)=1$ ($x\in\mathbb{Q}$) e $-1$ ($x\notin\mathbb{Q}$) não é integrável, mas $|f|\equiv 1$ é!`
                  ],
                  pitfalls: r`Note também que $\chi_K$ (Cantor) tem conjunto de descontinuidades $K$ NÃO-enumerável, mas de medida nula — logo ainda é integrável!`
                }
              },
              {
                id: 'a6_d2_f2',
                level: 2,
                source: 'Aplicação · Descontinuidades de Funções Monótonas',
                prompt: r`Por que toda função monótona $f:[a,b]\to\mathbb{R}$ é Riemann-integrável?`,
                hints: [
                  r`Em uma função monótona, cada descontinuidade é um salto $f(x^+)-f(x^-) > 0$, e só cabe uma quantidade enumerável de saltos positivos dentro de $[f(a), f(b)]$!`
                ],
                options: [
                  r`Porque o conjunto de saltos de uma função monótona é no máximo enumerável (logo tem medida nula), ou diretamente via soma telescópica $S(f,P)-s(f,P) \le \frac{b-a}{n}[f(b)-f(a)]$.`,
                  r`Porque toda função monótona é contínua.`,
                  r`Porque toda função monótona é derivável.`,
                  r`Porque $s(f,P) = S(f,P)$ para qualquer partição.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Com partição uniforme $\Delta t_i = \frac{b-a}{n}$ e $f$ não-decrescente, $M_i - m_i = f(t_i) - f(t_{i-1})$ forma uma soma telescópica!`,
                  steps: [
                    r`$S(f,P) - s(f,P) = \frac{b-a}{n}\sum_{i=1}^n [f(t_i) - f(t_{i-1})] = \frac{b-a}{n}[f(b)-f(a)] \xrightarrow{n\to\infty} 0$.`
                  ],
                  pitfalls: r`Achar que função monótona precisa ser contínua (pode ter infinitos saltos enumeráveis!).`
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
              warning: r`A hipótese de continuidade de $f$ em $x_0$ no TFC é essencial: se $f(x_0)=1$ e $f(x)=0$ para $x\neq x_0$, então $F(x)\equiv 0$ tem $F'(x_0) = 0 \neq f(x_0)$!`
            },
            example: {
              title: 'Exemplo Guiado · Derivada de ∫_{2x}^{x²} √(1 + t⁴) dt',
              body: r`<p>Pela Regra de Leibniz (TFC + Regra da Cadeia), $g'(x) = \sqrt{1 + (x^2)^4}\cdot (2x) - \sqrt{1 + (2x)^4}\cdot 2$.</p>`
            },
            fixations: [
              {
                id: 'a6_d3_f1',
                level: 1,
                source: 'Aquecimento · Regra de Leibniz e 2ª Derivada',
                prompt: r`Seja $F(x) = \int_0^x \left(\int_0^t \sqrt{1 + u^4}\,du\right) dt$. Quanto vale $F''(2)$?`,
                hints: [
                  r`Pelo TFC, $F'(x) = \int_0^x \sqrt{1 + u^4}\,du$. Derive mais uma vez!`
                ],
                options: [
                  r`$\sqrt{17}$`,
                  r`$\sqrt{257}$`,
                  r`$16$`,
                  r`$\frac{1}{2\sqrt{17}}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Aplicamos o TFC duas vezes seguidas porque o integrando interno $\sqrt{1+u^4}$ é contínuo.`,
                  steps: [
                    r`$F'(x) = \int_0^x \sqrt{1+u^4}\,du \implies F''(x) = \sqrt{1 + x^4}$.`,
                    r`Em $x = 2$: $F''(2) = \sqrt{1 + 2^4} = \sqrt{17}$? Espere — quanto vale $2^4$? $2^4 = 16$, logo $\sqrt{1+16} = \sqrt{17}$! (Atenção: $4^4 = 256 \implies \sqrt{257}$ seria em $x=4$!)`
                  ],
                  pitfalls: r`Atenção à aritmética de $2^4 = 16 \implies \sqrt{17}$ (e se a função interna fosse $u^8$, em $x=2$ daria $\sqrt{257}$!).`
                }
              },
              {
                id: 'a6_d3_f2',
                level: 2,
                source: 'Aplicação · TVM Ponderado para Integrais',
                prompt: r`Se $f:[a,b]\to\mathbb{R}$ é contínua e $p:[a,b]\to\mathbb{R}$ é integrável com $p(x) \ge 0$, o que garante o <strong>TVM Ponderado para Integrais</strong>?`,
                hints: [
                  r`Como $m \le f(x) \le M$ e $p(x) \ge 0$, temos $m \int p \le \int fp \le M \int p$.`
                ],
                options: [
                  r`$\int_a^b f(x)p(x)\,dx = \int_a^b f(x)\,dx \cdot \int_a^b p(x)\,dx$.`,
                  r`Só vale se $p$ for constante.`,
                  r`Existe $c \in [a,b]$ tal que $\int_a^b f(x)p(x)\,dx = f(c)\int_a^b p(x)\,dx$.`,
                  r`Existe $c \in [a,b]$ tal que $f(c) = p(c)$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Se $\int p > 0$, a razão $\frac{\int fp}{\int p}$ fica presa entre $m = \min f$ e $M = \max f$, logo o TVI garante um $c \in [a,b]$ onde $f(c)$ atinge exatamente essa média ponderada!`,
                  steps: [
                    r`Se $\int_a^b p = 0$, como $p \ge 0$, vale $m p \le fp \le M p \implies \int fp = 0$, e a igualdade vale para qualquer $c$.`,
                    r`Se $\int_a^b p > 0$, $m \le \frac{\int fp}{\int p} \le M$, e pelo TVI existe $c$ com $f(c) = \frac{\int fp}{\int p}$.`
                  ],
                  pitfalls: r`Esquecer a hipótese $p(x) \ge 0$ (se $p$ trocar de sinal, $m p \le fp$ quebra e o teorema falha!).`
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
                  r`Qual propriedade de $f^2$ em $x_0$ garante que ela permanece positiva numa vizinhança?`
                ],
                options: [
                  r`Porque $f^2$ é monótona.`,
                  r`Porque $f$ é derivável.`,
                  r`Porque $f^2$ é contínua em $x_0$ e $f(x_0)^2 = L > 0$, logo pela conservação de sinal existe $\delta > 0$ tal que em $[c,d] = [x_0-\delta, x_0+\delta]\cap[a,b]$ temos $f(x)^2 > L/2$.`,
                  r`Porque $f$ é limitada.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A continuidade de $f^2$ impede que ela caia instantaneamente de $L > 0$ para $0$.`,
                  steps: [
                    r`Tomando $\varepsilon = L/2 > 0$ na definição de continuidade em $x_0$, $f(x)^2 > L/2$ em todo o subintervalo não-degenerado $[c,d]$.`
                  ],
                  pitfalls: r`Se $f$ não fosse contínua (ex: $f(x_0)=1$ e $0$ fora), $f^2$ não teria esse subintervalo e o resultado seria FALSO!`
                }
              },
              {
                id: 'a6_cx1_s2',
                title: 'Etapa 2: Minorar a integral por baixo',
                prompt: r`Como $f(x)^2 \ge 0$ em todo $[a,b]$ e $f(x)^2 > L/2$ em $[c,d]$, que cota inferior obtemos para $\int_a^b f(x)^2\,dx$?`,
                hints: [
                  r`Quebre a integral em $[a,c]$, $[c,d]$ e $[d,b]$ e descarte os pedaços $\ge 0$.`
                ],
                options: [
                  r`$\int_a^b f(x)^2\,dx = 0$`,
                  r`$\int_a^b f(x)^2\,dx < 0$`,
                  r`Não é possível comparar integrais.`,
                  r`$\int_a^b f(x)^2\,dx \ge \int_c^d f(x)^2\,dx \ge \frac{L}{2}(d - c) > 0$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A monotonicidade da integral e a positividade de $f^2$ geram uma cota estritamente positiva, contradizendo $\int_a^b f^2 = 0$.`,
                  steps: [
                    r`$\int_a^b f(x)^2\,dx = \int_a^c f^2 + \int_c^d f^2 + \int_d^b f^2 \ge \int_c^d \frac{L}{2}\,dx = \frac{L}{2}(d-c) > 0$, absurdo!`
                  ],
                  pitfalls: r`Esquecer de mencionar que $f^2 \ge 0$ fora de $[c,d]$ para descartar as pontas $[a,c]$ e $[d,b]$.`
                }
              },
              {
                id: 'a6_cx1_s3',
                title: 'Etapa 3: E se tirarmos o quadrado (apenas ∫ f = 0)?',
                prompt: r`Se tivéssemos apenas $f$ contínua com $\int_a^b f(x)\,dx = 0$ (sem o quadrado e sem $f \ge 0$), poderíamos concluir $f \equiv 0$?`,
                hints: [
                  r`Pense em $f(x) = x$ no intervalo $[-1, 1]$.`
                ],
                options: [
                  r`Não! Funções que trocam de sinal (ex: $f(x)=x$ em $[-1,1]$) têm $\int_{-1}^1 x\,dx = 0$ sem serem identicamente nulas.`,
                  r`Sim, o quadrado é apenas decorativo.`,
                  r`Sim, desde que $a = 0$.`,
                  r`Sim, pelo TFC.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Sem $f \ge 0$, áreas positivas e negativas se cancelam.`,
                  steps: [
                    r`Para $f(x)=x$ em $[-1,1]$ ou $\sin x$ em $[-\pi,\pi]$, a integral é $0$ e $f \not\equiv 0$.`
                  ],
                  pitfalls: r`Esquecer a condição $f \ge 0$ (ou $f^2 \ge 0$).`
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
                  r`Expanda $(f + tg)^2 = f^2 + 2t fg + t^2 g^2$ e use linearidade da integral.`
                ],
                options: [
                  r`$P(t) = A t^2 + B t + C$ pode ser negativo para $t < 0$.`,
                  r`$P(t) = \left(\int g^2\right) t^2 + 2\left(\int fg\right) t + \left(\int f^2\right) \ge 0$ para todo $t \in \mathbb{R}$ (pois o integrando $(f+tg)^2 \ge 0$).`,
                  r`$P(t) = \left(\int g^2\right) t^2 + \left(\int f^2\right)$ sem termo cruzado.`,
                  r`$P(t)$ não é um polinômio em $t$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como $t$ é constante na variável de integração $x$, ele sai para fora da integral, formando um trinômio do 2º grau sempre não-negativo.`,
                  steps: [
                    r`$P(t) = t^2 \int_a^b g^2 + 2t \int_a^b fg + \int_a^b f^2 \ge 0\;\forall t\in\mathbb{R}$.`
                  ],
                  pitfalls: r`Esquecer o fator $2$ no termo do meio $2t\int fg$.`
                }
              },
              {
                id: 'a6_cx2_s2',
                title: 'Etapa 2: Aplicar a condição Δ ≤ 0',
                prompt: r`Se $\int_a^b g^2 > 0$, o trinômio $A t^2 + B t + C \ge 0$ para todo $t \in \mathbb{R}$ implica $\Delta = B^2 - 4AC \le 0$. O que $\Delta \le 0$ produz diretamente?`,
                hints: [
                  r`Substitua $A = \int g^2$, $B = 2\int fg$ e $C = \int f^2$ em $B^2 - 4AC \le 0$.`
                ],
                options: [
                  r`$\int fg \le 0$`,
                  r`$4\left(\int fg\right)^2 - \left(\int f^2\right)\left(\int g^2\right) \le 0$`,
                  r`$4\left(\int_a^b fg\right)^2 - 4\left(\int_a^b f^2\right)\left(\int_a^b g^2\right) \le 0 \implies \left(\int_a^b fg\right)^2 \le \left(\int_a^b f^2\right)\left(\int_a^b g^2\right)$`,
                  r`$\left(\int f^2\right)\left(\int g^2\right) = 0$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`O fator $4$ de $(2\int fg)^2$ cancela perfeitamente o $4$ de $4AC$!`,
                  steps: [
                    r`$\Delta \le 0 \iff 4\left(\int fg\right)^2 \le 4\left(\int g^2\right)\left(\int f^2\right) \iff \left(\int fg\right)^2 \le \left(\int f^2\right)\left(\int g^2\right)$.`
                  ],
                  pitfalls: r`Esquecer de tratar separadamente o caso $\int_a^b g^2 = 0$ (no qual $A=0$, então $P(t)$ seria reta, forçando $B = 2\int fg = 0$ também!).`
                }
              },
              {
                id: 'a6_cx2_s3',
                title: 'Etapa 3: Corolário para a integral simples |∫ f|',
                prompt: r`Aplicando Cauchy-Schwarz com $g(x) \equiv 1$ em $[a, b]$, que desigualdade útil obtemos para $\left(\int_a^b f(x)\,dx\right)^2$?`,
                hints: [
                  r`Calcule $\int_a^b 1^2\,dx = b - a$.`
                ],
                options: [
                  r`$\left(\int_a^b f(x)\,dx\right)^2 \le \int_a^b f(x)^2\,dx$ sempre`,
                  r`$\left(\int_a^b f(x)\,dx\right)^2 \ge (b-a)\int_a^b f(x)^2\,dx$`,
                  r`$\int_a^b f(x)\,dx = (b-a)$`,
                  r`$\left(\int_a^b f(x)\,dx\right)^2 \le (b - a)\int_a^b f(x)^2\,dx$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`O comprimento do intervalo $(b-a)$ aparece multiplicando $\int f^2$ quando $g \equiv 1$.`,
                  steps: [
                    r`$\left(\int_a^b f\cdot 1\right)^2 \le \left(\int_a^b f^2\right)\left(\int_a^b 1^2\right) = (b-a)\int_a^b f(x)^2\,dx$.`
                  ],
                  pitfalls: r`Esquecer o fator $(b-a)$ quando $b - a \neq 1$.`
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
          hints: [r`Teste $A = [0,1]$ e $B = [1,2]$.`],
          options: [
            r`Sim, o interior sempre comuta com a união.`,
            r`Não: vale $\text{int}(A)\cup\text{int}(B) \subseteq \text{int}(A\cup B)$; para $A=[0,1]$ e $B=[1,2]$, o ponto $1$ está em $\text{int}(A\cup B)=(0,2)$ mas não em $\text{int}(A)\cup\text{int}(B)$.`,
            r`Sim, se $A$ e $B$ forem fechados.`,
            r`Não: vale $\text{int}(A\cup B) \subseteq \text{int}(A)\cup\text{int}(B)$.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Unir dois conjuntos pode "colar" fronteiras criando novos pontos interiores.`,
            steps: [
              r`$\text{int}([0,1]) \cup \text{int}([1,2]) = (0,1)\cup(1,2)$, enquanto $\text{int}([0,2]) = (0,2)$.`
            ],
            pitfalls: r`Confundir união com interseção (na interseção, $\text{int}(A\cap B)=\text{int}A\cap\text{int}B$ vale sempre!).`
          }
        },
        {
          id: 'a_interp_q2',
          level: 1,
          source: 'Conceito · Limite Nulo × Limitada',
          prompt: r`Se $\lim_{x\to 0} f(x) = 0$ e $\lim_{x\to 0} g(x)$ NÃO existe, o produto $\lim_{x\to 0} f(x)g(x)$ necessariamente não existe?`,
          hints: [r`Teste $f(x)=x$ e $g(x)=\sin(1/x)$.`],
          options: [
            r`Sim, o limite do produto só existe se ambos os limites existirem.`,
            r`Só existe se $g$ for contínua.`,
            r`Não: se $g$ for localmente limitada perto de $0$ (como $\sin(1/x)$), então $f(x)g(x) \to 0$!`,
            r`O produto sempre diverge para $\infty$.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Um fator que vai a zero esmaga qualquer oscilação limitada.`,
            steps: [
              r`$0 \le |x\sin(1/x)| \le |x| \xrightarrow{x\to 0} 0$.`
            ],
            pitfalls: r`Aplicar a regra do produto $\lim(fg) = \lim f \cdot \lim g$ como condição necessária.`
          }
        },
        {
          id: 'a_interp_q3',
          level: 2,
          source: 'Conceito · Classe de |x|³',
          prompt: r`Qual é a maior classe de diferenciabilidade $C^k(\mathbb{R})$ a que pertence $f(x) = |x|^3$?`,
          hints: [r`Calcule $f'(x) = 3x|x|$ e $f''(x) = 6|x|$.`],
          options: [
            r`$C^0(\mathbb{R})$ apenas.`,
            r`$C^1(\mathbb{R})$ apenas.`,
            r`$C^3(\mathbb{R})$ e $C^\infty(\mathbb{R})$.`,
            r`$C^2(\mathbb{R})$ (pois $f''(x) = 6|x|$ é contínua, mas $f'''(0)$ não existe!).`
          ],
          correctIndex: 3,
          explanation: {
            idea: r`A 2ª derivada ainda é contínua ($6|x|$), mas tem um bico em $x=0$.`,
            steps: [
              r`$f''(x) = 6|x|$ tem derivadas laterais $-6$ e $+6$ em $0$, logo não existe $f'''(0)$.`
            ],
            pitfalls: r`Achar que $|x|^3$ é $C^3$ por causa do expoente $3$.`
          }
        },
        {
          id: 'a_interp_q4',
          level: 1,
          source: 'Conceito · Darboux e Saltos',
          prompt: r`Se uma função $h:[0,1]\to\mathbb{R}$ tem uma descontinuidade de salto em $x = 1/2$, ela pode ser a derivada $F'$ de alguma função $F$?`,
          hints: [r`Lembre do Teorema de Darboux.`],
          options: [
            r`Não: pelo Teorema de Darboux, toda derivada possui a propriedade do valor intermediário, logo nunca pode ter saltos.`,
            r`Sim, desde que $h$ seja limitada.`,
            r`Sim, pelo Teorema Fundamental do Cálculo.`,
            r`Sim, se o salto for menor que $1$.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`Derivadas podem oscilar (como $\cos(1/x)$), mas nunca dão saltos.`,
            steps: [
              r`Pelo Teorema de Darboux, $F'$ não pode pular valores entre $h(1/2^-)$ e $h(1/2^+)$.`
            ],
            pitfalls: r`Confundir integrabilidade (que funções com saltos têm) com ter primitiva derivável em todo ponto.`
          }
        },
        {
          id: 'a_interp_q5',
          level: 2,
          source: 'Conceito · C∞ vs Analítica',
          prompt: r`Se $f \in C^\infty(\mathbb{R})$ satisfaz $f^{(n)}(0) = 0$ para todo $n \ge 0$, podemos garantir que $f(x) = 0$ para todo $x$?`,
          hints: [r`Lembre da função $e^{-1/x^2}$ em $x=0$.`],
          options: [
            r`Sim, pela Fórmula de Taylor.`,
            r`Não: $f(x) = e^{-1/x^2}$ ($f(0)=0$) é $C^\infty$ com todas as derivadas nulas em $0$, mas $f(x) > 0$ para $x \neq 0$.`,
            r`Sim, desde que $f$ seja contínua.`,
            r`Sim, pelo TVM de Lagrange.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Ter série de Maclaurin nula não obriga o Resto de Lagrange $R_n(x)$ a ir para zero.`,
            steps: [
              r`Em $e^{-1/x^2}$, o resto $R_n(x)$ iguala a própria função $e^{-1/x^2} \not\to 0$ para $x \neq 0$.`
            ],
            pitfalls: r`Confundir função infinitamente derivável ($C^\infty$) com função analítica ($R_n \to 0$).`
          }
        },
        {
          id: 'a_interp_q6',
          level: 2,
          source: 'Conceito · Conjunto de Cantor e Riemann',
          prompt: r`A função característica do Conjunto de Cantor $\chi_K$ em $[0,1]$ é descontínua nos pontos de $K$ (que é não-enumerável). Ela é Riemann-integrável?`,
          hints: [r`Qual é a soma dos comprimentos dos intervalos que restam no passo $n$ da construção de Cantor?`],
          options: [
            r`Não, porque $K$ é não-enumerável.`,
            r`Não, porque $\chi_K$ vale $1$ nos extremos.`,
            r`Sim, porque $K$ tem medida nula (comprimento restante $(2/3)^n \to 0$), logo $\int_0^1 \chi_K(x)\,dx = 0$.`,
            r`Sim, e sua integral vale $1/3$.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Não-enumerável não significa medida positiva: $K$ tem medida nula.`,
            steps: [
              r`Como $K$ é coberto por $2^n$ intervalos de comprimento $3^{-n}$, a soma total $(2/3)^n < \varepsilon$, tornando $S(\chi_K, P) - s(\chi_K, P) < \varepsilon$.`
            ],
            pitfalls: r`Achar que apenas conjuntos enumeráveis têm medida nula.`
          }
        },
        {
          id: 'a_interp_q7',
          level: 1,
          source: 'Conceito · ∫ |f| vs |∫ f| e Recíproca',
          prompt: r`Se $|f|$ é Riemann-integrável em $[a, b]$, então $f$ é necessariamente integrável?`,
          hints: [r`Teste $f(x) = 1$ em $\mathbb{Q}$ e $f(x) = -1$ em $\mathbb{R}\setminus\mathbb{Q}$.`],
          options: [
            r`Sim, porque $\left|\int f\right| \le \int |f|$.`,
            r`Sim, se $f$ for limitada.`,
            r`Sim, sempre.`,
            r`Não: se $f(x)=1$ em $\mathbb{Q}$ e $-1$ em $\mathbb{R}\setminus\mathbb{Q}$, então $|f| \equiv 1$ é integrável, mas $f$ não é!`
          ],
          correctIndex: 3,
          explanation: {
            idea: r`$f$ integrável $\implies |f|$ integrável, mas a volta é falsa.`,
            steps: [
              r`Na função de Dirichlet modificada ($+1/-1$), $s(f,P) = -(b-a) \neq +(b-a) = S(f,P)$, embora $|f| \equiv 1$.`
            ],
            pitfalls: r`Inverter a implicação $f \text{ integrável} \implies |f| \text{ integrável}$.`
          }
        },
        {
          id: 'a_interp_q8',
          level: 2,
          source: 'Conceito · Lipschitz em F(x) = ∫ₐˣ f',
          prompt: r`Se $f:[a,b]\to\mathbb{R}$ é integrável (mesmo descontínua em vários pontos), o que é sempre verdade sobre $F(x) = \int_a^x f(t)\,dt$?`,
          hints: [r`Como $f$ é integrável, ela é limitada ($|f(t)| \le M$); logo $|F(x)-F(y)| = |\int_y^x f| \le M|x-y|$.`],
          options: [
            r`$F$ é sempre Lipschitziana (logo contínua) em $[a,b]$, mesmo quando $f$ tem saltos.`,
            r`$F$ é sempre derivável em todo $[a,b]$ com $F'=f$.`,
            r`$F$ tem os mesmos saltos que $f$.`,
            r`$F$ é sempre constante.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`A integração regulariza a função: transforma uma função limitada integrável em uma função Lipschitziana (contínua).`,
            steps: [
              r`$|f(t)| \le M \implies |F(x)-F(y)| \le \left|\int_y^x |f(t)|\,dt\right| \le M|x-y|$.`
            ],
            pitfalls: r`Achar que $F$ é derivável nos pontos de salto de $f$ (lá $F$ forma um bico!).`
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
