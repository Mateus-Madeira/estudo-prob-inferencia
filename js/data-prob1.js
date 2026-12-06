(function () {
  const r = String.raw;
  window.STAT_DATA = window.STAT_DATA || {};

  window.STAT_DATA.prob1 = {
    key: 'prob1',
    code: 'CE304',
    title: 'Probabilidade 1',
    subtitle: 'Espaços de probabilidade, σ-álgebras, Bayes, variáveis aleatórias, momentos, FGM e modelos discretos e contínuos.',
    modules: [
      // =========================================================================
      // MÓDULO 1 — ESPAÇOS DE PROBABILIDADE, SIGMA-ÁLGEBRAS E AXIOMAS
      // =========================================================================
      {
        id: 'p1_m1',
        title: 'Espaços de Probabilidade, σ-Álgebras e Axiomas',
        listRef: 'Fundamentos & Axiomas',
        description: 'Domine espaço amostral, construção de σ-álgebras, axiomas de Kolmogorov, inclusão-exclusão, probabilidade geométrica e a Urna de Pólya.',
        steps: [
          {
            id: 'p1_m1_d1',
            shortTitle: 'σ-Álgebras e Eventos',
            title: 'Degrau 1 · Espaço Amostral, σ-Álgebras e Linguagem de Conjuntos',
            concept: {
              body: r`<p>Uma coleção $\mathcal{F}$ de subconjuntos de $\Omega$ é uma <strong>$\sigma$-álgebra</strong> se:</p>
              <ol>
                <li>$\Omega \in \mathcal{F}$ (contém o espaço inteiro);</li>
                <li>$A \in \mathcal{F} \implies A^c \in \mathcal{F}$ (fechada para complementares);</li>
                <li>$A_1, A_2, \dots \in \mathcal{F} \implies \bigcup_{i=1}^\infty A_i \in \mathcal{F}$ (fechada para uniões enumeráveis).</li>
              </ol>
              <p>Traduções clássicas de eventos: "exatamente um entre $A,B,C$" é $(A\cap B^c\cap C^c)\cup(A^c\cap B\cap C^c)\cup(A^c\cap B^c\cap C)$; "pelo menos um" é $A\cup B\cup C$.</p>`,
              intuition: r`Uma $\sigma$-álgebra é a lista de perguntas de "sim ou não" sobre o experimento às quais somos capazes de atribuir probabilidade de forma coerente (se sabemos a chance de $A$, sabemos a de $A^c$ e de uniões).`
            },
            example: {
              title: 'Exemplo Guiado · Quantas σ-álgebras existem em Ω = {a, b, c}?',
              body: r`<p>Toda $\sigma$-álgebra em um conjunto finito corresponde a uma <strong>partição</strong> de $\Omega$ (os "átomos"):</p>
              <ul>
                <li>Partição $\{\Omega\}$ (1 bloco): $\mathcal{F}_1 = \{\emptyset, \Omega\}$ ($2$ elementos).</li>
                <li>Partições em 2 blocos ($\{a\}|\{b,c\}$, $\{b\}|\{a,c\}$, $\{c\}|\{a,b\}$): geram $3$ $\sigma$-álgebras distintas com $4$ elementos cada!</li>
                <li>Partição $\{\{a\},\{b\},\{c\}\}$ (3 blocos): $\mathcal{F}_5 = \mathcal{P}(\Omega)$ ($8$ elementos).</li>
              </ul>
              <p>Total: exatamente <strong>5</strong> $\sigma$-álgebras em $\{a,b,c\}$!</p>`
            },
            fixations: [
              {
                id: 'p1_m1_d1_f1',
                level: 1,
                source: 'Aquecimento · Operações com σ-Álgebras',
                prompt: r`Se $\mathcal{F}_1$ e $\mathcal{F}_2$ são duas $\sigma$-álgebras sobre o mesmo espaço amostral $\Omega$, o que é sempre verdade sobre $\mathcal{F}_1 \cap \mathcal{F}_2$ e $\mathcal{F}_1 \cup \mathcal{F}_2$?`,
                hints: [
                  r`Teste com $\Omega = \{a,b,c\}$, $\mathcal{F}_1 = \{\emptyset,\{a\},\{b,c\},\Omega\}$ e $\mathcal{F}_2 = \{\emptyset,\{b\},\{a,c\},\Omega\}$.`
                ],
                options: [
                  r`Apenas a união $\mathcal{F}_1 \cup \mathcal{F}_2$ é sempre $\sigma$-álgebra.`,
                  r`$\mathcal{F}_1 \cap \mathcal{F}_2$ é sempre uma $\sigma$-álgebra, mas $\mathcal{F}_1 \cup \mathcal{F}_2$ NÃO é necessariamente $\sigma$-álgebra.`,
                  r`Ambas são sempre $\sigma$-álgebras.`,
                  r`Nenhuma das duas é $\sigma$-álgebra em geral.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A interseção preserva todos os três axiomas de $\sigma$-álgebra; já a união pode falhar no fechamento para união de conjuntos vindos de $\mathcal{F}_1$ e $\mathcal{F}_2$ diferentes.`,
                  steps: [
                    r`Se $A, B \in \mathcal{F}_1 \cap \mathcal{F}_2$, então $A,B$ estão em ambas, logo $A^c$ e $A\cup B$ também estão em ambas.`,
                    r`Contraexemplo para a união: $\{a\} \in \mathcal{F}_1$ e $\{b\} \in \mathcal{F}_2$, mas $\{a\}\cup\{b\} = \{a,b\} \notin \mathcal{F}_1 \cup \mathcal{F}_2$.`
                  ],
                  pitfalls: r`Confundir a propriedade de uma $\sigma$-álgebra ser fechada para uniões de seus próprios conjuntos com a união de duas $\sigma$-álgebras distintas.`
                }
              },
              {
                id: 'p1_m1_d1_f2',
                level: 2,
                source: 'Aplicação · Espaço Amostral e Eventos',
                prompt: r`Considere o evento "ocorrem no máximo dois dos eventos $A, B, C$" em $\Omega$. Qual expressão em teoria de conjuntos representa exatamente esse evento?`,
                hints: [
                  r`Pense no complementar! O contrário de "no máximo dois" é "todos os três".`
                ],
                options: [
                  r`$(A \cap B \cap C)^c = A^c \cup B^c \cup C^c$`,
                  r`$A^c \cap B^c \cap C^c$`,
                  r`$(A \cup B \cup C)^c$`,
                  r`$(A \cap B) \cup (A \cap C) \cup (B \cap C)$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`"No máximo dois" significa que NÃO ocorreram os três ao mesmo tempo, usando a Lei de De Morgan.`,
                  steps: [
                    r`O evento "todos os três ocorrem" é $A \cap B \cap C$.`,
                    r`Seu complementar é $(A \cap B \cap C)^c = A^c \cup B^c \cup C^c$ (pelo menos um falha).`
                  ],
                  pitfalls: r`$A^c \cap B^c \cap C^c$ representa "nenhum dos três ocorre" (no máximo zero), não "no máximo dois".`
                }
              }
            ]
          },
          {
            id: 'p1_m1_d2',
            shortTitle: 'Axiomas e Desigualdades',
            title: 'Degrau 2 · Axiomas de Kolmogorov, Inclusão-Exclusão e Limites',
            concept: {
              body: r`<p>Dos axiomas de Kolmogorov ($P(A)\ge 0$, $P(\Omega)=1$, aditividade enumerável para disjuntos) seguem:</p>
              <ul>
                <li><strong>Inclusão-Exclusão</strong>: $P(A\cup B) = P(A) + P(B) - P(A\cap B)$.</li>
                <li><strong>Desigualdade de Boole</strong>: $P\left(\bigcup_{k=1}^n B_k\right) \le \sum_{k=1}^n P(B_k)$.</li>
                <li><strong>Desigualdade de Bonferroni</strong>: $P\left(\bigcap_{k=1}^n A_k\right) \ge 1 - \sum_{k=1}^n P(A_k^c)$.</li>
              </ul>`,
              intuition: r`Como $P(A\cup B) \le 1$ e $P(A\cap B) \le \min\{P(A), P(B)\}$, você sempre consegue prender $P(A\cap B)$ num intervalo mesmo sem saber se $A$ e $B$ são independentes!`
            },
            example: {
              title: 'Exemplo Guiado · Prendendo P(A ∩ B)',
              body: r`<p>Se $P(A) = 3/4$ e $P(B) = 3/8$, qual o intervalo possível para $P(A\cap B)$?</p>
              <p><strong>Limite superior</strong>: $P(A\cap B) \le \min\{3/4, 3/8\} = 3/8$.</p>
              <p><strong>Limite inferior</strong>: $P(A\cup B) \le 1 \implies P(A)+P(B)-P(A\cap B) \le 1 \implies P(A\cap B) \ge \frac{3}{4}+\frac{3}{8}-1 = \frac{1}{8}$.</p>`
            },
            fixations: [
              {
                id: 'p1_m1_d2_f1',
                level: 1,
                source: 'Aquecimento · Probabilidade Justa e Pesos',
                prompt: r`Em um dado de 6 faces, atribui-se $P(\{\omega\}) = \frac{|\omega - 3|}{9}$ para $\omega \in \{1,2,3,4,5,6\}$. Essa função define uma medida de probabilidade válida e qual a chance de sair número par?`,
                hints: [
                  r`Some $\frac{|\omega-3|}{9}$ para $\omega = 1,2,3,4,5,6$ e depois some apenas os termos pares ($\omega \in \{2,4,6\}$).`
                ],
                options: [
                  r`Não é válida pois $P(\{3\}) = 0$.`,
                  r`É válida, e $P(\text{par}) = 1/2$.`,
                  r`É válida ($\sum P(\{\omega\}) = 9/9 = 1$), e $P(\text{par}) = \frac{1+1+3}{9} = \frac{5}{9}$ (dado viciado).`,
                  r`É válida, e $P(\text{par}) = 4/9$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Um evento elementar pode ter probabilidade $0$ sem violar os axiomas, desde que todos sejam $\ge 0$ e a soma total seja $1$.`,
                  steps: [
                    r`Numeradores $|\omega-3|$ para $\omega=1,\dots,6$: $2, 1, 0, 1, 2, 3$, somando $9 \implies 9/9 = 1$.`,
                    r`Pares $\{2,4,6\}$: $\frac{1+1+3}{9} = \frac{5}{9}$ (ímpares somam $\frac{4}{9}$).`
                  ],
                  pitfalls: r`Achar que $P(\{3\}) = 0$ invalida o espaço de probabilidade (eventos possíveis têm probabilidade $\ge 0$, não necessariamente $> 0$).`
                }
              },
              {
                id: 'p1_m1_d2_f2',
                level: 2,
                source: 'Aplicação · Exatamente Um Evento e Bonferroni',
                prompt: r`Uma empresa concorre a dois contratos $A$ e $B$. Sabe-se que a chance de ganhar pelo menos um é $0{,}90$ e a de ganhar ambos é $0{,}50$. Qual a probabilidade de ganhar <strong>exatamente um</strong> contrato?`,
                hints: [
                  r`No diagrama de Venn, "exatamente um" é $(A \cup B) \setminus (A \cap B)$.`
                ],
                options: [
                  r`$0{,}20$`,
                  r`$0{,}50$`,
                  r`$0{,}70$`,
                  r`$0{,}40$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como $A \cap B \subset A \cup B$, remover a interseção da união deixa exatamente os pontos que pertencem a um só conjunto.`,
                  steps: [
                    r`$P(\text{exatamente um}) = P(A \cup B) - P(A \cap B) = 0{,}90 - 0{,}50 = 0{,}40$.`
                  ],
                  pitfalls: r`Achar que faltam $P(A)$ e $P(B)$ separados (eles não são necessários para calcular a diferença simétrica!).`
                }
              }
            ]
          },
          {
            id: 'p1_m1_d3',
            shortTitle: 'Prob. Geométrica e Pólya',
            title: 'Degrau 3 · Probabilidade Geométrica e Urna de Pólya',
            concept: {
              body: r`<p>Em espaços contínuos equiprováveis (probabilidade geométrica), $P(A) = \frac{\text{Medida}(A)}{\text{Medida}(\Omega)}$ (comprimento, área ou volume).</p>
              <p>Já na <strong>Urna de Pólya</strong> ($a$ bolas azuis e $b$ brancas; sorteia-se uma bola e devolve-se ela mais $c$ bolas da mesma cor), a composição da urna muda a cada passo, mas a simetria do processo gera resultados surpreendentes.</p>`,
              intuition: r`Na probabilidade geométrica, desenhe sempre a região $\Omega$ e corte pelas desigualdades. Na Urna de Pólya, a probabilidade marginal da $k$-ésima bola ser azul permanece idêntica à da 1ª!`
            },
            example: {
              title: 'Exemplo Guiado · Ligação Telefônica em [9h, 11h]',
              body: r`<p>Uma ligação chega uniformemente entre 9h e 11h ($120$ min). Qual a chance de ocorrer entre 9h30 e 10h45?</p>
              <p>O intervalo favorável tem duração de $75$ minutos. Logo $P = \frac{75}{120} = \frac{5}{8} = 0{,}625$.</p>`
            },
            fixations: [
              {
                id: 'p1_m1_d3_f1',
                level: 1,
                source: 'Aquecimento · Probabilidade Geométrica no Retângulo',
                prompt: r`Escolhem-se ao acaso $x \in [0, a]$ e $y \in [0, b]$ de forma uniforme no retângulo $[0,a]\times[0,b]$. Qual a probabilidade de $bx + ay \le \frac{ab}{2}$?`,
                hints: [
                  r`A reta $bx + ay = ab/2$ corta os eixos em $x = a/2$ e $y = b/2$, formando um triângulo retângulo na origem.`
                ],
                options: [
                  r`$\frac{1}{8}$`,
                  r`$\frac{1}{4}$`,
                  r`$\frac{1}{2}$`,
                  r`$\frac{3}{8}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Basta dividir a área do triângulo formado abaixo da reta pela área total $ab$ do retângulo.`,
                  steps: [
                    r`Interceptos: quando $y=0$, $x = a/2$; quando $x=0$, $y = b/2$.`,
                    r`Área do triângulo $= \frac{1}{2}\cdot\frac{a}{2}\cdot\frac{b}{2} = \frac{ab}{8}$.`,
                    r`Dividindo pela área total $ab$: $P = \frac{ab/8}{ab} = \frac{1}{8}$.`
                  ],
                  pitfalls: r`Esquecer o fator $1/2$ da área do triângulo e responder $1/4$.`
                }
              },
              {
                id: 'p1_m1_d3_f2',
                level: 2,
                source: 'Aplicação · Urna de Pólya',
                prompt: r`Uma urna tem $a$ bolas azuis e $b$ brancas. Sorteia-se uma bola e devolve-se ela junto com $c$ bolas da mesma cor. Qual é a probabilidade de a <strong>2ª bola sorteada</strong> ser azul?`,
                hints: [
                  r`Use a Lei da Probabilidade Total condicionando na cor da 1ª bola sorteada ($A_1$ ou $B_1$).`
                ],
                options: [
                  r`$\frac{a+c}{a+b+c}$`,
                  r`$\frac{a}{a+b}$ (independe de $c$!)`,
                  r`$\frac{a^2}{(a+b)^2}$`,
                  r`$\frac{a}{a+b+c}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Os reforços vindos de tirar azul ou branca se compensam exatamente na média ponderada.`,
                  steps: [
                    r`$P(A_2) = P(A_2|A_1)P(A_1) + P(A_2|B_1)P(B_1) = \frac{a+c}{a+b+c}\cdot\frac{a}{a+b} + \frac{a}{a+b+c}\cdot\frac{b}{a+b}$.`,
                    r`Fatorando $\frac{a}{(a+b)(a+b+c)}$: sobra $(a+c) + b = a+b+c$, que cancela o denominador, restando $\frac{a}{a+b}$.`
                  ],
                  pitfalls: r`Pensar que $c$ aumenta ou diminui a chance marginal da 2ª bola ser azul (só altera a correlação entre $A_1$ e $A_2$, não a marginal!).`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p1_m1_cx1',
            title: 'Desigualdade de Bonferroni e Sistemas Confiáveis',
            represents: 'Arquétipo: Demonstração via De Morgan e aplicação de Boole/Bonferroni',
            statement: r`Em um sistema com $n$ componentes ligados em série, o sistema só funciona se todos os $n$ componentes $A_1, \dots, A_n$ funcionarem. Suponha que não sabemos se eles são independentes, apenas que $P(A_k) = 1 - \varepsilon_k$.`,
            checkpoints: [
              {
                id: 'p1_m1_cx1_s1',
                title: 'Etapa 1: Reescrever a falha do sistema via De Morgan',
                prompt: r`Se $S = \bigcap_{k=1}^n A_k$ é o evento "sistema funciona", qual é o evento complementar $S^c$ ("sistema falha")?`,
                hints: [
                  r`Aplique a Lei de De Morgan ao complementar da interseção.`
                ],
                options: [
                  r`$S^c = \bigcap_{k=1}^n A_k^c$`,
                  r`$S^c = \bigcup_{k=1}^n A_k$`,
                  r`$S^c = \bigcup_{k=1}^n A_k^c$`,
                  r`$S^c = A_1^c \cap A_n^c$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Para um sistema em série falhar, basta que PELO MENOS UM componente falhe.`,
                  steps: [
                    r`Pela Lei de De Morgan, $\left(\bigcap_{k=1}^n A_k\right)^c = \bigcup_{k=1}^n A_k^c$.`
                  ],
                  pitfalls: r`Trocar $\bigcup A_k^c$ por $\bigcap A_k^c$ (que seria "todos falharem ao mesmo tempo", característica do sistema em paralelo!).`
                }
              },
              {
                id: 'p1_m1_cx1_s2',
                title: 'Etapa 2: Aplicar a cota da união (Boole)',
                prompt: r`Aplicando $P\left(\bigcup_{k=1}^n A_k^c\right) \le \sum_{k=1}^n P(A_k^c)$, que cota inferior garantida obtemos para $P(S) = 1 - P(S^c)$?`,
                hints: [
                  r`Inverta o sinal da desigualdade ao fazer $1 - P(S^c)$.`
                ],
                options: [
                  r`$P(S) \le 1 - \sum_{k=1}^n P(A_k^c)$`,
                  r`$P(S) \ge \sum_{k=1}^n P(A_k)$`,
                  r`$P(S) \ge \prod_{k=1}^n P(A_k)$ sempre`,
                  r`$P(S) \ge 1 - \sum_{k=1}^n P(A_k^c) = 1 - \sum_{k=1}^n \varepsilon_k$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A Desigualdade de Bonferroni garante um piso de confiabilidade mesmo no pior caso de dependência entre componentes.`,
                  steps: [
                    r`$P(S^c) \le \sum_{k=1}^n P(A_k^c) \implies P(S) = 1 - P(S^c) \ge 1 - \sum_{k=1}^n P(A_k^c)$.`
                  ],
                  pitfalls: r`Usar $\prod P(A_k)$ sem independência é inválido.`
                }
              },
              {
                id: 'p1_m1_cx1_s3',
                title: 'Etapa 3: Exemplo numérico com 5 componentes',
                prompt: r`Se $n = 5$ componentes e cada um funciona com probabilidade $0{,}97$ (sem garantia de independência), qual o menor valor possível para a probabilidade de o sistema inteiro funcionar?`,
                hints: [
                  r`Aqui $P(A_k^c) = 0{,}03$ para cada $k = 1,\dots,5$.`
                ],
                options: [
                  r`$0{,}85$`,
                  r`$0{,}97^5 \approx 0{,}859$`,
                  r`$0{,}97$`,
                  r`$0{,}15$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`No pior cenário (falhas disjuntas), as probabilidades de falha se somam.`,
                  steps: [
                    r`$P(S) \ge 1 - 5 \cdot 0{,}03 = 1 - 0{,}15 = 0{,}85$.`
                  ],
                  pitfalls: r`Responder $0{,}97^5$ assume independência, o que o enunciado não garantiu.`
                }
              }
            ]
          },
          {
            id: 'p1_m1_cx2',
            title: 'Tabela de Venn e Probabilidade Condicional Implícita',
            represents: 'Arquétipo: Contagem em população cruzada e união/interseção',
            statement: r`De $8000$ estudantes de uma universidade, $3000$ são atletas, $400$ estudam Economia e $150$ são atletas que estudam Economia.`,
            checkpoints: [
              {
                id: 'p1_m1_cx2_s1',
                title: 'Etapa 1: Atleta ou estudante de Economia',
                prompt: r`Sorteando um estudante ao acaso, qual a probabilidade de ele ser atleta OU estudar Economia?`,
                hints: [
                  r`Aplique Inclusão-Exclusão para não contar os $150$ duas vezes.`
                ],
                options: [
                  r`$3400/8000 = 0{,}425$`,
                  r`$3250/8000 = 0{,}40625$`,
                  r`$3550/8000 = 0{,}44375$`,
                  r`$150/8000 = 0{,}01875$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Subtraímos a interseção para evitar dupla contagem.`,
                  steps: [
                    r`$|A \cup E| = 3000 + 400 - 150 = 3250$.`,
                    r`$P(A \cup E) = \frac{3250}{8000} = 0{,}40625$.`
                  ],
                  pitfalls: r`Somar $3000 + 400$ diretamente.`
                }
              },
              {
                id: 'p1_m1_cx2_s2',
                title: 'Etapa 2: Nem atleta nem estudante de Economia',
                prompt: r`Qual a probabilidade de o estudante sorteado NÃO ser atleta e NÃO estudar Economia?`,
                hints: [
                  r`É o complementar de $A \cup E$!`
                ],
                options: [
                  r`$5000/8000$`,
                  r`$4600/8000$`,
                  r`$4750/8000 = 0{,}59375$`,
                  r`$7850/8000$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Pela Lei de De Morgan, $A^c \cap E^c = (A \cup E)^c$.`,
                  steps: [
                    r`$P(A^c \cap E^c) = 1 - \frac{3250}{8000} = \frac{4750}{8000} = 0{,}59375$.`
                  ],
                  pitfalls: r`Multiplicar $(5000/8000)\cdot(7600/8000)$ assumindo independência.`
                }
              },
              {
                id: 'p1_m1_cx2_s3',
                title: 'Etapa 3: Probabilidade condicional na tabela',
                prompt: r`Sabendo que o estudante sorteado estuda Economia, qual a probabilidade de ele ser atleta?`,
                hints: [
                  r`Restrinja o denominador apenas aos $400$ estudantes de Economia.`
                ],
                options: [
                  r`$150/3000 = 0{,}05$`,
                  r`$150/8000 = 0{,}01875$`,
                  r`$400/3000 = 0{,}1333$`,
                  r`$150/400 = 0{,}375$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Condicionar em $E$ reduz o universo amostral para $|E| = 400$.`,
                  steps: [
                    r`$P(A \mid E) = \frac{|A \cap E|}{|E|} = \frac{150}{400} = \frac{3}{8} = 0{,}375$.`
                  ],
                  pitfalls: r`Inverter a condicional calculando $P(E \mid A) = 150/3000$.`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // MÓDULO 2 — INDEPENDÊNCIA, PROBABILIDADE CONDICIONAL E BAYES
      // =========================================================================
      {
        id: 'p1_m2',
        title: 'Independência, Condicional e Teorema de Bayes',
        listRef: 'Independência & Bayes',
        description: 'Diferencie independência mútua de independência dois a dois, resolva sistemas em série/paralelo e domine a inversão de probabilidades pelo Teorema de Bayes.',
        steps: [
          {
            id: 'p1_m2_d1',
            shortTitle: 'Independência (2 a 2 vs Mútua)',
            title: 'Degrau 1 · Independência, Disjuntos e Independência 2 a 2 vs. Mútua',
            concept: {
              body: r`<p>Dois eventos $A$ e $B$ são <strong>independentes</strong> se $P(A \cap B) = P(A)P(B)$ (logo $A$ também é independente de $B^c$, e $A^c$ de $B^c$).</p>
              <p>Para três eventos $A, B, C$, a <strong>independência mútua</strong> exige TODAS as equações aos pares <strong>E</strong> a equação tripla $P(A\cap B\cap C) = P(A)P(B)P(C)$.</p>`,
              warning: r`<strong>Disjuntos $\neq$ Independentes!</strong> Se $A \cap B = \emptyset$ e ambos têm probabilidade positiva ($P(A) > 0, P(B) > 0$), eles são fortemente <em>dependentes</em>: se $A$ ocorre, $B$ tem chance zero de ocorrer!`
            },
            example: {
              title: 'Exemplo Guiado · 4 Bolas Numeradas/Rotuladas',
              body: r`<p>Uma urna tem 4 bolas: $\{a, b, c, d\}$, equiprováveis ($1/4$ cada). Sejam $E_1=\{a,b\}$, $E_2=\{a,c\}$ e $E_3=\{a,d\}$.</p>
              <p>Cada evento tem $P(E_i) = 1/2$, e cada par tem $P(E_i \cap E_j) = P(\{a\}) = 1/4 = \frac{1}{2}\cdot\frac{1}{2}$ (independentes 2 a 2!).</p>
              <p>Porém $P(E_1 \cap E_2 \cap E_3) = P(\{a\}) = \frac{1}{4} \neq \frac{1}{8}$: <strong>não são mutuamente independentes</strong>!</p>`
            },
            fixations: [
              {
                id: 'p1_m2_d1_f1',
                level: 1,
                source: 'Aquecimento · Disjuntos e Independência',
                prompt: r`Quando dois eventos mutuamente exclusivos (disjuntos, $A \cap B = \emptyset$) podem ser independentes?`,
                hints: [
                  r`Iguale $P(A \cap B) = 0$ a $P(A)P(B)$.`
                ],
                options: [
                  r`Somente quando pelo menos um deles tiver probabilidade zero ($P(A)=0$ ou $P(B)=0$).`,
                  r`Sempre que $P(A) + P(B) = 1$.`,
                  r`Nunca, em nenhuma hipótese.`,
                  r`Sempre que $P(A) = P(B) = 1/2$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Um produto de dois números reais é zero se e somente se pelo menos um fator é zero.`,
                  steps: [
                    r`$A \cap B = \emptyset \implies P(A \cap B) = 0$.`,
                    r`Para haver independência, $P(A)P(B) = 0 \iff P(A)=0 \text{ ou } P(B)=0$.`
                  ],
                  pitfalls: r`Confundir eventos disjuntos com eventos independentes é o erro mais clássico de Probabilidade 1.`
                }
              },
              {
                id: 'p1_m2_d1_f2',
                level: 2,
                source: 'Aplicação · Limite na Independência 2 a 2',
                prompt: r`Sejam $A, B, C$ três eventos independentes dois a dois com $P(A)=P(B)=P(C)=x$ e $A \cap B \cap C = \emptyset$. Qual é o maior valor possível de $x$?`,
                hints: [
                  r`Note que $A \cap B$ e $A \cap C$ são subconjuntos disjuntos dentro de $A$ (pois $A\cap B\cap C = \emptyset$)!`
                ],
                options: [
                  r`$x = 1/3$`,
                  r`$x = 1/2$`,
                  r`$x = 1/\sqrt{2}$`,
                  r`$x = 2/3$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como $A \cap B \cap C = \emptyset$, $(A \cap B)$ e $(A \cap C)$ são disjuntos dentro de $A$, então a soma de suas probabilidades não pode passar de $P(A)$.`,
                  steps: [
                    r`$P(A \cap B) = x^2$ e $P(A \cap C) = x^2$, com $(A\cap B)\cap(A\cap C) = A\cap B\cap C = \emptyset$.`,
                    r`Logo $x^2 + x^2 \le P(A) = x \implies 2x^2 \le x \implies x \le 1/2$.`
                  ],
                  pitfalls: r`Aplicar $P(A \cup B \cup C) = 3x - 3x^2 \le 1$, que vale para todo $x \in [0,1]$ e não detecta a restrição $2x^2 \le x$!`
                }
              }
            ]
          },
          {
            id: 'p1_m2_d2',
            shortTitle: 'Sistemas & Prob. Total',
            title: 'Degrau 2 · Sistemas em Série/Paralelo e Lei da Probabilidade Total',
            concept: {
              body: r`<p>Para componentes independentes onde cada um funciona com probabilidade $p$:</p>
              <ul>
                <li><strong>Em série</strong>: funciona se todos funcionarem $\implies p^k$.</li>
                <li><strong>Em paralelo</strong>: funciona se pelo menos um funcionar $\implies 1 - (1-p)^k$.</li>
              </ul>
              <p><strong>Lei da Probabilidade Total</strong>: se $\{B_1,\dots,B_m\}$ particiona $\Omega$, então $P(A) = \sum_{j=1}^m P(A \mid B_j)P(B_j)$.</p>`,
              intuition: r`Em sistemas mistos, reduza de dentro para fora: resolva primeiro um bloco paralelo/série interno e depois combine com o restante.`
            },
            example: {
              title: 'Exemplo Guiado · 3 Máquinas e Taxa Global de Defeito',
              body: r`<p>Máquinas $M_1, M_2, M_3$ produzem $30\%, 30\%, 40\%$ das peças, com taxas de defeito $4\%, 3\%, 2\%$.</p>
              <p>$P(D) = 0{,}30(0{,}04) + 0{,}30(0{,}03) + 0{,}40(0{,}02) = 0{,}012 + 0{,}009 + 0{,}008 = 0{,}029 = 2{,}9\%$.</p>`
            },
            fixations: [
              {
                id: 'p1_m2_d2_f1',
                level: 1,
                source: 'Aquecimento · Sistema Misto Série-Paralelo',
                prompt: r`Um sistema tem o componente $1$ ligado em <strong>série</strong> com um bloco em <strong>paralelo</strong> formado pelos componentes $2$ e $3$. Se cada componente funciona independentemente com probabilidade $p$, qual a confiabilidade do sistema?`,
                hints: [
                  r`Calcule primeiro a confiabilidade do bloco paralelo $(2 \text{ ou } 3)$, e multiplique pela do componente $1$.`
                ],
                options: [
                  r`$1 - (1-p)^3$`,
                  r`$p^3$`,
                  r`$p \big[1 - (1-p)^2\big] = 2p^2 - p^3$`,
                  r`$1 - (1-p^2)^2$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`O sistema funciona se e somente se $1$ funciona E (2 ou 3 funciona).`,
                  steps: [
                    r`Bloco paralelo $\{2,3\}$: $1 - (1-p)^2 = 2p - p^2$.`,
                    r`Em série com $1$: $p(2p - p^2) = 2p^2 - p^3$.`
                  ],
                  pitfalls: r`$1 - (1-p^2)^2$ corresponde a dois ramos em paralelo onde cada ramo tem dois componentes em série.`
                }
              },
              {
                id: 'p1_m2_d2_f2',
                level: 2,
                source: 'Aplicação · Bayes com Condicional Inversa',
                prompt: r`Num grupo, $40\%$ são homens e $60\%$ são mulheres. Sabe-se que $50\%$ dos homens fumam e $30\%$ das mulheres fumam. Sorteando um fumante ao acaso, qual a probabilidade de ser homem?`,
                hints: [
                  r`Calcule primeiro $P(\text{Fuma}) = 0{,}40\cdot 0{,}50 + 0{,}60\cdot 0{,}30$ e depois divida a fatia masculina pelo total.`
                ],
                options: [
                  r`$0{,}50$`,
                  r`$0{,}20$`,
                  r`$0{,}40$`,
                  r`$\frac{20}{38} = \frac{10}{19} \approx 52{,}6\%$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Aplicamos o Teorema de Bayes ponderando a proporção de fumantes em cada subgrupo.`,
                  steps: [
                    r`$P(H \cap F) = 0{,}40 \cdot 0{,}50 = 0{,}20$; $P(M \cap F) = 0{,}60 \cdot 0{,}30 = 0{,}18$.`,
                    r`$P(F) = 0{,}20 + 0{,}18 = 0{,}38 \implies P(H \mid F) = \frac{0{,}20}{0{,}38} = \frac{10}{19}$.`
                  ],
                  pitfalls: r`Responder $0{,}50$ confunde $P(F \mid H)$ com $P(H \mid F)$.`
                }
              }
            ]
          },
          {
            id: 'p1_m2_d3',
            shortTitle: 'Teorema de Bayes',
            title: 'Degrau 3 · Teorema de Bayes e Falácia da Taxa Base',
            concept: {
              body: r`<p>O <strong>Teorema de Bayes</strong> atualiza a probabilidade de uma hipótese $A_k$ após observar uma evidência $E$:</p>
              $$P(A_k \mid E) = \frac{P(E \mid A_k)\, P(A_k)}{\sum_{j} P(E \mid A_j)\, P(A_j)}.$$`,
              intuition: r`Mesmo um teste com $99\%$ de acurácia gera maioria de falsos positivos quando a doença é muito rara ($0{,}5\%$): a pequena fração de sadios ($99{,}5\%$) vezes $1\%$ de erro ainda supera a massa de doentes!`
            },
            visualizer: { type: 'bayesTree' },
            example: {
              title: 'Exemplo Guiado · Chute em Múltipla Escolha',
              body: r`<p>Um aluno sabe a questão com probabilidade $p$; se não souber ($1-p$), chuta entre $n$ alternativas (acerta com $1/n$).</p>
              <p>Dado que acertou, a chance de que ele realmente sabia é $P(S \mid A) = \frac{p \cdot 1}{p\cdot 1 + (1-p)\cdot\frac{1}{n}} = \frac{np}{np + 1 - p}$.</p>`
            },
            fixations: [
              {
                id: 'p1_m2_d3_f1',
                level: 1,
                source: 'Aquecimento · Limite no Teste de Múltipla Escolha',
                prompt: r`Na fórmula $P(\text{Sabia} \mid \text{Acertou}) = \frac{p}{p + (1-p)/n}$ para $n$ alternativas, o que ocorre quando $n \to \infty$ (para $p > 0$)?`,
                hints: [
                  r`Quando $n \to \infty$, o termo $(1-p)/n \to 0$.`
                ],
                options: [
                  r`Converge para $1$ (acertar no chute torna-se impossível, então todo acerto indica conhecimento).`,
                  r`Converge para $p$.`,
                  r`Converge para $0$.`,
                  r`Converge para $1/2$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Com infinitas opções, a probabilidade de acertar chutando vai a zero.`,
                  steps: [
                    r`$\lim_{n\to\infty} \frac{p}{p + (1-p)/n} = \frac{p}{p + 0} = 1$.`
                  ],
                  pitfalls: r`Confundir o limite $n \to \infty$ com o limite $p \to 0$ (no qual $P(S \mid A) \to 0$).`
                }
              },
              {
                id: 'p1_m2_d3_f2',
                level: 2,
                source: 'Aplicação · Teste Diagnóstico de Doença Rara',
                prompt: r`Uma doença afeta $0{,}5\%$ da população. Um exame detecta $95\%$ dos doentes (sensibilidade) e dá falso positivo em $1\%$ dos sadios. Se uma pessoa testa positivo, qual a probabilidade aproximada de estar realmente doente?`,
                hints: [
                  r`Calcule $P(+ \cap D) = 0{,}005 \times 0{,}95$ e $P(+ \cap D^c) = 0{,}995 \times 0{,}01$.`
                ],
                options: [
                  r`$95{,}0\%$`,
                  r`$32{,}3\%$`,
                  r`$50{,}0\%$`,
                  r`$0{,}5\%$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A taxa base muito baixa ($0{,}5\%$) faz os falsos positivos pesarem mais que os verdadeiros positivos.`,
                  steps: [
                    r`$P(D \cap +) = 0{,}005 \cdot 0{,}95 = 0{,}00475$.`,
                    r`$P(D^c \cap +) = 0{,}995 \cdot 0{,}01 = 0{,}00995$.`,
                    r`$P(D \mid +) = \frac{0{,}00475}{0{,}00475 + 0{,}00995} = \frac{0{,}00475}{0{,}01470} \approx 32{,}3\%$.`
                  ],
                  pitfalls: r`Responder $95\%$ ou $99\%$ ignora completamente a prevalência prévia de $0{,}5\%$.`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p1_m2_cx1',
            title: 'Paradoxo das Três Caixas de Bertrand',
            represents: 'Arquétipo: Armadilha clássica de probabilidade condicional em caixas simétricas',
            statement: r`Temos 3 caixas idênticas, cada uma com 2 moedas: a Caixa 1 tem 2 moedas de ouro (OO), a Caixa 2 tem 1 de ouro e 1 de prata (OP), e a Caixa 3 tem 2 de prata (PP). Você escolhe uma caixa ao acaso e retira uma moeda ao acaso dela — e ela é de <strong>ouro</strong>.`,
            checkpoints: [
              {
                id: 'p1_m2_cx1_s1',
                title: 'Etapa 1: Probabilidade da 1ª moeda ser ouro',
                prompt: r`Antes de olhar a 2ª moeda, qual era a probabilidade inicial $P(O_1)$ de a primeira moeda retirada ser de ouro?`,
                hints: [
                  r`Aplique a Probabilidade Total nas 3 caixas (cada caixa tem chance $1/3$).`
                ],
                options: [
                  r`$1/3$`,
                  r`$2/3$`,
                  r`$1/2$`,
                  r`$3/4$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`No total há $6$ moedas (3 de ouro e 3 de prata), todas igualmente prováveis de serem sorteadas primeiro.`,
                  steps: [
                    r`$P(O_1) = \frac{1}{3}(1) + \frac{1}{3}\left(\frac{1}{2}\right) + \frac{1}{3}(0) = \frac{1}{2}$.`
                  ],
                  pitfalls: r`Achar que é $2/3$ por existirem duas caixas com ouro.`
                }
              },
              {
                id: 'p1_m2_cx1_s2',
                title: 'Etapa 2: Atualizar para a Caixa OO via Bayes',
                prompt: r`Sabendo que a 1ª moeda retirada foi de ouro ($O_1$), qual a probabilidade de termos escolhido a Caixa 1 (OO)?`,
                hints: [
                  r`Use Bayes: $P(\text{Caixa 1} \mid O_1) = \frac{P(O_1 \mid \text{Caixa 1})P(\text{Caixa 1})}{P(O_1)}$.`
                ],
                options: [
                  r`$1/2$`,
                  r`$1/3$`,
                  r`$3/4$`,
                  r`$2/3$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A Caixa 1 tem o DOBRO de moedas de ouro da Caixa 2, logo tirar ouro favorece a Caixa 1 na razão $2:1$.`,
                  steps: [
                    r`$P(\text{Caixa 1} \mid O_1) = \frac{1 \cdot (1/3)}{1/2} = \frac{2}{3}$.`
                  ],
                  pitfalls: r`Pensar que sobraram apenas Caixa 1 e Caixa 2 e dizer $1/2$ (elas não têm a mesma verossimilhança de gerar $O_1$!).`
                }
              },
              {
                id: 'p1_m2_cx1_s3',
                title: 'Etapa 3: Probabilidade da outra moeda também ser ouro',
                prompt: r`Portanto, dado que a moeda retirada foi de ouro, qual é a probabilidade de a <strong>outra moeda da mesma caixa</strong> também ser de ouro?`,
                hints: [
                  r`A outra moeda só é de ouro se estivermos na Caixa 1 (OO)!`
                ],
                options: [
                  r`$2/3$`,
                  r`$1/2$`,
                  r`$1/3$`,
                  r`$5/6$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A outra moeda é de ouro se e somente se a caixa sorteada foi a Caixa 1 (OO).`,
                  steps: [
                    r`$P(O_2 \mid O_1) = P(\text{Caixa 1} \mid O_1) = \frac{2}{3}$.`
                  ],
                  pitfalls: r`O erro clássico ($1/2$) trata as 2 caixas sobreviventes como equiprováveis, esquecendo que você tirou uma moeda específica de ouro (há 2 maneiras de tirar ouro da Caixa OO contra 1 da Caixa OP).`
                }
              }
            ]
          },
          {
            id: 'p1_m2_cx2',
            title: 'Produção em 3 Máquinas e Bayes Inverso',
            represents: 'Arquétipo: Probabilidade Total + Bayes em controle de qualidade',
            statement: r`Uma fábrica opera com três máquinas $A, B, C$ que respondem por $30\%, 30\%$ e $40\%$ da produção total, com taxas de defeito de $4\%, 3\%$ e $2\%$, respectivamente.`,
            checkpoints: [
              {
                id: 'p1_m2_cx2_s1',
                title: 'Etapa 1: Taxa global de peças defeituosas',
                prompt: r`Qual é a probabilidade total $P(D)$ de uma peça sorteada ao acaso na produção ser defeituosa?`,
                hints: [
                  r`Pondere as taxas de defeito pelas fatias de produção.`
                ],
                options: [
                  r`$3{,}0\%$`,
                  r`$2{,}9\%$`,
                  r`$9{,}0\%$`,
                  r`$2{,}5\%$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Aplicamos a Lei da Probabilidade Total nas três máquinas.`,
                  steps: [
                    r`$P(D) = 0{,}30(0{,}04) + 0{,}30(0{,}03) + 0{,}40(0{,}02) = 0{,}012 + 0{,}009 + 0{,}008 = 0{,}029 = 2{,}9\%$.`
                  ],
                  pitfalls: r`Fazer média simples $(4\%+3\%+2\%)/3 = 3\%$ ignora que $C$ produz mais ($40\%$).`
                }
              },
              {
                id: 'p1_m2_cx2_s2',
                title: 'Etapa 2: Origem mais provável de um defeito',
                prompt: r`Dado que uma peça sorteada É defeituosa, qual é a probabilidade de ela ter sido produzida pela máquina $A$?`,
                hints: [
                  r`Divida a contribuição de $A$ ($0{,}012$) por $P(D) = 0{,}029$.`
                ],
                options: [
                  r`$40{,}0\%$`,
                  r`$30{,}0\%$`,
                  r`$12/29 \approx 41{,}4\%$`,
                  r`$4{,}0\%$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A máquina $A$ contribui com $0{,}012$ dentro do total $0{,}029$ de defeitos.`,
                  steps: [
                    r`$P(A \mid D) = \frac{0{,}012}{0{,}029} = \frac{12}{29} \approx 41{,}38\%$.`
                  ],
                  pitfalls: r`Responder $0{,}012$ dá a probabilidade conjunta $P(A\cap D)$, não a condicional.`
                }
              },
              {
                id: 'p1_m2_cx2_s3',
                title: 'Etapa 3: Peça não defeituosa vinda de C',
                prompt: r`Qual a probabilidade de uma peça sorteada NÃO ser defeituosa e ter sido produzida pela máquina $C$?`,
                hints: [
                  r`Aqui pedimos a probabilidade CONJUNTA $P(D^c \cap C) = P(D^c \mid C)P(C)$.`
                ],
                options: [
                  r`$0{,}40 \times 0{,}02 = 0{,}008$`,
                  r`$1 - 0{,}029 = 0{,}971$`,
                  r`$0{,}98 / 0{,}971$`,
                  r`$0{,}40 \times 0{,}98 = 0{,}392$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como o enunciado pede "não ser defeituosa E vir de $C$", é uma interseção direta, não uma condicional.`,
                  steps: [
                    r`$P(D^c \cap C) = P(C) P(D^c \mid C) = 0{,}40 \times (1 - 0{,}02) = 0{,}392$.`
                  ],
                  pitfalls: r`Dividir por $P(D^c)$ seria $P(C \mid D^c)$, diferente de $P(D^c \cap C)$.`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // MÓDULO 3 — VARIÁVEIS ALEATÓRIAS, FDA E NORMALIZAÇÃO
      // =========================================================================
      {
        id: 'p1_m3',
        title: 'Variáveis Aleatórias, FDA (F_X) e Normalização',
        listRef: 'Variáveis Aleatórias & FDA',
        description: 'Extraia probabilidades pontuais de saltos da FDA, normalize funções de probabilidade e densidades contínuas e classifique VAs discretas, contínuas e mistas.',
        steps: [
          {
            id: 'p1_m3_d1',
            shortTitle: 'FDA e Saltos Discretos',
            title: 'Degrau 1 · Função de Distribuição Acumulada $F_X(x)$ e Saltos',
            concept: {
              body: r`<p>Para qualquer variável aleatória $X$, a FDA é $F_X(x) = P(X \le x)$, sendo não-decrescente, contínua à direita, com $\lim_{x\to-\infty}F_X(x)=0$ e $\lim_{x\to+\infty}F_X(x)=1$.</p>
              <p><strong>Fórmula de salto</strong>: a probabilidade pontual em $x$ é o tamanho do salto da FDA:</p>
              $$P(X = x) = F_X(x) - F_X(x^-), \quad \text{onde } F_X(x^-) = P(X < x).$$`,
              warning: r`Cuidado com a diferença entre $P(X \ge x) = 1 - F_X(x^-)$ e $P(X > x) = 1 - F_X(x)$ quando $X$ tem salto em $x$!`
            },
            example: {
              title: 'Exemplo Guiado · Lendo saltos numa FDA em escada',
              body: r`<p>Se $F(x) = 0$ ($x < 0$), $0{,}2$ ($0 \le x < 1$), $0{,}7$ ($1 \le x < 2$) e $1$ ($x \ge 2$):</p>
              <p>$P(X = 1) = F(1) - F(1^-) = 0{,}7 - 0{,}2 = 0{,}5$. E $P(X \ge 1) = 1 - F(1^-) = 1 - 0{,}2 = 0{,}8$!</p>`
            },
            fixations: [
              {
                id: 'p1_m3_d1_f1',
                level: 1,
                source: 'Aquecimento · Lendo Probabilidades na FDA',
                prompt: r`Para uma VA com saltos em $0, 1, 2$ dada por $F(0)=0{,}25$, $F(1)=0{,}65$ e $F(2)=1$, quanto valem $P(X = 1)$ e $P(X \ge 1)$?`,
                hints: [
                  r`Use $P(X=1) = F(1) - F(1^-)$ e $P(X \ge 1) = 1 - P(X < 1)$.`
                ],
                options: [
                  r`$P(X=1) = 0{,}40$ e $P(X \ge 1) = 0{,}75$`,
                  r`$P(X=1) = 0{,}65$ e $P(X \ge 1) = 0{,}35$`,
                  r`$P(X=1) = 0{,}40$ e $P(X \ge 1) = 0{,}35$`,
                  r`$P(X=1) = 0{,}35$ e $P(X \ge 1) = 0{,}65$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como $X$ é discreta em $\{0,1,2\}$, $F(1^-) = F(0) = 0{,}25$.`,
                  steps: [
                    r`$P(X=1) = F(1) - F(1^-) = 0{,}65 - 0{,}25 = 0{,}40$.`,
                    r`$P(X \ge 1) = 1 - F(1^-) = 1 - 0{,}25 = 0{,}75$.`
                  ],
                  pitfalls: r`Fazer $1 - F(1) = 0{,}35$ calcula $P(X > 1)$, excluindo o ponto $X = 1$.`
                }
              },
              {
                id: 'p1_m3_d1_f2',
                level: 2,
                source: 'Aplicação · Classificação (Discreta, Contínua, Mista)',
                prompt: r`Se $F_X(x)$ vale $0$ para $x < 0$, $\frac{x}{2}$ para $0 \le x < 1$, e $1$ para $x \ge 1$, como classificamos $X$ e quanto vale $P(X = 1)$?`,
                hints: [
                  r`Verifique se $F_X(x)$ é contínua em $x = 1$: compare $F_X(1^-)$ com $F_X(1)$.`
                ],
                options: [
                  r`Contínua, com $P(X=1) = 0$.`,
                  r`Mista, com salto $P(X=1) = 1 - 1/2 = 1/2$ e parte contínua uniforme em $[0,1)$.`,
                  r`Discreta, concentrada apenas em $0$ e $1$.`,
                  r`Função inválida pois $\lim_{x\to 1^-} F(x) \neq F(1)$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Uma FDA pode ter saltos e continuar válida (basta ser contínua à direita!); partes inclinadas dão componente contínua e saltos dão massa pontual.`,
                  steps: [
                    r`Em $x=1$: $F_X(1^-) = \lim_{x\to 1^-} \frac{x}{2} = 0{,}5$, enquanto $F_X(1) = 1$.`,
                    r`Logo $P(X=1) = 1 - 0{,}5 = 0{,}5$, e em $[0,1)$ a massa restante ($0{,}5$) espalha-se continuamente.`
                  ],
                  pitfalls: r`Achar que uma FDA precisa ser contínua à esquerda também (só continuidade à direita é exigida!).`
                }
              }
            ]
          },
          {
            id: 'p1_m3_d2',
            shortTitle: 'Normalização de FP e FDP',
            title: 'Degrau 2 · Condições de Normalização em VAs Discretas e Contínuas',
            concept: {
              body: r`<p>Para determinar constantes desconhecidas:</p>
              <ul>
                <li><strong>Discreta</strong>: $p(x) \ge 0$ e $\sum_x p(x) = 1$ (use série geométrica $\sum_{k=1}^\infty r^{k-1} = \frac{1}{1-r}$ para $|r| < 1$).</li>
                <li><strong>Contínua</strong>: $f(x) \ge 0$ e $\int_{-\infty}^\infty f(x)\,dx = 1$.</li>
              </ul>`,
              intuition: r`Em densidades com exponenciais compostas como $c x^2 e^{-x^3}$, faça a substituição $u = x^3$ ($du = 3x^2 dx$) e a integral sai em uma linha!`
            },
            example: {
              title: 'Exemplo Guiado · Normalizando FP Geométrica',
              body: r`<p>Para $p(x) = k(1-\theta)^{x-1}$ em $x = 1, 2, 3, \dots$ ($0 < \theta < 1$):</p>
              <p>$\sum_{x=1}^\infty k(1-\theta)^{x-1} = \frac{k}{1-(1-\theta)} = \frac{k}{\theta} = 1 \implies k = \theta$.</p>`
            },
            fixations: [
              {
                id: 'p1_m3_d2_f1',
                level: 1,
                source: 'Aquecimento · Normalização Contínua por Substituição',
                prompt: r`Para que $f(x) = c\, x^2 e^{-x^3}$ ($x > 0$, e $0$ fora) seja uma função densidade de probabilidade válida, quanto deve valer $c$?`,
                hints: [
                  r`Faça $u = x^3 \implies du = 3x^2\,dx$ na integral $\int_0^\infty c x^2 e^{-x^3}dx = 1$.`
                ],
                options: [
                  r`$c = 1$`,
                  r`$c = 1/3$`,
                  r`$c = 3$`,
                  r`$c = 6$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A derivada do expoente $-x^3$ é $-3x^2$, faltando apenas o fator $3$ para completar o diferencial exato.`,
                  steps: [
                    r`$\int_0^\infty c x^2 e^{-x^3}\,dx = \frac{c}{3}\int_0^\infty e^{-u}\,du = \frac{c}{3}(1) = 1 \implies c = 3$.`
                  ],
                  pitfalls: r`Inverter para $c = 1/3$ ao fazer a substituição $dx = du/(3x^2)$.`
                }
              },
              {
                id: 'p1_m3_d2_f2',
                level: 2,
                source: 'Aplicação · Suporte Trigonométrico e Exponencial Deslocada',
                prompt: r`Considere duas densidades: (1) $f_1(x) = \cos x$ para $0 < x < c$ (e $0$ fora); (2) $f_2(x) = \frac{1}{a}e^{-(x-b)/c}$ para $x \ge b$. Quais condições tornam ambas válidas?`,
                hints: [
                  r`Em (1), integre $\cos x$ de $0$ até $c$ e lembre que $\cos x \ge 0$ exige $c \le \pi/2$. Em (2), integre de $b$ a $\infty$.`
                ],
                options: [
                  r`(1) $c = \pi$; (2) $a = b > 0$.`,
                  r`(1) $c = 5\pi/2$; (2) $a = -c$.`,
                  r`(1) $c = 1$; (2) $a = 1$ qualquer que seja $c$.`,
                  r`(1) $c = \pi/2$; (2) $a = c > 0$ (para qualquer $b \in \mathbb{R}$).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Além da integral igual a $1$, uma fdp nunca pode assumir valores negativos!`,
                  steps: [
                    r`(1) $\int_0^c \cos x\,dx = \sin c = 1$, e como $\cos x \ge 0$ em $(0, c)$, a única solução válida é $c = \pi/2$ (não $5\pi/2$).`,
                    r`(2) $\int_b^\infty \frac{1}{a}e^{-(x-b)/c}\,dx = \frac{c}{a} = 1 \implies a = c > 0$, independentemente do deslocamento $b$.`
                  ],
                  pitfalls: r`Aceitar $c = 5\pi/2$ em $\sin c = 1$ viola $f_1(x) \ge 0$ entre $\pi/2$ e $3\pi/2$.`
                }
              }
            ]
          },
          {
            id: 'p1_m3_d3',
            shortTitle: 'Desigualdades da FDA & Quantis',
            title: 'Degrau 3 · Propriedades Algébricas da FDA, Quantis e Condicionais',
            concept: {
              body: r`<p>Em variáveis contínuas, $P(X=x)=0$ sempre, a FDA é contínua e estritamente crescente no suporte, e o <strong>quantil de ordem $q \in (0,1)$</strong> resolve $F_X(x_q) = q$.</p>
              <p>Para probabilidades condicionais em eventos contínuos: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, integrando $f_X$ nos intervalos correspondentes.</p>`,
              intuition: r`Com $F_X$ explícita, você evita reintegrar $f_X$ toda hora: $P(a < X < b) = F_X(b) - F_X(a)$!`
            },
            example: {
              title: 'Exemplo Guiado · Prova algébrica com FDA',
              body: r`<p>Para qualquer FDA $F$ e $a < b$, vale $F(b) - F(a) \ge \frac{1}{2}\big[F^2(b) - F^2(a)\big]$?</p>
              <p>Fatorando: $F^2(b)-F^2(a) = [F(b)-F(a)][F(b)+F(a)]$. Como $0 \le F(a) \le F(b) \le 1$, temos $\frac{F(b)+F(a)}{2} \le 1$ e $F(b)-F(a) \ge 0$, logo a desigualdade é sempre verdadeira!</p>`
            },
            fixations: [
              {
                id: 'p1_m3_d3_f1',
                level: 1,
                source: 'Aquecimento · 1º Quartil via FDA',
                prompt: r`Seja $X$ com fdp $f(x) = 3x^2$ para $-1 < x < 0$ (e $0$ fora). Qual é o 1º quartil $q_{0{,}25}$ de $X$?`,
                hints: [
                  r`Calcule $F(x) = \int_{-1}^x 3t^2\,dt = x^3 + 1$ para $x \in [-1, 0]$ e resolva $F(q) = 0{,}25$.`
                ],
                options: [
                  r`$-(0{,}75)^{1/3} \approx -0{,}909$`,
                  r`$(0{,}25)^{1/3} \approx 0{,}630$`,
                  r`$-(0{,}25)^{1/3} \approx -0{,}630$`,
                  r`$-0{,}75$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como o suporte é $[-1, 0]$, a FDA começa em $F(-1) = 0$ e termina em $F(0) = 1$, garantindo que todos os quartis sejam negativos.`,
                  steps: [
                    r`$F(x) = \int_{-1}^x 3t^2\,dt = x^3 - (-1)^3 = x^3 + 1$.`,
                    r`$q^3 + 1 = 0{,}25 \implies q^3 = -0{,}75 \implies q = -(0{,}75)^{1/3}$.`
                  ],
                  pitfalls: r`Integrar a partir de $0$ em vez de $-1$ gera $x^3 = 0{,}25$, que nem pertence ao suporte $[-1,0]$!`
                }
              },
              {
                id: 'p1_m3_d3_f2',
                level: 2,
                source: 'Aplicação · FDA por Partes e Continuidade',
                prompt: r`Para a função por partes $F(x) = 0$ ($x < 0$), $F(x) = a x^2$ ($0 \le x < 1$), $F(x) = b x + c$ ($1 \le x < 2$) e $F(x) = 1$ ($x \ge 2$), quais valores de $a, b, c$ tornam $X$ uma VA <strong>contínua</strong> com $P(X \le 1) = 1/4$?`,
                hints: [
                  r`Continuidade em $x=1$ dá $a = b + c = 1/4$; continuidade em $x=2$ dá $2b + c = 1$.`
                ],
                options: [
                  r`$a = 1/4,\; b = 1/2,\; c = -1/4$`,
                  r`$a = 1/4,\; b = 3/4,\; c = -1/2$`,
                  r`$a = 1/2,\; b = 1/2,\; c = 0$`,
                  r`$a = 1/4,\; b = 1/4,\; c = 0$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Para $X$ ser contínua, $F$ não pode ter saltos em $x=1$ nem em $x=2$.`,
                  steps: [
                    r`Em $x=1$: $F(1^-) = a = 1/4$ e $F(1) = b + c = 1/4$.`,
                    r`Em $x=2$: $F(2^-) = 2b + c = F(2) = 1$.`,
                    r`Subtraindo $(2b+c)-(b+c)$: $b = 1 - 1/4 = 3/4$, e logo $c = 1/4 - 3/4 = -1/2$.`
                  ],
                  pitfalls: r`Esquecer de impor continuidade em $x=2$ (deixaria um salto em $2$, tornando $X$ mista!).`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p1_m3_cx1',
            title: 'Soma de Dois Dados e Função de Probabilidade Triangular',
            represents: 'Arquétipo: Fórmula fechada discreta e probabilidade condicionada',
            statement: r`Lançam-se dois dados equilibrados de 6 faces e define-se a soma $S = D_1 + D_2 \in \{2, 3, \dots, 12\}$.`,
            checkpoints: [
              {
                id: 'p1_m3_cx1_s1',
                title: 'Etapa 1: Expressão fechada para p(s)',
                prompt: r`Qual fórmula fechada descreve exatamente $P(S = s)$ para todo $s \in \{2, \dots, 12\}$?`,
                hints: [
                  r`Teste $s=7$ (6 casos), $s=6$ e $s=8$ (5 casos), $s=2$ e $s=12$ (1 caso).`
                ],
                options: [
                  r`$p(s) = \frac{s - 1}{36}$`,
                  r`$p(s) = \frac{|s - 7|}{36}$`,
                  r`$p(s) = \frac{6 - |s - 7|}{36}$`,
                  r`$p(s) = \frac{1}{11}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A distribuição da soma cresce linearmente até o pico $s=7$ ($6/36$) e decresce simetricamente.`,
                  steps: [
                    r`Em $s=7$: $\frac{6 - 0}{36} = \frac{6}{36}$. Em $s=2$ ou $12$: $\frac{6 - 5}{36} = \frac{1}{36}$.`
                  ],
                  pitfalls: r`Usar $1/11$ (uniforme) esquece que somas como $7$ têm muito mais pares $(d_1,d_2)$ que $2$ ou $12$.`
                }
              },
              {
                id: 'p1_m3_cx1_s2',
                title: 'Etapa 2: Probabilidade de soma par ou maior que 9',
                prompt: r`Quanto vale $P(S \ge 10)$?`,
                hints: [
                  r`Some os casos de $S \in \{10, 11, 12\}$.`
                ],
                options: [
                  r`$1/12$`,
                  r`$3/36$`,
                  r`$1/4$`,
                  r`$6/36 = 1/6$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Somamos $p(10)+p(11)+p(12)$ diretamente pela simetria.`,
                  steps: [
                    r`$p(10) = 3/36,\; p(11) = 2/36,\; p(12) = 1/36 \implies \frac{3+2+1}{36} = \frac{6}{36} = \frac{1}{6}$.`
                  ],
                  pitfalls: r`Contar $S=9$ junto daria $10/36$ em vez de $6/36$.`
                }
              },
              {
                id: 'p1_m3_cx1_s3',
                title: 'Etapa 3: Esperança e simetria de S',
                prompt: r`Sem precisar multiplicar os $11$ valores, quanto vale $E[S]$ pela simetria em torno de $7$?`,
                hints: [
                  r`Para toda distribuição simétrica em torno de $c$, se $E[S]$ existe, $E[S] = c$.`
                ],
                options: [
                  r`$7$`,
                  r`$6$`,
                  r`$6{,}5$`,
                  r`$7{,}5$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`$p(7-k) = p(7+k)$ para todo $k$, logo o centro de massa é $7$.`,
                  steps: [
                    r`Também via linearidade: $E[D_1 + D_2] = 3{,}5 + 3{,}5 = 7$.`
                  ],
                  pitfalls: r`Não há erro aqui se lembrar que a simetria fixa imediatamente a média.`
                }
              }
            ]
          },
          {
            id: 'p1_m3_cx2',
            title: 'Condicional Contínua em f(x) = 3x² no Intervalo [-1, 0]',
            represents: 'Arquétipo: Densidade em domínio negativo e probabilidade condicional',
            statement: r`Seja $X$ uma variável aleatória contínua com densidade $f(x) = c\,x^2$ para $-1 < x < 0$, e $0$ caso contrário.`,
            checkpoints: [
              {
                id: 'p1_m3_cx2_s1',
                title: 'Etapa 1: Constante c e FDA F(x)',
                prompt: r`Qual é o valor de $c$ e a expressão da FDA $F(x)$ para $x \in [-1, 0]$?`,
                hints: [
                  r`Integre $c x^2$ de $-1$ até $0$ para achar $c$, e de $-1$ até $x$ para achar $F(x)$.`
                ],
                options: [
                  r`$c = 3$ e $F(x) = x^3$`,
                  r`$c = 3$ e $F(x) = x^3 + 1$`,
                  r`$c = -3$ e $F(x) = 1 - x^3$`,
                  r`$c = 1/3$ e $F(x) = (x^3+1)/9$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A integral começa em $-1$, onde $F(-1)=0$, e termina em $0$, onde $F(0)=1$.`,
                  steps: [
                    r`$\int_{-1}^0 c x^2\,dx = c\left[0 - (-1)/3\right] = c/3 = 1 \implies c = 3$.`,
                    r`$F(x) = \int_{-1}^x 3t^2\,dt = x^3 + 1$.`
                  ],
                  pitfalls: r`Esquecer o $+1$ deixa $F(-1) = -1$ em vez de $0$!`
                }
              },
              {
                id: 'p1_m3_cx2_s2',
                title: 'Etapa 2: Probabilidade condicional P(X > b | X < b/2)',
                prompt: r`Para um número fixo $b \in (-1, 0)$, note que $b < b/2 < 0$. Quanto vale $P(X > b \mid X < b/2)$?`,
                hints: [
                  r`A interseção $\{X > b\} \cap \{X < b/2\}$ é o intervalo $(b, b/2)$, e use $F(x) = x^3 + 1$!`
                ],
                options: [
                  r`$\frac{1 - b^3}{1 + (b/2)^3}$`,
                  r`$\frac{(b/2)^3 - b^3}{b^3 + 1}$`,
                  r`$\frac{(b/2)^3 - b^3}{1 + (b/2)^3}$`,
                  r`$0$, pois $b > b/2$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $b$ é negativo, $b < b/2 < 0$! Assim $(b, b/2)$ é não vazio.`,
                  steps: [
                    r`$P(b < X < b/2) = F(b/2) - F(b) = \left[(b/2)^3 + 1\right] - \left[b^3 + 1\right] = (b/2)^3 - b^3$.`,
                    r`$P(X < b/2) = F(b/2) = 1 + (b/2)^3$.`,
                    r`Logo $P(X > b \mid X < b/2) = \frac{(b/2)^3 - b^3}{1 + (b/2)^3}$.`
                  ],
                  pitfalls: r`Como $b < 0$, $b/2$ é MAIOR que $b$ (por exemplo, $-0{,}4 > -0{,}8$), então $X$ entre $b$ e $b/2$ faz todo sentido.`
                }
              },
              {
                id: 'p1_m3_cx2_s3',
                title: 'Etapa 3: Valor esperado E[X]',
                prompt: r`Quanto vale $E[X] = \int_{-1}^0 3x^3\,dx$?`,
                hints: [
                  r`A primitiva de $3x^3$ é $\frac{3}{4}x^4$.`
                ],
                options: [
                  r`$3/4$`,
                  r`$-1/2$`,
                  r`$0$`,
                  r`$-3/4$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como todo o suporte está em $[-1, 0]$, a média tem de ser negativa.`,
                  steps: [
                    r`$E[X] = \left[\frac{3}{4}x^4\right]_{-1}^0 = 0 - \frac{3}{4}(-1)^4 = -\frac{3}{4}$.`
                  ],
                  pitfalls: r`Errar o sinal ao avaliar no limite inferior $(-1)^4 = +1$ daria $+3/4$ (impossível pois $X \le 0$).`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // MÓDULO 4 — ESPERANÇA, VARIÂNCIA, MOMENTOS E FGM
      // =========================================================================
      {
        id: 'p1_m4',
        title: 'Esperança, Variância, Momentos e FGM',
        listRef: 'Momentos, Desigualdades & FGM',
        description: 'Calcule momentos fatoriais, entenda o Paradoxo da Inspeção, use a integral da cauda, aplique Markov/Chebyshev e domine a Função Geradora de Momentos.',
        steps: [
          {
            id: 'p1_m4_d1',
            shortTitle: 'Momentos & Simetria',
            title: 'Degrau 1 · Esperança, Variância, Momento Fatorial e Simetria',
            concept: {
              body: r`<p>Identidades essenciais:</p>
              <ul>
                <li>$\text{Var}(X) = E[X^2] - (E[X])^2 = E[X(X-1)] + E[X] - (E[X])^2$ (o <strong>momento fatorial</strong> $E[X(X-1)]$ simplifica séries discretas!).</li>
                <li><strong>Eixos paralelos</strong>: $E[(X - \alpha)^2] = \text{Var}(X) + (E[X] - \alpha)^2$ (mínimo quando $\alpha = E[X]$).</li>
                <li><strong>Simetria</strong>: se $f(c-x) = f(c+x)$ e $E[X]$ existe, então $E[X] = c$.</li>
              </ul>`,
              intuition: r`Em séries com $x(x-1)/2^x$, derivar duas vezes $\sum r^x = \frac{1}{1-r}$ dá imediatamente $E[X(X-1)]$!`
            },
            example: {
              title: 'Exemplo Guiado · p(x) = 1/2ˣ para x = 1, 2, 3, ...',
              body: r`<p>Sabendo que $\sum_{x=1}^\infty r^x = \frac{r}{1-r}$ ($|r| < 1$), derivando em $r$ e multiplicando por $r$: $\sum x r^x = \frac{r}{(1-r)^2}$.</p>
              <p>Em $r = 1/2$: $E[X] = \frac{1/2}{(1/2)^2} = 2$. Derivando de novo: $\sum x(x-1)r^x = \frac{2r^2}{(1-r)^3} \implies E[X(X-1)] = \frac{2(1/4)}{1/8} = 4 \implies \text{Var}(X) = 4 + 2 - 2^2 = 2$.</p>`
            },
            fixations: [
              {
                id: 'p1_m4_d1_f1',
                level: 1,
                source: 'Aquecimento · Simetria e Variância Triangular',
                prompt: r`Seja $X$ com densidade triangular $f(x) = 1 - |x|$ para $-1 < x < 1$ (e $0$ fora). Quanto valem $E[X]$ e $\text{Var}(X)$?`,
                hints: [
                  r`Por simetria par, $E[X] = 0$. Depois calcule $E[X^2] = 2\int_0^1 x^2(1-x)\,dx$.`
                ],
                options: [
                  r`$E[X] = 0$ e $\text{Var}(X) = 1/6$`,
                  r`$E[X] = 1/2$ e $\text{Var}(X) = 1/12$`,
                  r`$E[X] = 0$ e $\text{Var}(X) = 1/12$`,
                  r`$E[X] = 0$ e $\text{Var}(X) = 1/3$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como $f(-x) = f(x)$, $E[X]=0$ e $\text{Var}(X)=E[X^2]$ integra apenas de $0$ a $1$ dobrando o resultado.`,
                  steps: [
                    r`$E[X^2] = 2\int_0^1 (x^2 - x^3)\,dx = 2\left(\frac{1}{3} - \frac{1}{4}\right) = 2\cdot\frac{1}{12} = \frac{1}{6}$.`
                  ],
                  pitfalls: r`Esquecer o fator $2$ da simetria gera $1/12$ (que é a variância da Uniforme, não da Triangular!).`
                }
              },
              {
                id: 'p1_m4_d1_f2',
                level: 2,
                source: 'Aplicação · Eixos Paralelos da Variância',
                prompt: r`Sabe-se que para certa VA $X$, $E[(X-2)^2] = 10$ e $E[(X-4)^2] = 6$. Quanto valem $E[X]$ e $\text{Var}(X)$?`,
                hints: [
                  r`Expanda $E[(X-2)^2] - E[(X-4)^2] = E[X^2 - 4X + 4 - (X^2 - 8X + 16)] = 4E[X] - 12$.`
                ],
                options: [
                  r`$E[X] = 3$ e $\text{Var}(X) = 9$`,
                  r`$E[X] = 4$ e $\text{Var}(X) = 6$`,
                  r`$E[X] = 2$ e $\text{Var}(X) = 10$`,
                  r`$E[X] = 3$ e $\text{Var}(X) = 5$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Subtraindo os dois momentos quadráticos cancela-se $E[X^2]$ e isola-se $E[X]$ linearmente!`,
                  steps: [
                    r`$10 - 6 = 4E[X] - 12 \implies 4E[X] = 16 \implies E[X] = 4$.`,
                    r`Como $E[(X-4)^2] = \text{Var}(X) + (4-4)^2 = \text{Var}(X)$, temos $\text{Var}(X) = 6$.`
                  ],
                  pitfalls: r`Não usar o atalho da subtração e travar achando que falta $E[X^2]$.`
                }
              }
            ]
          },
          {
            id: 'p1_m4_d2',
            shortTitle: 'Integral da Cauda & Inspeção',
            title: 'Degrau 2 · Integral da Cauda, Paradoxo da Inspeção e Desigualdades',
            concept: {
              body: r`<ul>
                <li><strong>Integral da cauda</strong>: se $X \ge 0$, então $E[X] = \int_0^\infty \big(1 - F_X(x)\big)\,dx$ (vale sem precisar achar $f_X(x)$!).</li>
                <li><strong>Desigualdade de Markov</strong> ($X \ge 0$): $P(X \ge a) \le \frac{E[X]}{a}$.</li>
                <li><strong>Desigualdade de Chebyshev</strong>: $P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}$ (logo $P(|X - \mu| < k\sigma) \ge 1 - \frac{1}{k^2}$).</li>
              </ul>`,
              intuition: r`No <strong>Paradoxo da Inspeção</strong> (sortear um aluno em vez de sortear um ônibus), ônibus maiores têm mais alunos, logo têm peso proporcionalmente maior na amostra — por isso a média vista pelo aluno supera a média dos ônibus!`
            },
            example: {
              title: 'Exemplo Guiado · Paradoxo dos Ônibus',
              body: r`<p>Três ônibus levam $36, 40, 44$ alunos (total $120$, média por ônibus $= 40$). Sorteando um <strong>aluno</strong> ao acaso e perguntando quantos colegas há no seu ônibus ($X$):</p>
              <p>$E[X] = 36\left(\frac{36}{120}\right) + 40\left(\frac{40}{120}\right) + 44\left(\frac{44}{120}\right) = \frac{1296 + 1600 + 1936}{120} = \frac{4832}{120} \approx 40{,}27 > 40$!</p>`
            },
            fixations: [
              {
                id: 'p1_m4_d2_f1',
                level: 1,
                source: 'Aquecimento · Cota de Chebyshev',
                prompt: r`Para uma VA $X$ qualquer com média $\mu$ e desvio padrão $\sigma > 0$ finitos, qual é a garantia mínima dada pela Desigualdade de Chebyshev para $P(|X - \mu| < 2\sigma)$?`,
                hints: [
                  r`Use $P(|X-\mu| < k\sigma) \ge 1 - 1/k^2$ com $k = 2$.`
                ],
                options: [
                  r`Pelo menos $95\%$`,
                  r`Pelo menos $50\%$`,
                  r`Pelo menos $75\%$ ($3/4$)`,
                  r`Exatamente $68\%$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Chebyshev não depende da distribuição ser Normal; ela dá uma cota universal baseada apenas em $\mu$ e $\sigma$.`,
                  steps: [
                    r`$P(|X - \mu| \ge 2\sigma) \le \frac{1}{2^2} = \frac{1}{4} \implies P(|X-\mu| < 2\sigma) \ge 1 - \frac{1}{4} = \frac{3}{4} = 75\%$.`
                  ],
                  pitfalls: r`Responder $95\%$ confunde uma cota universal (Chebyshev) com a regra empírica da Normal.`
                }
              },
              {
                id: 'p1_m4_d2_f2',
                level: 2,
                source: 'Aplicação · Esperança pela Integral da Cauda',
                prompt: r`Uma VA não-negativa $X \ge 0$ possui FDA dada por $F_X(x) = 1 - \frac{1}{(1+x)^2}$ para $x \ge 0$. Sem derivar para achar a densidade, quanto vale $E[X]$?`,
                hints: [
                  r`Integre $1 - F_X(x) = (1+x)^{-2}$ de $0$ até $\infty$.`
                ],
                options: [
                  r`$2$`,
                  r`$1/2$`,
                  r`$+\infty$ (não existe)`,
                  r`$1$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A fórmula $E[X] = \int_0^\infty (1 - F_X(x))\,dx$ evita derivar e integrar por partes.`,
                  steps: [
                    r`$E[X] = \int_0^\infty \frac{1}{(1+x)^2}\,dx = \left[-\frac{1}{1+x}\right]_0^\infty = 0 - (-1) = 1$.`
                  ],
                  pitfalls: r`Integrar $F_X(x)$ em vez de $1 - F_X(x)$ diverge para $+\infty$.`
                }
              }
            ]
          },
          {
            id: 'p1_m4_d3',
            shortTitle: 'Função Geradora de Momentos',
            title: 'Degrau 3 · Função Geradora de Momentos $M_X(t)$',
            concept: {
              body: r`<p>A FGM é $M_X(t) = E[e^{tX}]$ (quando finita em uma vizinhança de $t=0$). Propriedades principais:</p>
              <ul>
                <li><strong>Momentos</strong>: $M_X^{(k)}(0) = E[X^k]$.</li>
                <li><strong>Transformação linear</strong>: $M_{aX+b}(t) = e^{bt} M_X(at)$.</li>
                <li><strong>Soma independente</strong>: se $X \perp Y$, então $M_{X+Y}(t) = M_X(t)M_Y(t)$.</li>
              </ul>`,
              warning: r`Se $X$ e $Y$ NÃO são independentes, $M_{X+Y}(t) \neq M_X(t)M_Y(t)$ em geral! Por exemplo, $M_{X+X}(t) = M_X(2t)$, que em geral NÃO é igual a $[M_X(t)]^2$.`
            },
            example: {
              title: 'Exemplo Guiado · FGM de VA Degenerada',
              body: r`<p>Se $M_X(t) = e^{5t}$ para todo $t \in \mathbb{R}$, então $M_X'(0) = 5$, $M_X''(0) = 25 \implies \text{Var}(X) = 25 - 5^2 = 0$, logo $P(X = 5) = 1$ (VA degenerada em $5$).</p>`
            },
            fixations: [
              {
                id: 'p1_m4_d3_f1',
                level: 1,
                source: 'Aquecimento · Extraindo E[X] e Var(X) da FGM',
                prompt: r`Se uma VA $X$ possui FGM $M_X(t) = \frac{1}{1 - t^2}$ para $|t| < 1$ (distribuição de Laplace padrão), quanto valem $E[X]$ e $\text{Var}(X)$?`,
                hints: [
                  r`Expanda em série geométrica: $\frac{1}{1-t^2} = 1 + t^2 + t^4 + \dots$ e compare os coeficientes com $\sum \frac{E[X^k]}{k!} t^k$!`
                ],
                options: [
                  r`$E[X] = 0$ e $\text{Var}(X) = 2$`,
                  r`$E[X] = 1$ e $\text{Var}(X) = 1$`,
                  r`$E[X] = 0$ e $\text{Var}(X) = 1$`,
                  r`$E[X] = 0$ e $\text{Var}(X) = 4$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Na série de Maclaurin de $M_X(t)$, o coeficiente de $t$ é $E[X]/1!$ e o de $t^2$ é $E[X^2]/2!$.`,
                  steps: [
                    r`$M_X(t) = 1 + 0\cdot t + 1\cdot t^2 + \dots \implies E[X] = 0$ e $\frac{E[X^2]}{2!} = 1 \implies E[X^2] = 2$.`,
                    r`Logo $\text{Var}(X) = 2 - 0^2 = 2$.`
                  ],
                  pitfalls: r`Esquecer de multiplicar o coeficiente de $t^2$ por $2! = 2$ dá $\text{Var}(X) = 1$ em vez de $2$.`
                }
              },
              {
                id: 'p1_m4_d3_f2',
                level: 2,
                source: 'Aplicação · Armadilha na FGM de X + X',
                prompt: r`Um estudante observa que para $X$ e $Y$ independentes vale $M_{X+Y}(t) = M_X(t)M_Y(t)$, e afirma: "Como $M_{X+X}(t) = M_X(2t)$, se $[M_X(t)]^2 = M_X(2t)$ para todo $t$, então $X$ seria independente de si mesma". Qual é a análise correta?`,
                hints: [
                  r`Teste $X = a$ constante ($M_X(t) = e^{at}$): $X$ é independente de $X$ porque qualquer constante é independente de tudo — e para $X$ não-constante, $[M_X(t)]^2 = M_X(2t)$ nunca vale!`
                ],
                options: [
                  r`Uma VA não-degenerada pode ser independente de si mesma.`,
                  r`$[M_X(t)]^2 = M_X(2t)$ vale se e somente se $X$ é degenerada ($X = a$ com prob. 1), caso em que $X$ de fato é independente de si mesma; para VAs com $\text{Var}(X) > 0$, $\text{Var}(2X) = 4\text{Var}(X) \neq 2\text{Var}(X)$!`,
                  r`$M_{X+X}(t)$ sempre vale $[M_X(t)]^2$ para qualquer distribuição simétrica.`,
                  r`A FGM não existe para $2X$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Comparando o termo de $t^2$, $\text{Var}(X+X) = 4\text{Var}(X)$, ao passo que a soma de duas cópias independentes teria variância $2\text{Var}(X)$.`,
                  steps: [
                    r`Igualar $[M_X(t)]^2 = M_X(2t)$ força $2\text{Var}(X) = 4\text{Var}(X) \implies \text{Var}(X) = 0 \implies X$ constante.`,
                    r`E uma constante realmente satisfaz $P(X \in A, X \in B) = P(X\in A)P(X\in B)$ pois todas as probabilidades são $0$ ou $1$!`
                  ],
                  pitfalls: r`Esquecer que $X$ degenerada (variância zero) é o único caso onde $[M_X(t)]^2 = M_X(2t)$.`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p1_m4_cx1',
            title: 'Garantia com Reembolso Exponencial e Lucro Esperado',
            represents: 'Arquétipo: Esperança de função por partes em VA contínua',
            statement: r`Um fabricante vende um aparelho com lucro base de $\$3$ milhões se durar pelo menos $T \ge 0{,}3$ anos, mas paga reembolso integral (resultando em prejuízo líquido de $\$2$ milhões, isto é, lucro $-2$) se o tempo de vida $X \sim \text{Exp}(\lambda=3)$ for menor que $0{,}3$ anos.`,
            checkpoints: [
              {
                id: 'p1_m4_cx1_s1',
                title: 'Etapa 1: Probabilidade de o aparelho durar ≥ 0,3 anos',
                prompt: r`Sendo $X \sim \text{Exp}(3)$ ($f(x)=3e^{-3x}, x \ge 0$), quanto vale $P(X \ge 0{,}3)$?`,
                hints: [
                  r`Na Exponencial($\lambda$), $P(X \ge t) = e^{-\lambda t}$.`
                ],
                options: [
                  r`$1 - e^{-0{,}9}$`,
                  r`$e^{-3}$`,
                  r`$e^{-0{,}9} \approx 0{,}4066$`,
                  r`$e^{-0{,}3}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Aplicamos diretamente a função de sobrevivência da Exponencial.`,
                  steps: [
                    r`$P(X \ge 0{,}3) = e^{-3 \cdot 0{,}3} = e^{-0{,}9} \approx 0{,}4066$.`
                  ],
                  pitfalls: r`Usar $1 - e^{-0{,}9}$ calcula a probabilidade de falha antes de $0{,}3$.`
                }
              },
              {
                id: 'p1_m4_cx1_s2',
                title: 'Etapa 2: Expressão do lucro esperado E[L]',
                prompt: r`Chamando $p = P(X \ge 0{,}3) = e^{-0{,}9}$, qual é o lucro esperado $E[L]$ (em milhões)?`,
                hints: [
                  r`$L$ assume $+3$ com probabilidade $p$ e $-2$ com probabilidade $1-p$.`
                ],
                options: [
                  r`$3p + 2(1-p)$`,
                  r`$5(1-e^{-0{,}9}) - 2$`,
                  r`$3e^{-0{,}9} - 2$`,
                  r`$3p - 2(1-p) = 5e^{-0{,}9} - 2 \approx +0{,}033$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Pela esperança de uma variável binária com valores $+3$ e $-2$, combinamos linearmente.`,
                  steps: [
                    r`$E[L] = 3p - 2(1-p) = 5p - 2 = 5e^{-0{,}9} - 2 \approx 5(0{,}4066) - 2 = +0{,}033$.`
                  ],
                  pitfalls: r`Esquecer de multiplicar $-2$ por $(1-p)$ e escrever $3e^{-0{,}9}-2$.`
                }
              },
              {
                id: 'p1_m4_cx1_s3',
                title: 'Etapa 3: Momento de ordem k da Exponencial(1)',
                prompt: r`Se $Y \sim \text{Exp}(1)$ ($f(y)=e^{-y}, y \ge 0$), quanto vale o $k$-ésimo momento $E[Y^k]$ para $k \in \mathbb{N}$?`,
                hints: [
                  r`Lembre da função Gama $\Gamma(k+1) = \int_0^\infty y^k e^{-y}\,dy$.`
                ],
                options: [
                  r`$k!$`,
                  r`$(k-1)!$`,
                  r`$1/k!$`,
                  r`$k$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A integral $\int_0^\infty y^k e^{-y}dy$ define exatamente $\Gamma(k+1) = k!$.`,
                  steps: [
                    r`Para $Y \sim \text{Exp}(1)$: $E[Y^k] = \int_0^\infty y^k e^{-y}\,dy = \Gamma(k+1) = k!$.`
                  ],
                  pitfalls: r`Trocar por $(k-1)!$ por confundir $\Gamma(k)$ com $\Gamma(k+1)$.`
                }
              }
            ]
          },
          {
            id: 'p1_m4_cx2',
            title: 'FGM da Distribuição de Laplace e Somas Independentes',
            represents: 'Arquétipo: Cálculo direto da FGM por integral e identificação',
            statement: r`Seja $X$ uma variável aleatória contínua com densidade de Laplace padrão $f(x) = \frac{1}{2}e^{-|x|}$ para $x \in \mathbb{R}$.`,
            checkpoints: [
              {
                id: 'p1_m4_cx2_s1',
                title: 'Etapa 1: Partir a integral de M_X(t) em x < 0 e x > 0',
                prompt: r`Para calcular $M_X(t) = \int_{-\infty}^\infty e^{tx}\frac{1}{2}e^{-|x|}\,dx$, como reescrevemos as duas metades e para quais $t$ ambas convergem?`,
                hints: [
                  r`Em $x < 0$, $|x| = -x$, então o expoente é $(t+1)x$; em $x > 0$, $|x|=x$, logo o expoente é $(t-1)x$.`
                ],
                options: [
                  r`$\frac{1}{2}\int_{-\infty}^0 e^{(t-1)x}dx + \frac{1}{2}\int_0^\infty e^{(t+1)x}dx$, converge para todo $t$.`,
                  r`$\frac{1}{2}\int_{-\infty}^0 e^{(t+1)x}dx + \frac{1}{2}\int_0^\infty e^{(t-1)x}dx$, convergindo apenas quando $t+1 > 0$ e $t-1 < 0$, isto é, $|t| < 1$.`,
                  r`Converge somente em $t = 0$.`,
                  r`Converge para $|t| > 1$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Para a integral em $(-\infty, 0)$ convergir, o coeficiente de $x$ deve ser positivo; em $(0, \infty)$, deve ser negativo.`,
                  steps: [
                    r`Em $(-\infty, 0)$: $t+1 > 0 \implies t > -1$.`,
                    r`Em $(0, \infty)$: $t-1 < 0 \implies t < 1$. Interseção: $|t| < 1$.`
                  ],
                  pitfalls: r`Errar o sinal de $|x| = -x$ quando $x < 0$.`
                }
              },
              {
                id: 'p1_m4_cx2_s2',
                title: 'Etapa 2: Fechar a expressão algébrica de M_X(t)',
                prompt: r`Resolvendo as duas integrais para $|t| < 1$, obtemos $\frac{1}{2}\left(\frac{1}{1+t} + \frac{1}{1-t}\right)$. Quanto isso simplifica?`,
                hints: [
                  r`Coloque no mesmo denominador $(1+t)(1-t) = 1-t^2$.`
                ],
                options: [
                  r`$\frac{t}{1 - t^2}$`,
                  r`$\frac{2}{1 - t^2}$`,
                  r`$\frac{1}{1 - t^2}$`,
                  r`$\frac{1}{(1-t)^2}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A soma $\frac{1}{1+t} + \frac{1}{1-t} = \frac{(1-t)+(1+t)}{1-t^2} = \frac{2}{1-t^2}$ cancela o fator $\frac{1}{2}$.`,
                  steps: [
                    r`$M_X(t) = \frac{1}{2}\cdot\frac{2}{1-t^2} = \frac{1}{1-t^2}$ ($|t| < 1$).`
                  ],
                  pitfalls: r`Esquecer de dividir por $2$ no final deixa o numerador $2$ em vez de $1$.`
                }
              },
              {
                id: 'p1_m4_cx2_s3',
                title: 'Etapa 3: Soma de n cópias independentes',
                prompt: r`Se $X_1, \dots, X_n$ são iid com essa mesma distribuição de Laplace, qual é a FGM de $S_n = \sum_{i=1}^n X_i$?`,
                hints: [
                  r`Pela independência, a FGM da soma é o produto das FGMs.`
                ],
                options: [
                  r`$\frac{n}{1 - t^2}$`,
                  r`$\frac{1}{1 - (nt)^2}$`,
                  r`$\frac{1}{(1 - nt)^n}$`,
                  r`$\frac{1}{(1 - t^2)^n}$ para $|t| < 1$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Multiplicamos $M_X(t)$ por ela mesma $n$ vezes.`,
                  steps: [
                    r`$M_{S_n}(t) = \prod_{i=1}^n M_{X_i}(t) = \left(\frac{1}{1-t^2}\right)^n = \frac{1}{(1-t^2)^n}$.`
                  ],
                  pitfalls: r`Multiplicar $M_X(t)$ por $n$ em vez de elevar à potência $n$.`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // MÓDULO 5 — MODELOS DISCRETOS CLÁSSICOS
      // =========================================================================
      {
        id: 'p1_m5',
        title: 'Modelos Discretos Clássicos',
        listRef: 'Modelos Discretos',
        description: 'Identifique e calcule probabilidades, recursões e parâmetros em Bernoulli, Binomial, Hipergeométrica, Uniforme Discreta, Poisson, Geométrica e Binomial Negativa.',
        steps: [
          {
            id: 'p1_m5_d1',
            shortTitle: 'Binomial & Hipergeométrica',
            title: 'Degrau 1 · Binomial, Recursão e Hipergeométrica vs. Uniforme Discreta',
            concept: {
              body: r`<ul>
                <li><strong>Binomial($n,p$)</strong> (com reposição / ensaios independentes): $P(X=k) = \binom{n}{k}p^k(1-p)^{n-k}$, $E[X]=np$, $\text{Var}(X)=np(1-p)$.</li>
                <li><strong>Hipergeométrica($N,K,n$)</strong> (sem reposição): $P(X=k) = \frac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$, $E[X] = n\frac{K}{N}$.</li>
                <li><strong>Uniforme Discreta</strong> em $\{a, a+1, \dots, b\}$: possui $b - a + 1$ valores equiprováveis!</li>
              </ul>`,
              warning: r`No intervalo de inteiros de $0$ até $2000$, existem $2001$ valores possíveis (não $2000$!).`
            },
            example: {
              title: 'Exemplo Guiado · Achando n e p da Binomial',
              body: r`<p>Se $X \sim \text{Bin}(n,p)$ tem $E[X] = 6$ e $\text{Var}(X) = 2{,}4$:</p>
              <p>Dividindo: $\frac{\text{Var}(X)}{E[X]} = 1 - p = \frac{2{,}4}{6} = 0{,}4 \implies p = 0{,}6$ e $n = \frac{6}{0{,}6} = 10$.</p>`
            },
            fixations: [
              {
                id: 'p1_m5_d1_f1',
                level: 1,
                source: 'Aquecimento · Razão Recursiva na Binomial',
                prompt: r`Para $X \sim \text{Bin}(n=3, p)$, sabe-se que $P(X=2) = 12\,P(X=3)$. Quanto vale $p$?`,
                hints: [
                  r`Escreva $P(X=2) = 3p^2(1-p)$ e $P(X=3) = p^3$, e corte $p^2$ dos dois lados (para $p > 0$).`
                ],
                options: [
                  r`$p = 1/5$`,
                  r`$p = 1/4$`,
                  r`$p = 4/5$`,
                  r`$p = 1/12$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A razão $\frac{P(X=k+1)}{P(X=k)} = \frac{p}{1-p}\cdot\frac{n-k}{k+1}$ elimina potências altas rapidamente.`,
                  steps: [
                    r`$3p^2(1-p) = 12 p^3 \implies 3(1-p) = 12p \implies 3 = 15p \implies p = \frac{1}{5} = 0{,}20$.`
                  ],
                  pitfalls: r`Esquecer o coeficiente binomial $\binom{3}{2} = 3$ levaria a $1-p = 12p \implies p = 1/13$.`
                }
              },
              {
                id: 'p1_m5_d1_f2',
                level: 2,
                source: 'Aplicação · Sem Reposição vs. Com Reposição',
                prompt: r`Em uma estante há $20$ livros, sendo $4$ com defeito de impressão. Escolhem-se $5$ livros ao acaso <strong>sem reposição</strong>. Qual é a chance de exatamente $2$ terem defeito?`,
                hints: [
                  r`Identifique a Hipergeométrica com $N=20$, $K=4$, $n=5$ e $k=2$.`
                ],
                options: [
                  r`$\binom{5}{2}(0{,}2)^2(0{,}8)^3$`,
                  r`$\frac{\binom{4}{2}\binom{16}{3}}{\binom{20}{5}}$`,
                  r`$\frac{\binom{4}{2}\binom{20}{3}}{\binom{20}{5}}$`,
                  r`$\frac{4}{20}\cdot\frac{3}{19}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Amostragem finita sem reposição segue a distribuição Hipergeométrica.`,
                  steps: [
                    r`Escolhemos $2$ entre os $4$ defeituosos ($\binom{4}{2}$) e $3$ entre os $16$ bons ($\binom{16}{3}$), dividido pelo total $\binom{20}{5}$.`
                  ],
                  pitfalls: r`Usar a Binomial $\binom{5}{2}(0{,}2)^2(0{,}8)^3$ ignora que a retirada é sem reposição numa população pequena ($N=20$).`
                }
              }
            ]
          },
          {
            id: 'p1_m5_d2',
            shortTitle: 'Poisson',
            title: 'Degrau 2 · Distribuição de Poisson e Aproximação da Binomial',
            concept: {
              body: r`<p>Na <strong>Poisson($\lambda$)</strong>: $P(X=k) = \frac{e^{-\lambda}\lambda^k}{k!}$ ($k=0,1,2,\dots$), com $E[X] = \text{Var}(X) = \lambda$.</p>
              <p><strong>Recursão útil</strong>: $P(X = k+1) = \frac{\lambda}{k+1} P(X = k)$. Além disso, quando $n$ é grande e $p$ é pequeno, $\text{Bin}(n,p) \approx \text{Poisson}(\lambda = np)$.</p>`,
              intuition: r`Se você sabe $P(X=1)$ e $P(X=2)$ na Poisson, não precisa usar logaritmo para achar $\lambda$: a razão $\frac{P(X=2)}{P(X=1)} = \frac{\lambda}{2}$ dá $\lambda$ na hora!`
            },
            example: {
              title: 'Exemplo Guiado · Achando λ pela Razão',
              body: r`<p>Se $X \sim \text{Poisson}(\lambda)$ e $P(X=1) = P(X=2)$, então $\frac{P(X=2)}{P(X=1)} = \frac{\lambda}{2} = 1 \implies \lambda = 2$.</p>`
            },
            fixations: [
              {
                id: 'p1_m5_d2_f1',
                level: 1,
                source: 'Aquecimento · Poisson via Razão Consecutiva',
                prompt: r`Para $X \sim \text{Poisson}(\lambda)$, suponha que $P(X=1) = 0{,}1$ e $P(X=2) = 0{,}2$. Quanto vale $P(X=3)$ segundo a relação recursiva da Poisson?`,
                hints: [
                  r`Ache $\lambda$ via $\frac{P(X=2)}{P(X=1)} = \frac{\lambda}{2}$ e depois calcule $P(X=3) = \frac{\lambda}{3} P(X=2)$.`
                ],
                options: [
                  r`$0{,}30$`,
                  r`$0{,}20$`,
                  r`$\frac{4}{3}(0{,}2) = \frac{4}{15} \approx 0{,}2667$`,
                  r`$0{,}40$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A razão entre probabilidades consecutivas de uma Poisson permite achar $\lambda$ e avançar para $k=3$ algebricamente.`,
                  steps: [
                    r`$\frac{\lambda}{2} = \frac{0{,}2}{0{,}1} = 2 \implies \lambda = 4$.`,
                    r`$P(X=3) = \frac{\lambda}{3}P(X=2) = \frac{4}{3}(0{,}2) = \frac{4}{15} \approx 0{,}2667$.`
                  ],
                  pitfalls: r`Assumir uma progressão aritmética ($0{,}1, 0{,}2, 0{,}3$) em vez da recursão $\lambda/(k+1)$.`
                }
              },
              {
                id: 'p1_m5_d2_f2',
                level: 2,
                source: 'Aplicação · Poisson + Binomial Encadeadas',
                prompt: r`O número de erros por página em um livro segue $\text{Poisson}(2)$. Escolhendo $5$ páginas independentes ao acaso, qual a probabilidade de <strong>exatamente 2</strong> dessas páginas não terem nenhum erro?`,
                hints: [
                  r`Primeiro ache $p = P(\text{página com 0 erros}) = e^{-2}$; depois o número de páginas sem erro entre $5$ é $\text{Bin}(5, p)$!`
                ],
                options: [
                  r`$\frac{e^{-2} 2^2}{2!}$`,
                  r`$5 e^{-4}(1 - e^{-2})^3$`,
                  r`$(e^{-2})^2$`,
                  r`$\binom{5}{2} (e^{-2})^2 (1 - e^{-2})^3$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Combinamos Poisson (dentro de cada página) com Binomial (contagem de sucessos entre 5 páginas independentes).`,
                  steps: [
                    r`Sucesso em uma página ("0 erros"): $p = P(Y=0) = \frac{e^{-2}2^0}{0!} = e^{-2}$.`,
                    r`Em $n=5$ páginas independentes: $P(Z=2) = \binom{5}{2} p^2 (1-p)^3 = 10 e^{-4}(1-e^{-2})^3$.`
                  ],
                  pitfalls: r`Esquecer o coeficiente binomial $\binom{5}{2}=10$ ou usar $2$ diretamente na Binomial.`
                }
              }
            ]
          },
          {
            id: 'p1_m5_d3',
            shortTitle: 'Geométrica & Bin. Negativa',
            title: 'Degrau 3 · Geométrica (Falta de Memória) e Binomial Negativa',
            concept: {
              body: r`<ul>
                <li><strong>Geométrica($p$)</strong> (número de ensaios até o 1º sucesso, $k=1,2,\dots$): $P(X=k) = (1-p)^{k-1}p$, $E[X] = \frac{1}{p}$, $\text{Var}(X) = \frac{1-p}{p^2}$.</li>
                <li><strong>Falta de memória</strong>: $P(X > m + n \mid X > m) = P(X > n) = (1-p)^n$.</li>
                <li><strong>Binomial Negativa($r,p$)</strong> (ensaio do $r$-ésimo sucesso, $k=r,r+1,\dots$): $P(X=k) = \binom{k-1}{r-1} p^r (1-p)^{k-r}$, $E[X] = \frac{r}{p}$, $\text{Var}(X) = \frac{r(1-p)}{p^2}$.</li>
              </ul>`,
              intuition: r`Na Binomial Negativa para o $r$-ésimo sucesso na tentativa $k$, a tentativa $k$ TEM que ser sucesso, e os outros $r-1$ sucessos se espalham pelas $k-1$ tentativas anteriores — por isso $\binom{k-1}{r-1}$!`
            },
            example: {
              title: 'Exemplo Guiado · 4º Seis no 10º Lançamento de um Dado',
              body: r`<p>Nos $9$ primeiros lançamentos precisamos de exatamente $3$ seis, e no $10$º lançamento precisamos de um seis:</p>
              <p>$P(X=10) = \binom{9}{3} \left(\frac{1}{6}\right)^4 \left(\frac{5}{6}\right)^6$, com $E[X] = \frac{4}{1/6} = 24$.</p>`
            },
            fixations: [
              {
                id: 'p1_m5_d3_f1',
                level: 1,
                source: 'Aquecimento · Falta de Memória na Geométrica',
                prompt: r`Uma lâmpada é testada a cada dia e queima em um dia com probabilidade $p = 0{,}3$ (independentemente). Se ela já sobreviveu aos primeiros $10$ dias, qual a probabilidade de durar pelo menos mais $4$ dias (ou seja, $P(X > 14 \mid X > 10)$)?`,
                hints: [
                  r`Pela propriedade da falta de memória, o passado de 10 dias não afeta o futuro!`
                ],
                options: [
                  r`$0{,}7^4$`,
                  r`$0{,}7^{14}$`,
                  r`$0{,}3 \cdot 0{,}7^4$`,
                  r`$1 - 0{,}7^4$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Na Geométrica, $P(X > m+n \mid X > m) = P(X > n) = (1-p)^n$.`,
                  steps: [
                    r`$P(X > 14 \mid X > 10) = P(X > 4) = (1 - 0{,}3)^4 = 0{,}7^4$.`
                  ],
                  pitfalls: r`Multiplicar por $p = 0{,}3$ calcula a probabilidade de queimar exatamente no 5º dia extra, não de durar mais de 4 dias.`
                }
              },
              {
                id: 'p1_m5_d3_f2',
                level: 2,
                source: 'Aplicação · Média e Variância da Binomial Negativa',
                prompt: r`Em lançamentos independentes de um dado equilibrado ($p = 1/6$ de sair seis), seja $X$ o número do lançamento em que ocorre o <strong>4º seis</strong>. Quanto valem $E[X]$ e $\text{Var}(X)$?`,
                hints: [
                  r`Escreva $X = G_1 + G_2 + G_3 + G_4$ como soma de 4 Geométricas($1/6$) independentes!`
                ],
                options: [
                  r`$E[X] = 24$ e $\text{Var}(X) = 144$`,
                  r`$E[X] = 24$ e $\text{Var}(X) = 120$`,
                  r`$E[X] = 20$ e $\text{Var}(X) = 120$`,
                  r`$E[X] = 6$ e $\text{Var}(X) = 30$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como o tempo até o 4º sucesso é a soma de 4 tempos geométricos independentes, média e variância somam!`,
                  steps: [
                    r`$E[G_i] = 1/(1/6) = 6 \implies E[X] = 4 \cdot 6 = 24$.`,
                    r`$\text{Var}(G_i) = \frac{5/6}{(1/6)^2} = 30 \implies \text{Var}(X) = 4 \cdot 30 = 120$.`
                  ],
                  pitfalls: r`Esquecer o fator $(1-p) = 5/6$ no numerador da variância daria $4 \cdot 36 = 144$.`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p1_m5_cx1',
            title: 'Sistema Majoritário: 5 Componentes vs. 3 Componentes',
            represents: 'Arquétipo: Comparação algébrica de confiabilidade Binomial',
            statement: r`Um sistema de segurança funciona se <strong>pelo menos metade</strong> de seus componentes estiver operando (independência com probabilidade individual $p$). Queremos comparar o sistema de $3$ componentes (precisa de $\ge 2$) com o de $5$ componentes (precisa de $\ge 3$).`,
            checkpoints: [
              {
                id: 'p1_m5_cx1_s1',
                title: 'Etapa 1: Confiabilidade do sistema de 3 componentes',
                prompt: r`Qual é a probabilidade $R_3(p)$ de um sistema com $3$ componentes ter $\ge 2$ funcionando?`,
                hints: [
                  r`Some $P(X=2) + P(X=3)$ para $X \sim \text{Bin}(3, p)$.`
                ],
                options: [
                  r`$3p^2(1-p)$`,
                  r`$p^3$`,
                  r`$3p^2(1-p) + p^3 = 3p^2 - 2p^3$`,
                  r`$1 - (1-p)^3$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Exige 2 ou 3 sucessos em 3 ensaios independentes.`,
                  steps: [
                    r`$R_3(p) = \binom{3}{2}p^2(1-p) + p^3 = 3p^2 - 3p^3 + p^3 = 3p^2 - 2p^3$.`
                  ],
                  pitfalls: r`Esquecer o termo $p^3$ (todos funcionam).`
                }
              },
              {
                id: 'p1_m5_cx1_s2',
                title: 'Etapa 2: Fatorar a diferença R₅(p) - R₃(p)',
                prompt: r`Sabendo que $R_5(p) = 10p^3(1-p)^2 + 5p^4(1-p) + p^5$, a diferença $R_5(p) - R_3(p)$ simplifica exatamente para qual expressão fatorada?`,
                hints: [
                  r`Note que ambos valem $0$ em $p=0$, $1$ em $p=1$ e $1/2$ em $p=1/2$! Teste $p=1/2$ e o sinal para $p > 1/2$.`
                ],
                options: [
                  r`$p(1-p)(2p+1)$`,
                  r`$3p^2(1-p)^2(1-2p)$`,
                  r`$6p^2(1-p)^2$`,
                  r`$3p^2(1-p)^2(2p - 1)$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Os zeros em $p=0$, $p=1$ e $p=1/2$ determinam a fatoração e o sinal da diferença.`,
                  steps: [
                    r`Expandindo $R_5(p) = 10p^3 - 15p^4 + 6p^5$ e subtraindo $3p^2 - 2p^3$:`,
                    r`$R_5(p) - R_3(p) = 6p^5 - 15p^4 + 12p^3 - 3p^2 = 3p^2(1-p)^2(2p - 1)$.`
                  ],
                  pitfalls: r`Trocar o sinal para $(1-2p)$ inverteria a conclusão sobre quando 5 componentes vencem 3.`
                }
              },
              {
                id: 'p1_m5_cx1_s3',
                title: 'Etapa 3: Quando 5 componentes é melhor que 3?',
                prompt: r`Com base em $R_5(p) - R_3(p) = 3p^2(1-p)^2(2p-1)$, qual sistema é mais confiável?`,
                hints: [
                  r`Como $3p^2(1-p)^2 \ge 0$ sempre, o sinal depende apenas de $2p - 1$.`
                ],
                options: [
                  r`O sistema de $5$ é melhor se e somente se $p > 1/2$ (se $p < 1/2$, o de $3$ é melhor!).`,
                  r`O sistema de $5$ é sempre melhor para qualquer $p \in (0,1)$.`,
                  r`O sistema de $3$ é sempre melhor.`,
                  r`Ambos têm sempre a mesma confiabilidade.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Com componentes ruins ($p < 1/2$), adicionar mais cópias torna mais provável que a maioria falhe!`,
                  steps: [
                    r`$2p - 1 > 0 \iff p > 1/2$. Em $p=1/2$, ambos dão exatamente $50\%$.`
                  ],
                  pitfalls: r`Intuição falsa de que "mais redundância sempre melhora": em sistemas majoritários com $p < 1/2$, mais componentes pioram o sistema.`
                }
              }
            ]
          },
          {
            id: 'p1_m5_cx2',
            title: 'Chute em Prova V/F: 80% vs. 10% de Acertos',
            represents: 'Arquétipo: Simetria Binomial e comparação de probabilidades extremas',
            statement: r`Um estudante faz uma prova de $30$ questões de Verdadeiro ou Falso chutando todas ao acaso de forma independente ($p = 0{,}5$).`,
            checkpoints: [
              {
                id: 'p1_m5_cx2_s1',
                title: 'Etapa 1: Parâmetros da distribuição de acertos X',
                prompt: r`Quais são a média e o desvio padrão do número de acertos $X \sim \text{Bin}(30,\; 0{,}5)$?`,
                hints: [
                  r`Calcule $np$ e $\sqrt{np(1-p)}$.`
                ],
                options: [
                  r`$E[X] = 15$ e $\sigma = 7{,}5$`,
                  r`$E[X] = 15$ e $\sigma = \sqrt{7{,}5} \approx 2{,}74$`,
                  r`$E[X] = 10$ e $\sigma = 2{,}74$`,
                  r`$E[X] = 15$ e $\sigma = 15$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Variância é $np(1-p) = 7{,}5$; desvio padrão é a raiz quadrada disso.`,
                  steps: [
                    r`$E[X] = 30 \cdot 0{,}5 = 15$; $\text{Var}(X) = 30 \cdot 0{,}25 = 7{,}5 \implies \sigma \approx 2{,}74$.`
                  ],
                  pitfalls: r`Confundir variância ($7{,}5$) com desvio padrão ($\sqrt{7{,}5}$).`
                }
              },
              {
                id: 'p1_m5_cx2_s2',
                title: 'Etapa 2: Comparar "pelo menos 80%" vs. "no máximo 10%"',
                prompt: r`Queremos comparar $P(\text{acertar} \ge 80\%) = P(X \ge 24)$ com $P(\text{acertar} \le 10\%) = P(X \le 3)$. Pela simetria da $\text{Bin}(30,\; 0{,}5)$, qual evento é MAIS provável?`,
                hints: [
                  r`$24$ está a $9$ unidades da média $15$; $3$ está a $12$ unidades da média $15$!`
                ],
                options: [
                  r`Ambos têm a mesma probabilidade.`,
                  r`$P(X \le 3)$ é muito maior porque $3$ é menor que $24$.`,
                  r`$P(X \ge 24)$ é MUITO maior, pois $P(X \le 3) = P(X \ge 27)$ (cauda bem mais extrema!).`,
                  r`Não é possível comparar sem tabela.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $p = 0{,}5$, a Binomial é perfeitamente simétrica em torno de $15$: $P(X \le k) = P(X \ge 30 - k)$.`,
                  steps: [
                    r`$P(X \le 3) = P(X \ge 27)$, que é estritamente menor que $P(X \ge 24)$ pois soma apenas os termos $27,28,29,30$ em vez de $24,\dots,30$!`
                  ],
                  pitfalls: r`Olhar $80\%$ vs $10\%$ sem notar que em relação ao centro $50\%$, $80\%$ dista $+30$ pontos percentuais enquanto $10\%$ dista $-40$ pontos percentuais.`
                }
              },
              {
                id: 'p1_m5_cx2_s3',
                title: 'Etapa 3: Ordem de grandeza via razão',
                prompt: r`Aproximadamente quantas vezes $P(X \ge 24)$ é maior do que $P(X \le 3)$?`,
                hints: [
                  r`Compare o termo dominante $\binom{30}{24} = 593\,775$ com $\binom{30}{3} = 4\,060$.`
                ],
                options: [
                  r`Cerca de $2$ vezes maior.`,
                  r`Cerca de $8$ vezes maior.`,
                  r`Menor que $1$ vez.`,
                  r`Mais de $100$ vezes maior (pois $\binom{30}{24}/\binom{30}{3} \approx 146$)!`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Em $p=0{,}5$, todas as sequências têm peso $2^{-30}$, logo basta comparar os coeficientes binomiais.`,
                  steps: [
                    r`$\binom{30}{24} = \binom{30}{6} = 593\,775$, enquanto $\binom{30}{3} = 4\,060$: mais de $140$ vezes maior!`
                  ],
                  pitfalls: r`Subestimar o quanto as caudas da Binomial decaem rapidamente longe da média.`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // MÓDULO 6 — MODELOS CONTÍNUOS CLÁSSICOS E FGM APLICADA
      // =========================================================================
      {
        id: 'p1_m6',
        title: 'Modelos Contínuos Clássicos e FGM Aplicada',
        listRef: 'Modelos Contínuos & FGM',
        description: 'Domine Uniforme Contínua, Exponencial, Normal (padronização e decisão sob risco) e identificação de distribuições via Função Geradora de Momentos.',
        steps: [
          {
            id: 'p1_m6_d1',
            shortTitle: 'Uniforme & Exponencial',
            title: 'Degrau 1 · Uniforme Contínua e Exponencial (Falta de Memória e Mediana)',
            concept: {
              body: r`<ul>
                <li><strong>Uniforme $U(a,b)$</strong>: $f(x)=\frac{1}{b-a}$, $E[X]=\frac{a+b}{2}$, $\text{Var}(X)=\frac{(b-a)^2}{12}$.</li>
                <li><strong>Exponencial($\lambda$)</strong>: $f(x)=\lambda e^{-\lambda x}$ ($x\ge 0$), $E[X]=\frac{1}{\lambda}$, $\text{Var}(X)=\frac{1}{\lambda^2}$, sobrevivência $P(X>t)=e^{-\lambda t}$, <strong>sem memória</strong>.</li>
              </ul>`,
              intuition: r`Na Exponencial, a mediana $m$ é sempre MENOR que a média $1/\lambda$, porque a distribuição tem cauda longa à direita: $e^{-\lambda m} = 0{,}5 \implies m = \frac{\ln 2}{\lambda} \approx 0{,}693/\lambda$.`
            },
            example: {
              title: 'Exemplo Guiado · Corte Aleatório em Tubo de 6m',
              body: r`<p>Um tubo de $6\text{ m}$ é cortado em um ponto $X \sim U(0, 6)$. Qual a chance de o ponto de corte estar a menos de $1\text{ m}$ de uma das extremidades?</p>
              <p>O evento é $(0 \le X < 1) \cup (5 < X \le 6)$, com comprimento total $1 + 1 = 2\text{ m} \implies P = \frac{2}{6} = \frac{1}{3}$.</p>`
            },
            fixations: [
              {
                id: 'p1_m6_d1_f1',
                level: 1,
                source: 'Aquecimento · Uniforme Simétrica Deslocada',
                prompt: r`Se $X \sim U(-1/2,\; 1/2)$, quanto vale $E[(X - 1/2)^2]$?`,
                hints: [
                  r`Use $E[(X-\alpha)^2] = \text{Var}(X) + (E[X]-\alpha)^2$ com $\text{Var}(X) = \frac{1^2}{12}$ e $E[X]=0$.`
                ],
                options: [
                  r`$1/3$`,
                  r`$1/12$`,
                  r`$1/4$`,
                  r`$1/6$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Aplicamos a identidade dos eixos paralelos sem precisar integrar $(x-1/2)^2$.`,
                  steps: [
                    r`$E[X] = 0$ e $\text{Var}(X) = \frac{(1/2 - (-1/2))^2}{12} = \frac{1}{12}$.`,
                    r`$E[(X - 1/2)^2] = \frac{1}{12} + (0 - 1/2)^2 = \frac{1}{12} + \frac{1}{4} = \frac{1}{3}$.`
                  ],
                  pitfalls: r`Responder $1/12$ esquece o termo de deslocamento $(0 - 1/2)^2 = 1/4$.`
                }
              },
              {
                id: 'p1_m6_d1_f2',
                level: 2,
                source: 'Aplicação · Mediana e Sobrevivência na Exponencial',
                prompt: r`A vida útil de um componente segue Exponencial com média $60$ dias ($\lambda = 1/60$), e um vírus permanece ativo por tempo Exponencial com $\lambda = 1/20$ min. Respectivamente, qual a <strong>mediana</strong> de vida do componente e quanto vale $P(T > 15 \mid T > 10)$ para o vírus?`,
                hints: [
                  r`Resolva $e^{-m/60} = 0{,}5$ e use a falta de memória $P(T > 15 \mid T > 10) = P(T > 5)$.`
                ],
                options: [
                  r`$60$ dias e $e^{-15/20}$`,
                  r`$60\ln 2 \approx 41{,}6$ dias e $e^{-5/20} = e^{-1/4}$`,
                  r`$30$ dias e $1 - e^{-1/4}$`,
                  r`$60/\ln 2$ dias e $e^{-10/20}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Na Exponencial, a mediana é $\frac{\ln 2}{\lambda}$ e a condicional de sobrevivência depende apenas do tempo adicional $15 - 10 = 5$.`,
                  steps: [
                    r`Mediana: $e^{-m/60} = 1/2 \implies m = 60\ln 2 \approx 41{,}59$ dias.`,
                    r`Falta de memória: $P(T > 15 \mid T > 10) = P(T > 5) = e^{-5/20} = e^{-1/4}$.`
                  ],
                  pitfalls: r`Achar que a mediana da Exponencial é igual à média ($60$) ou à metade da média ($30$).`
                }
              }
            ]
          },
          {
            id: 'p1_m6_d2',
            shortTitle: 'Distribuição Normal',
            title: 'Degrau 2 · Normal, Padronização $Z$ e Decisão sob Risco',
            concept: {
              body: r`<p>Se $X \sim N(\mu, \sigma^2)$, então $Z = \frac{X - \mu}{\sigma} \sim N(0,1)$.</p>
              <p><strong>Atenção à notação</strong>: $N(100, 100)$ tem variância $\sigma^2 = 100$, logo desvio padrão $\sigma = 10$!</p>`,
              intuition: r`Ao comparar duas Normais tentando bater uma meta ACIMA da média de ambas, uma variância maior pode ser <em>vantajosa</em> porque espalha mais massa para a cauda extrema!`
            },
            example: {
              title: 'Exemplo Guiado · Normal + Geométrica Combinadas',
              body: r`<p>A produção diária é $X \sim N(\mu, \sigma^2)$ e a fábrica para para manutenção no dia em que $|X - \mu| > 2\sigma$. Qual a chance de a 1ª parada ocorrer exatamente no 10º dia?</p>
              <p>Diariamente, $p = P(|Z| > 2) \approx 0{,}0455$. Como os dias são independentes, o dia da 1ª parada é $\text{Geo}(p)$: $P(D = 10) = (1-p)^9 p$.</p>`
            },
            fixations: [
              {
                id: 'p1_m6_d2_f1',
                level: 1,
                source: 'Aquecimento · Notação N(μ, σ²) vs Desvio Padrão',
                prompt: r`Se a nota em um exame segue $X \sim N(100, 100)$, qual é a probabilidade aproximada de um candidato tirar mais que $120$?`,
                hints: [
                  r`Identifique $\sigma = \sqrt{100} = 10$ e calcule $z = (120-100)/10 = 2$.`
                ],
                options: [
                  r`$P(Z > 0{,}2) \approx 42{,}1\%$`,
                  r`$P(Z > 20) \approx 0\%$`,
                  r`$P(Z > 2) \approx 2{,}28\%$`,
                  r`$P(Z < 2) \approx 97{,}72\%$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Na notação padrão $N(\mu, \sigma^2)$, o segundo parâmetro é a variância ($\sigma^2 = 100 \implies \sigma = 10$).`,
                  steps: [
                    r`$Z = \frac{120 - 100}{10} = 2{,}0 \implies P(X > 120) = 1 - \Phi(2) \approx 0{,}0228$.`
                  ],
                  pitfalls: r`Dividir por $100$ em vez de $\sqrt{100} = 10$ dá $z = 0{,}2$.`
                }
              },
              {
                id: 'p1_m6_d2_f2',
                level: 2,
                source: 'Aplicação · Estoque Normal e Meta de Ruptura',
                prompt: r`A demanda diária de um produto é $X \sim N(500,\; 50^2)$. Para que a chance de faltar produto no dia seja de apenas $5\%$ ($z_{0{,}95} \approx 1{,}645$), qual deve ser o estoque inicial $E$?`,
                hints: [
                  r`Queremos $P(X > E) = 0{,}05 \iff \frac{E - 500}{50} = 1{,}645$.`
                ],
                options: [
                  r`$500 - 1{,}645(50) \approx 417{,}75$`,
                  r`$500 + 1{,}96(50) = 598$`,
                  r`$500 + 50/1{,}645 \approx 530{,}4$`,
                  r`$500 + 1{,}645(50) = 582{,}25$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Para ter apenas $5\%$ de falta, o estoque deve ficar $1{,}645$ desvios padrão acima da média.`,
                  steps: [
                    r`$E = \mu + z_{0{,}95}\,\sigma = 500 + 1{,}645 \times 50 = 582{,}25$.`
                  ],
                  pitfalls: r`Subtrair $1{,}645\sigma$ colocaria o estoque abaixo da média, causando falta em $95\%$ dos dias!`
                }
              }
            ]
          },
          {
            id: 'p1_m6_d3',
            shortTitle: 'FGM em Somas & Modelos',
            title: 'Degrau 3 · Identificação de Modelos e Combinações via FGM',
            concept: {
              body: r`<p>Pelo <strong>Teorema da Unicidade da FGM</strong>, se duas VAs têm a mesma FGM em torno de $0$, têm a mesma distribuição:</p>
              <ul>
                <li>$\text{Bin}(n,p)$: $(pe^t + 1 - p)^n$.</li>
                <li>$\text{Poisson}(\lambda)$: $\exp\big(\lambda(e^t - 1)\big)$.</li>
                <li>$N(\mu,\sigma^2)$: $\exp\left(\mu t + \frac{1}{2}\sigma^2 t^2\right)$.</li>
                <li>$\text{Exp}(\lambda)$: $\frac{\lambda}{\lambda - t}$ ($t < \lambda$).</li>
              </ul>`,
              warning: r`Soma de $n$ Exponenciais independentes com a <strong>mesma</strong> taxa $\lambda$ dá $\text{Gama}(n,\lambda)$. Mas com <strong>taxas diferentes</strong> ($\lambda_1 \neq \lambda_2$), o produto $\frac{\lambda_1}{\lambda_1-t}\frac{\lambda_2}{\lambda_2-t}$ NÃO é Gama!`
            },
            example: {
              title: 'Exemplo Guiado · Identificando modelo pela FGM',
              body: r`<p>Se $M_X(t) = \frac{1}{8}(e^t + 1)^3 = \left(\frac{1}{2}e^t + \frac{1}{2}\right)^3$, reconhecemos imediatamente $X \sim \text{Bin}(n=3,\; p=1/2)$!</p>`
            },
            fixations: [
              {
                id: 'p1_m6_d3_f1',
                level: 1,
                source: 'Aquecimento · Soma de Poissons e Geométricas via FGM',
                prompt: r`Se $X_1,\dots,X_k \stackrel{\text{iid}}{\sim} \text{Geo}(p)$ (com $M_{X_i}(t) = \frac{pe^t}{1-(1-p)e^t}$), qual é a distribuição da soma $S = X_1 + \dots + X_k$?`,
                hints: [
                  r`Eleve a FGM de uma Geométrica($p$) à potência $k$.`
                ],
                options: [
                  r`$\text{Binomial Negativa}(k, p)$, com $M_S(t) = \left(\frac{pe^t}{1-(1-p)e^t}\right)^k$.`,
                  r`$\text{Binomial}(k, p)$.`,
                  r`$\text{Geométrica}(kp)$.`,
                  r`$\text{Poisson}(k/p)$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A soma de $k$ tempos geométricos independentes é o tempo até o $k$-ésimo sucesso: Binomial Negativa.`,
                  steps: [
                    r`$M_S(t) = [M_{X_1}(t)]^k = \left(\frac{pe^t}{1-(1-p)e^t}\right)^k$, que é exatamente a FGM da $\text{BN}(k,p)$.`
                  ],
                  pitfalls: r`Confundir com Binomial($k,p$) (que é soma de Bernoullis, não de Geométricas!).`
                }
              },
              {
                id: 'p1_m6_d3_f2',
                level: 2,
                source: 'Aplicação · Combinação Linear de Normais',
                prompt: r`Sejam $X_1, X_2, X_3, X_4$ independentes com $X_j \sim N(j\mu,\; \sigma^2)$. Qual é a distribuição de $Y = \sum_{j=1}^4 (-1)^j X_j = -X_1 + X_2 - X_3 + X_4$?`,
                hints: [
                  r`Na FGM de combinações lineares independentes, $E[Y] = \sum a_j \mu_j$ e $\text{Var}(Y) = \sum a_j^2 \sigma_j^2$ (note que $(-1)^2 = +1$!).`
                ],
                options: [
                  r`$N(0,\; 4\sigma^2)$`,
                  r`$N(2\mu,\; 4\sigma^2)$`,
                  r`$N(2\mu,\; 0)$`,
                  r`$N(10\mu,\; 4\sigma^2)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`As variâncias SEMPRE se somam com sinal $+$, mesmo quando subtraímos variáveis independentes.`,
                  steps: [
                    r`Média: $-\mu + 2\mu - 3\mu + 4\mu = 2\mu$.`,
                    r`Variância: $(-1)^2\sigma^2 + 1^2\sigma^2 + (-1)^2\sigma^2 + 1^2\sigma^2 = 4\sigma^2$.`,
                    r`Pela FGM $\exp(2\mu t + \frac{1}{2}(4\sigma^2)t^2)$, temos $Y \sim N(2\mu, 4\sigma^2)$.`
                  ],
                  pitfalls: r`Cancelar as variâncias $(-\sigma^2 + \sigma^2 - \sigma^2 + \sigma^2 = 0)$ é um erro gravíssimo!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'p1_m6_cx1',
            title: 'Decisão Entre Dois Discos Rígidos (Média vs. Variância)',
            represents: 'Arquétipo: Comparação de probabilidades de cauda em duas Normais',
            statement: r`Dois modelos de bateria têm duração Normal: $D_1 \sim N(\mu_1=42,\; \sigma_1^2=36)$ (isto é, $\sigma_1 = 6$) e $D_2 \sim N(\mu_2=45,\; \sigma_2^2=9)$ ($\sigma_2 = 3$).`,
            checkpoints: [
              {
                id: 'p1_m6_cx1_s1',
                title: 'Etapa 1: Meta de 45 horas',
                prompt: r`Se você precisa que a bateria dure pelo menos $45$ horas, qual modelo oferece maior probabilidade $P(D_i \ge 45)$?`,
                hints: [
                  r`$45$ é exatamente a média de $D_2$ ($50\%$ de chance), mas está acima da média de $D_1$!`
                ],
                options: [
                  r`$D_1$, porque tem maior variância.`,
                  r`Ambos têm $50\%$.`,
                  r`$D_2$ ($50\%$ contra $\approx 30{,}85\%$ de $D_1$).`,
                  r`$D_1$ ($69{,}15\%$ contra $50\%$ de $D_2$).`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Quando a meta coincide com a média de $D_2$, $D_2$ tem $50\%$, enquanto $D_1$ está $0{,}5\sigma$ abaixo da meta.`,
                  steps: [
                    r`$P(D_2 \ge 45) = P(Z \ge 0) = 50\%$.`,
                    r`$P(D_1 \ge 45) = P\left(Z \ge \frac{45-42}{6}\right) = P(Z \ge 0{,}5) \approx 30{,}85\%$.`
                  ],
                  pitfalls: r`Usar $\sigma^2 = 36$ no denominador em vez de $\sigma = 6$.`
                }
              },
              {
                id: 'p1_m6_cx1_s2',
                title: 'Etapa 2: Meta extrema de 49 horas',
                prompt: r`Agora você precisa que a bateria dure pelo menos $49$ horas. Compare os escores $z$ de $D_1$ e $D_2$ em $49$ horas.`,
                hints: [
                  r`Calcule $z_1 = (49-42)/6$ e $z_2 = (49-45)/3$. Quanto MENOR $z$, MAIOR a área à direita!`
                ],
                options: [
                  r`$z_1 = 1{,}17$ e $z_2 = 1{,}33$, logo $D_2$ vence.`,
                  r`$z_1 = 7/36$ e $z_2 = 4/9$.`,
                  r`Os dois dão o mesmo escore $z$.`,
                  r`$z_1 = 7/6 \approx 1{,}17$ e $z_2 = 4/3 \approx 1{,}33$, logo $D_1$ tem MAIOR chance ($12{,}1\%$ vs $9{,}2\%$)!`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Mesmo tendo média menor ($42 < 45$), a variância maior de $D_1$ ($\sigma_1 = 6$) ajuda a alcançar um alvo extremo ($49$h).`,
                  steps: [
                    r`$z_1 = \frac{49-42}{6} = 1{,}167 \implies P(D_1 \ge 49) \approx 12{,}1\%$.`,
                    r`$z_2 = \frac{49-45}{3} = 1{,}333 \implies P(D_2 \ge 49) \approx 9{,}1\%$.`
                  ],
                  pitfalls: r`Escolher $D_2$ automaticamente só porque $\mu_2 > \mu_1$, ignorando que $\sigma_1 = 2\sigma_2$.`
                }
              },
              {
                id: 'p1_m6_cx1_s3',
                title: 'Etapa 3: Ponto de virada entre D₁ e D₂',
                prompt: r`A partir de qual duração $t^*$ o modelo $D_1$ passa a ter probabilidade maior de superar $t$ do que $D_2$?`,
                hints: [
                  r`Iguale os escores $z$: $\frac{t - 42}{6} = \frac{t - 45}{3}$.`
                ],
                options: [
                  r`$t^* = 48$ horas`,
                  r`$t^* = 45$ horas`,
                  r`$t^* = 43{,}5$ horas`,
                  r`$t^* = 50$ horas`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`O cruzamento das caudas ocorre quando $\frac{t-\mu_1}{\sigma_1} = \frac{t-\mu_2}{\sigma_2}$.`,
                  steps: [
                    r`$\frac{t-42}{6} = \frac{t-45}{3} \implies t - 42 = 2t - 90 \implies t^* = 48$.`
                  ],
                  pitfalls: r`Tirar a média $(42+45)/2 = 43{,}5$ ignora que as variâncias são diferentes.`
                }
              }
            ]
          },
          {
            id: 'p1_m6_cx2',
            title: 'Decodificando Expressões via FGM',
            represents: 'Arquétipo: Identificação de distribuições e momentos pela FGM',
            statement: r`Em provas de Probabilidade, muitas vezes recebemos apenas a FGM $M_X(t)$ e precisamos recuperar a distribuição, transformações lineares e momentos.`,
            checkpoints: [
              {
                id: 'p1_m6_cx2_s1',
                title: 'Etapa 1: Calcular E[3X - 1] sem identificar a distribuição',
                prompt: r`Se uma VA $X$ tem FGM $M_X(t) = e^{2t + 5t^2}$, quanto vale $E[3X - 1]$?`,
                hints: [
                  r`Derive $M_X(t)$ em $t=0$ para achar $E[X]$, depois aplique linearidade $3E[X] - 1$.`
                ],
                options: [
                  r`$2$`,
                  r`$5$`,
                  r`$6$`,
                  r`$14$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`O coeficiente de $t$ na exponencial da Normal é $\mu = E[X] = 2$.`,
                  steps: [
                    r`$M_X'(t) = (2 + 10t)e^{2t+5t^2} \implies E[X] = M_X'(0) = 2$.`,
                    r`$E[3X - 1] = 3(2) - 1 = 5$.`
                  ],
                  pitfalls: r`Confundir $5t^2 = \frac{1}{2}\sigma^2 t^2$ com $\sigma^2 = 5$ (aqui $\sigma^2 = 10$, embora não entre em $E[3X-1]$).`
                }
              },
              {
                id: 'p1_m6_cx2_s2',
                title: 'Etapa 2: Identificar modelo discreto por M_X(t)',
                prompt: r`Qual distribuição corresponde exatamente à FGM $M_Y(t) = e^{4(e^t - 1)}$?`,
                hints: [
                  r`Compare com $M(t) = \exp\big(\lambda(e^t - 1)\big)$.`
                ],
                options: [
                  r`$\text{Bin}(4, 1/e)$`,
                  r`$\text{Exp}(4)$`,
                  r`$\text{Poisson}(4)$`,
                  r`$N(4, 1)$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A exponencial dupla $\exp(\lambda(e^t-1))$ é a assinatura exclusiva da $\text{Poisson}(\lambda)$.`,
                  steps: [
                    r`Por unicidade da FGM, $\lambda = 4 \implies Y \sim \text{Poisson}(4)$.`
                  ],
                  pitfalls: r`Confundir com $\text{Exp}(4)$ (cuja FGM é $\frac{4}{4-t}$).`
                }
              },
              {
                id: 'p1_m6_cx2_s3',
                title: 'Etapa 3: Soma de Exponenciais com taxas diferentes',
                prompt: r`Se $T_1 \sim \text{Exp}(1)$ e $T_2 \sim \text{Exp}(2)$ são independentes, a FGM de $T_1 + T_2$ é $\frac{1}{1-t}\cdot\frac{2}{2-t}$ ($t < 1$). A soma $T_1 + T_2$ segue distribuição Gama?`,
                hints: [
                  r`Uma $\text{Gama}(r, \lambda)$ tem FGM $\left(\frac{\lambda}{\lambda - t}\right)^r$, com polos repetidos no mesmo ponto!`
                ],
                options: [
                  r`Sim, $\text{Gama}(2, 3)$.`,
                  r`Sim, $\text{Gama}(2, 3/2)$.`,
                  r`Sim, $\text{Exp}(3)$.`,
                  r`Não: tem dois polos distintos ($t=1$ e $t=2$), logo não é $\text{Gama}(r,\lambda)$ (é Hipoexponencial).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Somar Exponenciais independentes só gera Gama quando TODAS têm a mesma taxa $\lambda$.`,
                  steps: [
                    r`A FGM de $\text{Gama}(2,\lambda)$ exige $(\frac{\lambda}{\lambda-t})^2$, o que não ocorre para $\lambda_1=1 \neq \lambda_2=2$.`
                  ],
                  pitfalls: r`Achar que a soma de quaisquer Exponenciais independentes sempre é Gama.`
                }
              }
            ]
          }
        ]
      }
    ],

    // =========================================================================
    // CONCEITOS & INTERPRETAÇÕES (PROBABILIDADE 1)
    // =========================================================================
    interpretations: {
      cards: [
        {
          title: '1. Disjuntos vs. Independentes',
          topic: 'Fundamentos',
          meaning: r`<strong>Disjuntos</strong> ($A \cap B = \emptyset$) é relação geométrica de conjuntos: os eventos não podem ocorrer juntos. <strong>Independentes</strong> ($P(A\cap B)=P(A)P(B)$) significa que saber que $A$ ocorreu não muda a chance de $B$.`,
          goodModel: r`"Como $P(A) > 0$ e $P(B) > 0$, o fato de $A$ e $B$ serem disjuntos torna-os fortemente dependentes: se $A$ ocorre, $P(B \mid A) = 0 \neq P(B)$."`,
          badTrap: r`NUNCA assuma que eventos disjuntos são independentes (na verdade, para eventos positivos, eles nunca são!).`
        },
        {
          title: '2. Independência 2 a 2 vs. Mútua',
          topic: 'Independência',
          meaning: r`Independência aos pares garante $P(A_i \cap A_j) = P(A_i)P(A_j)$, mas NÃO garante que a interseção tripla fature como $P(A_1)P(A_2)P(A_3)$.`,
          goodModel: r`"No experimento com 4 bolas $\{a,b\},\{a,c\},\{a,d\}$, os pares têm interseção $1/4 = (1/2)^2$, mas $P(E_1\cap E_2\cap E_3) = 1/4 \neq 1/8$, logo não são mutuamente independentes."`,
          badTrap: r`Checar apenas os pares ao provar independência de 3 ou mais eventos.`
        },
        {
          title: '3. Inversão da Condicional e Taxa Base (Bayes)',
          topic: 'Bayes',
          meaning: r`$P(D \mid +)$ (chance de estar doente dado teste positivo) é completamente diferente de $P(+ \mid D)$ (sensibilidade do teste) e depende fortemente da prevalência $P(D)$.`,
          goodModel: r`"Mesmo com $95\%$ de sensibilidade e $1\%$ de falso positivo, para prevalência $0{,}5\%$ a chance real de doença após teste positivo é de apenas $32{,}3\%$."`,
          badTrap: r`Confundir $P(+ \mid D) = 95\%$ com $P(D \mid +)$ (falácia do promotor / da taxa base).`
        },
        {
          title: '4. Saltos na FDA: P(X ≥ x) vs. P(X > x)',
          topic: 'Variáveis Aleatórias',
          meaning: r`Em VAs discretas ou mistas, a probabilidade pontual é o salto $P(X=x) = F(x) - F(x^-)$. Por isso a desigualdade estrita ($>$) e a não-estrita ($\ge$) têm valores diferentes.`,
          goodModel: r`"$P(X \ge x) = 1 - F_X(x^-)$ inclui o salto em $x$, enquanto $P(X > x) = 1 - F_X(x)$ exclui o salto em $x$."`,
          badTrap: r`Usar $1 - F_X(x)$ para calcular $P(X \ge x)$ em distribuições discretas.`
        },
        {
          title: '5. Paradoxo da Inspeção (Viés de Tamanho)',
          topic: 'Esperança',
          meaning: r`Amostrando diretamente um indivíduo em vez de um grupo, grupos maiores têm probabilidade proporcional ao seu tamanho de serem representados.`,
          goodModel: r`"A média por ônibus é $40$, mas a média de colegas vista por um aluno sorteado ao acaso é $40{,}27 > 40$."`,
          badTrap: r`Achar que a média percebida por um elemento sorteado coincide com a média simples dos grupos.`
        },
        {
          title: '6. Falta de Memória (Geométrica e Exponencial)',
          topic: 'Modelos Clássicos',
          meaning: r`O tempo restante de espera não depende de quanto tempo já se passou sem sucesso/falha: $P(X > m+n \mid X > m) = P(X > n)$.`,
          goodModel: r`"Se a lâmpada já durou $10$ dias, a probabilidade de durar mais $4$ dias é idêntica à de uma lâmpada nova durar $4$ dias."`,
          badTrap: r`Aplicar falta de memória à Normal ou à Uniforme (só vale na Geométrica e na Exponencial!).`
        },
        {
          title: '7. Variância em Combinações Lineares Independentes',
          topic: 'Variância',
          meaning: r`Na diferença $X - Y$ de VAs independentes, as incertezas se somam: $\text{Var}(X - Y) = \text{Var}(X) + (-1)^2\text{Var}(Y) = \text{Var}(X) + \text{Var}(Y)$.`,
          goodModel: r`"Para $Y = -X_1 + X_2 - X_3 + X_4$ independentes com variância $\sigma^2$, temos $\text{Var}(Y) = 4\sigma^2$."`,
          badTrap: r`Subtrair variâncias ao calcular $\text{Var}(X - Y)$.`
        },
        {
          title: '8. Risco, Variância e Metas Extremas',
          topic: 'Normal',
          meaning: r`Para metas acima da média de dois modelos Normais, aumentar a variância pode aumentar a chance de atingir valores extremos na cauda direita.`,
          goodModel: r`"Embora $\mu_1 = 42 < \mu_2 = 45$, como $\sigma_1 = 6 > \sigma_2 = 3$, a partir de $t^* = 48$h o modelo $D_1$ supera $D_2$ em probabilidade de sucesso."`,
          badTrap: r`Escolher o modelo de maior média sem comparar o escore $z = (t-\mu)/\sigma$ na meta desejada.`
        }
      ],
      quiz: [
        {
          id: 'p1_interp_q1',
          level: 1,
          source: 'Conceito · Disjuntos vs Independentes',
          prompt: r`Se dois eventos $A$ e $B$ têm $P(A) = 0{,}4$ e $P(B) = 0{,}5$ e são mutuamente exclusivos ($A \cap B = \emptyset$), eles são independentes?`,
          hints: [r`Compare $P(A\cap B) = 0$ com $P(A)P(B) = 0{,}20$.`],
          options: [
            r`Sim, porque $0{,}4 + 0{,}5 \le 1$.`,
            r`Não: como $P(A\cap B) = 0 \neq 0{,}20$, eles são dependentes.`,
            r`Sim, porque um não interfere no outro.`,
            r`Só se $A \cup B = \Omega$.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Eventos disjuntos com probabilidades positivas nunca são independentes.`,
            steps: [
              r`$P(A\cap B) = 0 \neq P(A)P(B) = 0{,}20$.`
            ],
            pitfalls: r`Confundir exclusão mútua com independência.`
          }
        },
        {
          id: 'p1_interp_q2',
          level: 1,
          source: 'Conceito · Saltos da FDA',
          prompt: r`Para uma VA discreta $X$, qual expressão calcula corretamente $P(X \ge 3)$ em termos da FDA $F_X$?`,
          hints: [r`O evento $X \ge 3$ é o complementar de $X < 3$.`],
          options: [
            r`$1 - F_X(3)$`,
            r`$F_X(3)$`,
            r`$1 - F_X(3^-)$`,
            r`$F_X(3) - F_X(3^-)$`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Para incluir o ponto $X=3$, devemos subtrair apenas a massa estritamente abaixo de $3$ ($F_X(3^-)$).`,
            steps: [
              r`$P(X \ge 3) = 1 - P(X < 3) = 1 - F_X(3^-)$.`
            ],
            pitfalls: r`$1 - F_X(3)$ calcula $P(X > 3)$, deixando $X=3$ de fora.`
          }
        },
        {
          id: 'p1_interp_q3',
          level: 2,
          source: 'Conceito · Caixas de Bertrand',
          prompt: r`Por que nas 3 caixas (OO, OP, PP), após retirar uma moeda de ouro, a chance de a outra moeda da mesma caixa ser ouro é $2/3$ e não $1/2$?`,
          hints: [r`Quantas moedas de ouro existem na caixa OO contra a caixa OP?`],
          options: [
            r`Porque há 2 moedas de ouro no total.`,
            r`Na verdade é $1/2$, pois só sobraram 2 caixas.`,
            r`Porque a prata pesa menos.`,
            r`Porque há 2 formas equiprováveis de tirar ouro da caixa OO contra apenas 1 forma na caixa OP.`
          ],
          correctIndex: 3,
          explanation: {
            idea: r`A evidência "saiu ouro" favorece a caixa OO na razão $2:1$ sobre a caixa OP.`,
            steps: [
              r`Pelo Teorema de Bayes: $P(OO \mid O_1) = \frac{1/3}{1/3 + 1/6} = \frac{2}{3}$.`
            ],
            pitfalls: r`Tratar hipóteses sobreviventes como igualmente prováveis após observar um dado informativo.`
          }
        },
        {
          id: 'p1_interp_q4',
          level: 1,
          source: 'Conceito · Falta de Memória',
          prompt: r`Se o tempo de espera $T$ segue uma distribuição Uniforme $U(0, 10)$, ele possui a propriedade da falta de memória?`,
          hints: [r`Compare $P(T > 9 \mid T > 5) = 1/5$ com $P(T > 4) = 6/10$.`],
          options: [
            r`Não: $P(T > 9 \mid T > 5) = 1/5 \neq P(T > 4) = 3/5$; quanto mais tempo passa em $[0,10]$, mais perto do fim está.`,
            r`Sim, porque todas as densidades constantes têm falta de memória.`,
            r`Sim, desde que $T > 0$.`,
            r`Só se a média for $5$.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`No domínio contínuo, a Exponencial é a ÚNICA distribuição com falta de memória.`,
            steps: [
              r`$P(T > 9 \mid T > 5) = \frac{1/10}{5/10} = 0{,}20$, enquanto $P(T > 4) = 0{,}60$.`
            ],
            pitfalls: r`Achar que densidade constante implica ausência de memória.`
          }
        },
        {
          id: 'p1_interp_q5',
          level: 2,
          source: 'Conceito · FGM e Variância',
          prompt: r`Se $X$ e $Y$ são independentes com $\text{Var}(X) = 5$ e $\text{Var}(Y) = 3$, quanto vale $\text{Var}(2X - Y)$?`,
          hints: [r`Use $\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y)$.`],
          options: [
            r`$7$`,
            r`$23$`,
            r`$17$`,
            r`$4$`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`O sinal negativo fica ao quadrado ($ (-1)^2 = +1$) e o fator $2$ vira $2^2 = 4$.`,
            steps: [
              r`$\text{Var}(2X - Y) = 4(5) + 1(3) = 23$.`
            ],
            pitfalls: r`Subtrair $3$ (dando $17$) ou esquecer de elevar o $2$ ao quadrado (dando $13$).`
          }
        },
        {
          id: 'p1_interp_q6',
          level: 2,
          source: 'Conceito · Urna de Pólya',
          prompt: r`Na Urna de Pólya ($a$ azuis, $b$ brancas, devolve $+c$ da mesma cor), a 1ª e a 2ª retiradas são independentes?`,
          hints: [r`$P(A_2) = a/(a+b)$, mas $P(A_2 \mid A_1) = (a+c)/(a+b+c)$!`],
          options: [
            r`Sim, porque $P(A_2) = P(A_1) = \frac{a}{a+b}$.`,
            r`Sim, desde que $c = 0$.`,
            r`Não (para $c > 0$): $P(A_2 \mid A_1) = \frac{a+c}{a+b+c} > P(A_2)$, embora as marginais sejam iguais!`,
            r`Não, porque $P(A_2) \neq P(A_1)$.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Ter a mesma probabilidade marginal não implica independência!`,
            steps: [
              r`$P(A_2 \mid A_1) = \frac{a+c}{a+b+c} \neq \frac{a}{a+b} = P(A_2)$ sempre que $c \neq 0$ e $a,b > 0$.`
            ],
            pitfalls: r`Confundir "identicamente distribuídas" ($P(A_1)=P(A_2)$) com "independentes".`
          }
        },
        {
          id: 'p1_interp_q7',
          level: 1,
          source: 'Conceito · Exponencial Média vs Mediana',
          prompt: r`Na distribuição Exponencial($\lambda$), qual relação entre média $\mu$ e mediana $m$ é sempre verdadeira?`,
          hints: [r`Compare $\mu = 1/\lambda$ com $m = \frac{\ln 2}{\lambda} \approx \frac{0{,}693}{\lambda}$.`],
          options: [
            r`$\mu = m$`,
            r`$\mu < m$`,
            r`Depende do valor de $\lambda$`,
            r`$m = (\ln 2)\mu \approx 0{,}693\mu < \mu$`
          ],
          correctIndex: 3,
          explanation: {
            idea: r`Como a Exponencial é assimétrica à direita, a cauda longa puxa a média para cima da mediana.`,
            steps: [
              r`$m = \frac{\ln 2}{\lambda} \approx 0{,}693\cdot \frac{1}{\lambda} < \mu$.`
            ],
            pitfalls: r`Assumir que média e mediana coincidem (isso só vale em distribuições simétricas como a Normal).`
          }
        },
        {
          id: 'p1_interp_q8',
          level: 2,
          source: 'Conceito · Soma de Exponenciais',
          prompt: r`A soma de duas Exponenciais independentes com taxas DIFERENTES ($\lambda_1 \neq \lambda_2$) segue distribuição Gama?`,
          hints: [r`Olhe para os polos da FGM $\frac{\lambda_1}{\lambda_1-t}\cdot\frac{\lambda_2}{\lambda_2-t}$.`],
          options: [
            r`Não: a Gama exige que todas as Exponenciais somadas tenham exatamente a mesma taxa $\lambda$.`,
            r`Sim, $\text{Gama}(2, \lambda_1 + \lambda_2)$.`,
            r`Sim, $\text{Gama}(2, \frac{\lambda_1+\lambda_2}{2})$.`,
            r`Sim, se $\lambda_1, \lambda_2 > 1$.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`A soma de $n$ $\text{Exp}(\lambda)$ iid é $\text{Gama}(n,\lambda)$, mas taxas diferentes quebram a forma da FGM da Gama.`,
            steps: [
              r`$\frac{\lambda_1}{\lambda_1-t}\frac{\lambda_2}{\lambda_2-t} \neq \left(\frac{\lambda}{\lambda-t}\right)^2$ para $\lambda_1 \neq \lambda_2$.`
            ],
            pitfalls: r`Generalizar a soma de Exponenciais iid para taxas distintas.`
          }
        }
      ]
    },

    summaries: {
      decisionTree: [
        { question: 'Preciso contar ou provar propriedades de σ-álgebras?', answer: r`Cheque os 3 axiomas ($\Omega \in \mathcal{F}$, complementar, união enumerável). Interseção de $\sigma$-álgebras é $\sigma$-álgebra; união NÃO em geral.` },
        { question: 'Como limitar P(A ∩ B) ou interseção de n eventos sem independência?', answer: r`2 eventos: $P(A)+P(B)-1 \le P(A\cap B) \le \min\{P(A),P(B)\}$. $n$ eventos: <strong>Bonferroni</strong> $P(\bigcap A_k) \ge 1 - \sum P(A_k^c)$.` },
        { question: 'Inverter uma condicional P(H | Evidência)?', answer: r`Monte a árvore de probabilidades, ache $P(E) = \sum P(E|H_j)P(H_j)$ (Prob. Total) e divida pelo caminho de $H$ (<strong>Bayes</strong>).` },
        { question: 'Amostra sem reposição vs. com reposição?', answer: r`Com reposição (ou população infinita): <strong>Binomial</strong>. Sem reposição em população finita $N$: <strong>Hipergeométrica</strong>.` },
        { question: 'Contar tentativas até o 1º ou r-ésimo sucesso?', answer: r`Até o 1º sucesso: <strong>Geométrica($p$)</strong>. Até o $r$-ésimo sucesso: <strong>Binomial Negativa($r,p$)</strong>.` },
        { question: 'Soma ou transformação linear de VAs independentes?', answer: r`Use a <strong>FGM</strong>: $M_{aX+b}(t) = e^{bt}M_X(at)$ e $M_{X+Y}(t) = M_X(t)M_Y(t)$.` }
      ],
      customTables: [
        {
          title: 'Tabela Mestra de Modelos Discretos e Contínuos (Prob 1)',
          headers: ['Modelo', 'PMF / PDF', 'E[X]', 'Var(X)', 'FGM M_X(t)'],
          rows: [
            ['Binomial(n, p)', r`$\binom{n}{k}p^k(1-p)^{n-k}$`, r`$np$`, r`$np(1-p)$`, r`$(pe^t + 1 - p)^n$`],
            ['Hipergeométrica(N, K, n)', r`$\frac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$`, r`$n\frac{K}{N}$`, r`$n\frac{K}{N}\left(1-\frac{K}{N}\right)\frac{N-n}{N-1}$`, 'Sem forma elementar'],
            ['Poisson(λ)', r`$\frac{e^{-\lambda}\lambda^k}{k!}$`, r`$\lambda$`, r`$\lambda$`, r`$\exp(\lambda(e^t-1))$`],
            ['Geométrica(p) em {1,2,…}', r`$(1-p)^{k-1}p$`, r`$1/p$`, r`$(1-p)/p^2$`, r`$\frac{pe^t}{1-(1-p)e^t}$`],
            ['Bin. Negativa(r, p)', r`$\binom{k-1}{r-1}p^r(1-p)^{k-r}$`, r`$r/p$`, r`$r(1-p)/p^2$`, r`$\left(\frac{pe^t}{1-(1-p)e^t}\right)^r$`],
            ['Uniforme(a, b)', r`$\frac{1}{b-a}$ em $(a,b)$`, r`$\frac{a+b}{2}$`, r`$\frac{(b-a)^2}{12}$`, r`$\frac{e^{tb}-e^{ta}}{t(b-a)}$`],
            ['Exponencial(λ)', r`$\lambda e^{-\lambda x}$ ($x\ge 0$)`, r`$1/\lambda$`, r`$1/\lambda^2$`, r`$\frac{\lambda}{\lambda-t}$ ($t < \lambda$)`],
            ['Normal(μ, σ²)', r`$\frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$`, r`$\mu$`, r`$\sigma^2$`, r`$\exp\left(\mu t + \frac{1}{2}\sigma^2 t^2\right)$`]
          ]
        }
      ]
    }
  };
})();
