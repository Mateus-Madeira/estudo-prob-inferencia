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
              body: r`<p>Uma coleção $\mathcal{F}$ de subconjuntos de $\Omega$ é uma <strong>$\sigma$-álgebra</strong> se satisfaz três regras de fechamento:</p>
              <ol>
                <li>$\Omega \in \mathcal{F}$ (o espaço inteiro é mensurável, e pelo item 2 $\emptyset = \Omega^c \in \mathcal{F}$);</li>
                <li>$A \in \mathcal{F} \implies A^c \in \mathcal{F}$ (se sabemos a chance de $A$, sabemos a de "não-$A$");</li>
                <li>$A_1, A_2, \dots \in \mathcal{F} \implies \bigcup_{i=1}^\infty A_i \in \mathcal{F}$ (fechada para uniões enumeráveis — e, por De Morgan, também para interseções enumeráveis!).</li>
              </ol>
              <p><strong>Traduções rápidas para conjuntos</strong>: "pelo menos um" $= A\cup B\cup C$; "nenhum" $= (A\cup B\cup C)^c = A^c\cap B^c\cap C^c$; "exatamente um" $= (A\cap B^c\cap C^c)\cup(A^c\cap B\cap C^c)\cup(A^c\cap B^c\cap C)$.</p>`,
              intuition: r`Pense na $\sigma$-álgebra como o catálogo de perguntas "sim ou não" que o experimento consegue responder de maneira coerente.`,
              shortcut: r`Em conjuntos finitos com $m$ elementos, contar $\sigma$-álgebras é contar <strong>partições</strong> (números de Bell: $B_2=2$, $B_3=5$, $B_4=15$). E para expressões de "no máximo..." ou "pelo menos...", passe para o <strong>complementar</strong> antes de montar a fórmula!`
            },
            example: {
              title: 'Exemplo Guiado · Contando as 5 σ-álgebras em Ω = {a, b, c}',
              body: r`<p><strong>Passo 1 (Ideia das partições):</strong> Toda $\sigma$-álgebra finita é gerada por blocos disjuntos (átomos) que cobrem $\Omega$. Como $|\Omega|=3$, podemos quebrar $\{a,b,c\}$ em 1, 2 ou 3 blocos.</p>
              <p><strong>Passo 2 (Listando cada caso):</strong></p>
              <ul>
                <li><strong>1 bloco</strong>: $\{a,b,c\} \implies \mathcal{F}_1 = \{\emptyset, \Omega\}$ (2 elementos).</li>
                <li><strong>2 blocos</strong>: temos 3 escolhas de quem fica sozinho: $\{a\}|\{b,c\}$, $\{b\}|\{a,c\}$, $\{c\}|\{a,b\}$. Cada uma gera 4 subconjuntos ($\emptyset$, bloco 1, bloco 2, $\Omega$), dando $\mathcal{F}_2, \mathcal{F}_3, \mathcal{F}_4$.</li>
                <li><strong>3 blocos</strong>: $\{a\}|\{b\}|\{c\} \implies \mathcal{F}_5 = \mathcal{P}(\Omega)$ ($2^3 = 8$ elementos).</li>
              </ul>
              <p><strong>Passo 3 (Conclusão):</strong> $1 + 3 + 1 = 5$ $\sigma$-álgebras ao todo. Nenhuma $\sigma$-álgebra em $\{a,b,c\}$ pode ter 6 elementos, porque $6$ não é potência de $2$!</p>`
            },
            fixations: [
              {
                id: 'p1_m1_d1_f1',
                level: 1,
                source: 'Aquecimento · Operações com σ-Álgebras',
                prompt: r`Se $\mathcal{F}_1$ e $\mathcal{F}_2$ são duas $\sigma$-álgebras sobre o mesmo espaço amostral $\Omega$, o que é sempre verdade sobre $\mathcal{F}_1 \cap \mathcal{F}_2$ e $\mathcal{F}_1 \cup \mathcal{F}_2$?`,
                hints: [
                  r`Para $\mathcal{F}_1 \cap \mathcal{F}_2$, um conjunto só entra se estiver simultaneamente em $\mathcal{F}_1$ e em $\mathcal{F}_2$.`,
                  r`Para $\mathcal{F}_1 \cup \mathcal{F}_2$, teste $\Omega=\{a,b,c\}$, $\mathcal{F}_1=\{\emptyset,\{a\},\{b,c\},\Omega\}$ e $\mathcal{F}_2=\{\emptyset,\{b\},\{a,c\},\Omega\}$.`
                ],
                options: [
                  r`Apenas a união $\mathcal{F}_1 \cup \mathcal{F}_2$ é sempre $\sigma$-álgebra.`,
                  r`$\mathcal{F}_1 \cap \mathcal{F}_2$ é sempre uma $\sigma$-álgebra, mas $\mathcal{F}_1 \cup \mathcal{F}_2$ NÃO é necessariamente $\sigma$-álgebra.`,
                  r`Ambas são sempre $\sigma$-álgebras.`,
                  r`Nenhuma das duas é $\sigma$-álgebra em geral.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A interseção exige que os conjuntos satisfaçam os axiomas nos dois sistemas ao mesmo tempo; já a união mistura conjuntos de $\mathcal{F}_1$ e $\mathcal{F}_2$ sem garantir que a união entre eles pertença a algum dos dois.`,
                  steps: [
                    r`<strong>Passo 1 (Interseção):</strong> $\Omega \in \mathcal{F}_1$ e $\Omega \in \mathcal{F}_2 \implies \Omega \in \mathcal{F}_1 \cap \mathcal{F}_2$.`,
                    r`Se $A \in \mathcal{F}_1 \cap \mathcal{F}_2$, então $A \in \mathcal{F}_1$ e $A \in \mathcal{F}_2 \implies A^c \in \mathcal{F}_1$ e $A^c \in \mathcal{F}_2 \implies A^c \in \mathcal{F}_1 \cap \mathcal{F}_2$ (o mesmo vale para união enumerável).`,
                    r`<strong>Passo 2 (Contraexemplo para a união):</strong> Tome $\mathcal{F}_1 = \{\emptyset,\{a\},\{b,c\},\Omega\}$ e $\mathcal{F}_2 = \{\emptyset,\{b\},\{a,c\},\Omega\}$. Note que $\{a\} \in \mathcal{F}_1 \cup \mathcal{F}_2$ e $\{b\} \in \mathcal{F}_1 \cup \mathcal{F}_2$, mas $\{a\}\cup\{b\} = \{a,b\}$ não está em $\mathcal{F}_1$ nem em $\mathcal{F}_2$!`
                  ],
                  pitfalls: r`Confundir "fechada para uniões de seus próprios elementos" com "a união de duas $\sigma$-álgebras ser $\sigma$-álgebra".`,
                  shortcut: r`Regra universal da álgebra: interseção de estruturas fechadas (subgrupos, subespaços, $\sigma$-álgebras) quase sempre preserva a estrutura; união quase nunca preserva!`
                }
              },
              {
                id: 'p1_m1_d1_f2',
                level: 2,
                source: 'Aplicação · Espaço Amostral e Eventos',
                prompt: r`Considere o evento "ocorrem no máximo dois dos eventos $A, B, C$" em $\Omega$. Qual expressão em teoria de conjuntos representa exatamente esse evento?`,
                hints: [
                  r`Com 3 eventos, os números possíveis de ocorrências são $0, 1, 2$ ou $3$.`,
                  r`Passar para o complementar reduz "0, 1 ou 2" a um único caso: "todos os 3 ocorrem".`
                ],
                options: [
                  r`$(A \cap B \cap C)^c = A^c \cup B^c \cup C^c$`,
                  r`$A^c \cap B^c \cap C^c$`,
                  r`$(A \cup B \cup C)^c$`,
                  r`$(A \cap B) \cup (A \cap C) \cup (B \cap C)$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`"No máximo dois" significa qualquer cenário EXCETO os três ocorrerem simultaneamente.`,
                  steps: [
                    r`<strong>Passo 1:</strong> O único cenário proibido é "todos os três ocorrem", que em conjuntos é $A \cap B \cap C$.`,
                    r`<strong>Passo 2:</strong> Logo o evento desejado é o complementar $(A \cap B \cap C)^c$.`,
                    r`<strong>Passo 3:</strong> Aplicando a Lei de De Morgan, $(A \cap B \cap C)^c = A^c \cup B^c \cup C^c$ (pelo menos um falha).`
                  ],
                  pitfalls: r`$A^c \cap B^c \cap C^c$ é "nenhum ocorre" (0 ocorrências), e $(A\cap B)\cup(A\cap C)\cup(B\cap C)$ é "pelo menos dois ocorrem".`,
                  shortcut: r`Sempre que aparecer "no máximo $n-1$" entre $n$ eventos, negue "todos os $n$": $(A_1 \cap \dots \cap A_n)^c$.`
                }
              }
            ]
          },
          {
            id: 'p1_m1_d2',
            shortTitle: 'Axiomas e Desigualdades',
            title: 'Degrau 2 · Axiomas de Kolmogorov, Inclusão-Exclusão e Limites',
            concept: {
              body: r`<p>Dos três axiomas de Kolmogorov ($P(A)\ge 0$, $P(\Omega)=1$ e aditividade enumerável para disjuntos) seguem todas as regras de cálculo:</p>
              <ul>
                <li><strong>Inclusão-Exclusão</strong>: $P(A\cup B) = P(A) + P(B) - P(A\cap B)$.</li>
                <li><strong>Desigualdade de Boole</strong>: $P\left(\bigcup_{k=1}^n B_k\right) \le \sum_{k=1}^n P(B_k)$.</li>
                <li><strong>Desigualdade de Bonferroni</strong>: $P\left(\bigcap_{k=1}^n A_k\right) \ge 1 - \sum_{k=1}^n P(A_k^c)$.</li>
              </ul>`,
              intuition: r`Não precisa saber se $A$ e $B$ são independentes para limitar $P(A\cap B)$: basta usar que $P(A\cup B) \le 1$ (dá o piso) e $A\cap B \subset A, B$ (dá o teto).`,
              shortcut: r`<strong>Fórmula instantânea de limites para $P(A\cap B)$:</strong> $\max\{0,\; P(A)+P(B)-1\} \le P(A\cap B) \le \min\{P(A), P(B)\}$.`
            },
            example: {
              title: 'Exemplo Guiado · Prendendo P(A ∩ B) entre 1/8 e 3/8',
              body: r`<p>Dados $P(A) = 3/4$ e $P(B) = 3/8$, qual é o menor e o maior valor possível para $P(A\cap B)$?</p>
              <p><strong>Passo 1 (Teto — maior interseção possível):</strong> Como $A\cap B \subseteq A$ e $A\cap B \subseteq B$, temos $P(A\cap B) \le \min\{3/4,\; 3/8\} = 3/8$ (ocorre quando $B \subseteq A$).</p>
              <p><strong>Passo 2 (Piso — menor interseção possível):</strong> Pela Inclusão-Exclusão, $P(A\cup B) = P(A) + P(B) - P(A\cap B)$. Como toda probabilidade é $\le 1$, temos:</p>
              $$\frac{3}{4} + \frac{3}{8} - P(A\cap B) \le 1 \implies \frac{9}{8} - 1 \le P(A\cap B) \implies P(A\cap B) \ge \frac{1}{8}.$$`
            },
            fixations: [
              {
                id: 'p1_m1_d2_f1',
                level: 1,
                source: 'Aquecimento · Probabilidade Justa e Pesos',
                prompt: r`Em um dado de 6 faces, atribui-se $P(\{\omega\}) = \frac{|\omega - 3|}{9}$ para $\omega \in \{1,2,3,4,5,6\}$. Essa função define uma medida de probabilidade válida e qual a chance de sair número par?`,
                hints: [
                  r`Calcule $|\omega - 3|$ para cada face de $1$ a $6$ e verifique se a soma dá $9/9 = 1$.`,
                  r`Depois, some apenas as probabilidades das faces pares $\{2, 4, 6\}$.`
                ],
                options: [
                  r`Não é válida pois $P(\{3\}) = 0$.`,
                  r`É válida, e $P(\text{par}) = 1/2$.`,
                  r`É válida ($\sum P(\{\omega\}) = 9/9 = 1$), e $P(\text{par}) = \frac{1+1+3}{9} = \frac{5}{9}$ (dado viciado).`,
                  r`É válida, e $P(\text{par}) = 4/9$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Os axiomas exigem apenas $P(\{\omega\}) \ge 0$ (zero é permitido!) e soma total igual a $1$.`,
                  steps: [
                    r`<strong>Passo 1 (Listar todas as faces):</strong> $p(1)=\frac{|1-3|}{9}=\frac{2}{9}$, $p(2)=\frac{1}{9}$, $p(3)=\frac{0}{9}=0$, $p(4)=\frac{1}{9}$, $p(5)=\frac{2}{9}$, $p(6)=\frac{3}{9}$.`,
                    r`<strong>Passo 2 (Checar soma total):</strong> $\frac{2+1+0+1+2+3}{9} = \frac{9}{9} = 1$ (medida válida!).`,
                    r`<strong>Passo 3 (Evento par $\{2,4,6\}$):</strong> $P(\text{par}) = p(2)+p(4)+p(6) = \frac{1+1+3}{9} = \frac{5}{9}$ (como $5/9 \neq 4/9$, o dado não é equilibrado).`
                  ],
                  pitfalls: r`Rejeitar a função só porque $p(3)=0$: probabilidade $0$ não viola nenhum axioma.`,
                  shortcut: r`Para validar uma PMF discreta, basta checar 2 coisas: todos os termos $\ge 0$ e soma $= 1$.`
                }
              },
              {
                id: 'p1_m1_d2_f2',
                level: 2,
                source: 'Aplicação · Exatamente Um Evento',
                prompt: r`Uma empresa concorre a dois contratos $A$ e $B$. Sabe-se que a chance de ganhar pelo menos um é $0{,}90$ e a de ganhar ambos é $0{,}50$. Qual a probabilidade de ganhar <strong>exatamente um</strong> contrato?`,
                hints: [
                  r`Desenhe mentalmente o diagrama de Venn: $A \cup B$ é formado por "exatamente um" mais "ambos" ($A \cap B$).`,
                  r`Subtraia $P(A\cap B)$ de $P(A\cup B)$ — você não precisa saber $P(A)$ e $P(B)$ isoladamente!`
                ],
                options: [
                  r`$0{,}20$`,
                  r`$0{,}50$`,
                  r`$0{,}70$`,
                  r`$0{,}40$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`O evento "exatamente um" é a diferença entre "pelo menos um" ($A\cup B$) e "ambos" ($A\cap B$).`,
                  steps: [
                    r`<strong>Passo 1:</strong> Particionamos a união em dois pedaços disjuntos: $A\cup B = (\text{exatamente um}) \cup (A\cap B)$.`,
                    r`<strong>Passo 2:</strong> Pela aditividade, $P(A\cup B) = P(\text{exatamente um}) + P(A\cap B)$.`,
                    r`<strong>Passo 3:</strong> Substituindo os valores: $0{,}90 = P(\text{exatamente um}) + 0{,}50 \implies P(\text{exatamente um}) = 0{,}40$.`
                  ],
                  pitfalls: r`Tentar achar $P(A)$ e $P(B)$ separados (o sistema é indeterminado para $P(A)$ e $P(B)$, mas a diferença simétrica sai direto!).`,
                  shortcut: r`<strong>Identidade de Venn relâmpago:</strong> $P(\text{exatamente 1 entre } A,B) = P(A\cup B) - P(A\cap B)$.`
                }
              }
            ]
          },
          {
            id: 'p1_m1_d3',
            shortTitle: 'Prob. Geométrica e Pólya',
            title: 'Degrau 3 · Probabilidade Geométrica e Urna de Pólya',
            concept: {
              body: r`<p>Em modelos contínuos uniformes (<strong>probabilidade geométrica</strong>), $P(A) = \frac{\text{Medida}(A)}{\text{Medida}(\Omega)}$ (comprimento, área ou volume).</p>
              <p>Já na <strong>Urna de Pólya</strong> ($a$ bolas azuis, $b$ brancas; sorteia-se 1 bola e devolve-se ela mais $c$ da mesma cor), a cada rodada entram $c$ bolas novas, mas as probabilidades marginais mantêm uma simetria notável.</p>`,
              intuition: r`Na probabilidade geométrica, sempre desenhe o retângulo $\Omega$ primeiro e ache onde a reta de corte cruza os eixos ($x=0$ e $y=0$).`,
              shortcut: r`<strong>Atalho da Urna de Pólya:</strong> para qualquer $k \ge 1$ e qualquer reforço $c \ge 0$, a probabilidade marginal de a $k$-ésima bola ser azul é SEMPRE $\frac{a}{a+b}$ (independe de $c$ e de $k$!).`
            },
            example: {
              title: 'Exemplo Guiado · Ligação Telefônica em [9h, 11h]',
              body: r`<p>Uma ligação chega uniformemente entre 9h e 11h. Qual a chance de ocorrer entre 9h30 e 10h45?</p>
              <p><strong>Passo 1 (Converter para a mesma unidade):</strong> O intervalo total $[9\text{h}, 11\text{h}]$ tem $2\text{ horas} = 120\text{ min}$.</p>
              <p><strong>Passo 2 (Medir o intervalo favorável):</strong> De 9h30 até 10h45 são $30 + 45 = 75\text{ min}$.</p>
              <p><strong>Passo 3 (Dividir):</strong> $P = \frac{75}{120} = \frac{5}{8} = 0{,}625$.</p>`
            },
            fixations: [
              {
                id: 'p1_m1_d3_f1',
                level: 1,
                source: 'Aquecimento · Probabilidade Geométrica no Retângulo',
                prompt: r`Escolhem-se ao acaso $x \in [0, a]$ e $y \in [0, b]$ de forma uniforme no retângulo $[0,a]\times[0,b]$. Qual a probabilidade de $bx + ay \le \frac{ab}{2}$?`,
                hints: [
                  r`Divida a desigualdade por $ab$ para enxergar os interceptos: $\frac{x}{a} + \frac{y}{b} \le \frac{1}{2}$.`,
                  r`A região é um triângulo retângulo na origem com base $a/2$ e altura $b/2$.`
                ],
                options: [
                  r`$\frac{1}{8}$`,
                  r`$\frac{1}{4}$`,
                  r`$\frac{1}{2}$`,
                  r`$\frac{3}{8}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Dividir $bx + ay \le ab/2$ por $ab$ mostra imediatamente os cortes nos eixos em $(a/2, 0)$ e $(0, b/2)$.`,
                  steps: [
                    r`<strong>Passo 1 (Interceptos):</strong> Fazendo $y=0$, $bx = ab/2 \implies x = a/2$. Fazendo $x=0$, $ay = ab/2 \implies y = b/2$.`,
                    r`<strong>Passo 2 (Área favorável):</strong> Como $x \ge 0$ e $y \ge 0$, a região é um triângulo retângulo de catetos $a/2$ e $b/2$, logo $\text{Área}(A) = \frac{1}{2}\cdot\frac{a}{2}\cdot\frac{b}{2} = \frac{ab}{8}$.`,
                    r`<strong>Passo 3 (Razão das áreas):</strong> $P(A) = \frac{\text{Área}(A)}{\text{Área}(\Omega)} = \frac{ab/8}{ab} = \frac{1}{8}$.`
                  ],
                  pitfalls: r`Esquecer o fator $1/2$ da fórmula da área do triângulo e responder $1/4$.`,
                  shortcut: r`<strong>Truque da normalização:</strong> divida por $ab$ para transformar o retângulo $[0,a]\times[0,b]$ no quadrado unitário $[0,1]^2$: $u + v \le 1/2$ tem área $\frac{1}{2}(1/2)^2 = 1/8$!`
                }
              },
              {
                id: 'p1_m1_d3_f2',
                level: 2,
                source: 'Aplicação · Urna de Pólya',
                prompt: r`Uma urna tem $a$ bolas azuis e $b$ brancas. Sorteia-se uma bola e devolve-se ela junto com $c$ bolas da mesma cor. Qual é a probabilidade de a <strong>2ª bola sorteada</strong> ser azul?`,
                hints: [
                  r`Use a Lei da Probabilidade Total abrindo os dois cenários possíveis da 1ª retirada: Azul ($A_1$) ou Branca ($B_1$).`,
                  r`Em ambos os cenários, o denominador da 2ª retirada passa a ser $a + b + c$.`
                ],
                options: [
                  r`$\frac{a+c}{a+b+c}$`,
                  r`$\frac{a}{a+b}$ (independe de $c$!)`,
                  r`$\frac{a^2}{(a+b)^2}$`,
                  r`$\frac{a}{a+b+c}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Embora o reforço $c$ mude a urna depois da 1ª bola, a média ponderada entre os dois caminhos cancela $c$ exatamente.`,
                  steps: [
                    r`<strong>Passo 1 (Caminho 1 — 1ª foi Azul):</strong> $P(A_1) = \frac{a}{a+b}$. Devolve +$c$ azuis, então $P(A_2 \mid A_1) = \frac{a+c}{a+b+c}$.`,
                    r`<strong>Passo 2 (Caminho 2 — 1ª foi Branca):</strong> $P(B_1) = \frac{b}{a+b}$. Devolve +$c$ brancas, então $P(A_2 \mid B_1) = \frac{a}{a+b+c}$.`,
                    r`<strong>Passo 3 (Somar e fatorar):</strong> $P(A_2) = \frac{a(a+c) + ba}{(a+b)(a+b+c)} = \frac{a(a+b+c)}{(a+b)(a+b+c)} = \frac{a}{a+b}$.`
                  ],
                  pitfalls: r`Achar que $c$ aumenta a probabilidade marginal da 2ª bola ser azul (na verdade $c$ apenas aumenta a dependência entre a 1ª e a 2ª!).`,
                  shortcut: r`<strong>Teste do caso extremo:</strong> se fosse independente de $c$, teria de coincidir com o caso $c=0$ (reposição simples), que dá $\frac{a}{a+b}$!`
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
                  r`Um sistema em série para de funcionar se pelo menos um componente falhar.`,
                  r`Aplique a Lei de De Morgan: o complementar da interseção é a união dos complementares.`
                ],
                options: [
                  r`$S^c = \bigcap_{k=1}^n A_k^c$`,
                  r`$S^c = \bigcup_{k=1}^n A_k$`,
                  r`$S^c = \bigcup_{k=1}^n A_k^c$`,
                  r`$S^c = A_1^c \cap A_n^c$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Negar "todos funcionam" equivale a dizer "pelo menos um falha".`,
                  steps: [
                    r`<strong>Passo 1:</strong> $S = A_1 \cap A_2 \cap \dots \cap A_n$.`,
                    r`<strong>Passo 2:</strong> Pela Lei de De Morgan, $S^c = \left(\bigcap_{k=1}^n A_k\right)^c = \bigcup_{k=1}^n A_k^c$.`
                  ],
                  pitfalls: r`Trocar $\bigcup A_k^c$ por $\bigcap A_k^c$ (isso seria "todos falham juntos", que é a condição de falha de um sistema em paralelo).`,
                  shortcut: r`De Morgan sempre troca $\cap \leftrightarrow \cup$ quando o complementar entra nos parênteses.`
                }
              },
              {
                id: 'p1_m1_cx1_s2',
                title: 'Etapa 2: Aplicar a cota da união (Boole)',
                prompt: r`Aplicando $P\left(\bigcup_{k=1}^n A_k^c\right) \le \sum_{k=1}^n P(A_k^c)$, que cota inferior garantida obtemos para $P(S) = 1 - P(S^c)$?`,
                hints: [
                  r`Multiplique a desigualdade $P(S^c) \le \sum P(A_k^c)$ por $-1$ (o sinal $\le$ vira $\ge$).`,
                  r`Depois some $1$ dos dois lados para formar $1 - P(S^c) = P(S)$.`
                ],
                options: [
                  r`$P(S) \le 1 - \sum_{k=1}^n P(A_k^c)$`,
                  r`$P(S) \ge \sum_{k=1}^n P(A_k)$`,
                  r`$P(S) \ge \prod_{k=1}^n P(A_k)$ sempre`,
                  r`$P(S) \ge 1 - \sum_{k=1}^n P(A_k^c) = 1 - \sum_{k=1}^n \varepsilon_k$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Limitando por cima a chance de falha ($S^c$), garantimos automaticamente um piso mínimo para o funcionamento ($S$).`,
                  steps: [
                    r`<strong>Passo 1 (Boole):</strong> $P(S^c) = P\left(\bigcup_{k=1}^n A_k^c\right) \le \sum_{k=1}^n P(A_k^c) = \sum_{k=1}^n \varepsilon_k$.`,
                    r`<strong>Passo 2 (Passar para $P(S)$):</strong> $P(S) = 1 - P(S^c) \ge 1 - \sum_{k=1}^n \varepsilon_k$.`
                  ],
                  pitfalls: r`Usar $\prod P(A_k)$ é inválido aqui porque o enunciado NÃO assumiu independência.`,
                  shortcut: r`<strong>Bonferroni em 1 frase:</strong> a chance de tudo dar certo é pelo menos $1$ menos a soma das chances de erro.`
                }
              },
              {
                id: 'p1_m1_cx1_s3',
                title: 'Etapa 3: Exemplo numérico com 5 componentes',
                prompt: r`Se $n = 5$ componentes e cada um funciona com probabilidade $0{,}97$ (sem garantia de independência), qual o menor valor possível para a probabilidade de o sistema inteiro funcionar?`,
                hints: [
                  r`Cada componente falha com $\varepsilon_k = 1 - 0{,}97 = 0{,}03$.`,
                  r`Some as $5$ probabilidades de falha e subtraia de $1$.`
                ],
                options: [
                  r`$0{,}85$`,
                  r`$0{,}97^5 \approx 0{,}859$`,
                  r`$0{,}97$`,
                  r`$0{,}15$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`No pior caso possível (as falhas dos 5 componentes nunca acontecem juntas), a chance total de falha soma $5 \times 0{,}03$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $\varepsilon_k = 1 - 0{,}97 = 0{,}03$ para cada $k = 1,\dots,5$.`,
                    r`<strong>Passo 2:</strong> $\sum_{k=1}^5 \varepsilon_k = 5 \times 0{,}03 = 0{,}15$.`,
                    r`<strong>Passo 3:</strong> $P(S) \ge 1 - 0{,}15 = 0{,}85$.`
                  ],
                  pitfalls: r`Responder $0{,}97^5 \approx 0{,}859$ assume independência, o que é mais otimista que o piso garantido ($0{,}85$).`,
                  shortcut: r`Pior caso de $n$ eventos de chance $1-\varepsilon$: simplesmente multiplique $n\varepsilon$ e faça $1 - n\varepsilon$.`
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
                  r`Os $150$ que fazem ambos foram contados tanto nos $3000$ quanto nos $400$.`,
                  r`Calcule $|A \cup E| = |A| + |E| - |A \cap E|$ antes de dividir por $8000$.`
                ],
                options: [
                  r`$3400/8000 = 0{,}425$`,
                  r`$3250/8000 = 0{,}40625$`,
                  r`$3550/8000 = 0{,}44375$`,
                  r`$150/8000 = 0{,}01875$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Aplicamos Inclusão-Exclusão para remover a dupla contagem da interseção.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $|A \cup E| = 3000 + 400 - 150 = 3250$ estudantes.`,
                    r`<strong>Passo 2:</strong> Dividindo pelo total: $P(A \cup E) = \frac{3250}{8000} = \frac{13}{32} = 0{,}40625$.`
                  ],
                  pitfalls: r`Somar $3000 + 400 = 3400$ conta os $150$ atletas de Economia duas vezes.`,
                  shortcut: r`Sempre some as duas partes e subtraia a interseção: $(3000 + 400 - 150)/8000$.`
                }
              },
              {
                id: 'p1_m1_cx2_s2',
                title: 'Etapa 2: Nem atleta nem estudante de Economia',
                prompt: r`Qual a probabilidade de o estudante sorteado NÃO ser atleta e NÃO estudar Economia?`,
                hints: [
                  r`Quem está fora de $A$ e fora de $E$ é exatamente quem está fora de $A \cup E$.`,
                  r`Subtraia os $3250$ da Etapa 1 de $8000$.`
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
                    r`<strong>Passo 1:</strong> Número de estudantes fora de $A \cup E$: $8000 - 3250 = 4750$.`,
                    r`<strong>Passo 2:</strong> $P(A^c \cap E^c) = 1 - \frac{3250}{8000} = \frac{4750}{8000} = 0{,}59375$.`
                  ],
                  pitfalls: r`Multiplicar $P(A^c)\cdot P(E^c)$ assume independência, o que não foi dado (e é falso aqui: $3000/8000 = 37{,}5\%$, mas $150/400 = 37{,}5\%$ — só por coincidência!).`,
                  shortcut: r`"Nem A nem B" é SEMPRE $1 - P(A \cup B)$.`
                }
              },
              {
                id: 'p1_m1_cx2_s3',
                title: 'Etapa 3: Probabilidade condicional na tabela',
                prompt: r`Sabendo que o estudante sorteado estuda Economia, qual a probabilidade de ele ser atleta?`,
                hints: [
                  r`A informação "estuda Economia" reduz o espaço amostral de $8000$ para apenas os $400$ alunos de Economia.`,
                  r`Quantos desses $400$ também são atletas?`
                ],
                options: [
                  r`$150/3000 = 0{,}05$`,
                  r`$150/8000 = 0{,}01875$`,
                  r`$400/3000 = 0{,}1333$`,
                  r`$150/400 = 0{,}375$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Condicionar em $E$ transforma $|E| = 400$ no novo denominador.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $P(A \mid E) = \frac{P(A \cap E)}{P(E)} = \frac{|A \cap E|}{|E|}$.`,
                    r`<strong>Passo 2:</strong> Substituindo os valores: $P(A \mid E) = \frac{150}{400} = \frac{3}{8} = 0{,}375$.`
                  ],
                  pitfalls: r`Inverter a condicional calculando $P(E \mid A) = 150/3000 = 0{,}05$.`,
                  shortcut: r`<strong>Regra do denominador na condicional:</strong> o que vem DEPOIS da barra ($E$ em $P(A \mid E)$) vai sempre para o denominador!`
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
              body: r`<p>Dois eventos $A$ e $B$ são <strong>independentes</strong> se $P(A \cap B) = P(A)P(B)$ (o que implica automaticamente que $A \perp B^c$ e $A^c \perp B^c$).</p>
              <p>Para três eventos $A, B, C$, a <strong>independência mútua</strong> exige TODAS as equações aos pares <strong>E</strong> a equação tripla $P(A\cap B\cap C) = P(A)P(B)P(C)$.</p>`,
              warning: r`<strong>Disjuntos $\neq$ Independentes!</strong> Se $A \cap B = \emptyset$ e ambos têm probabilidade positiva ($P(A) > 0, P(B) > 0$), eles são fortemente <em>dependentes</em>: se $A$ ocorre, $B$ tem chance zero!`,
              shortcut: r`Para testar independência de $k$ eventos rapidamente: primeiro verifique se $P(A_i \cap A_j) = P(A_i)P(A_j)$ para os pares; se passar, cheque $P(A_1 \cap \dots \cap A_k) = \prod P(A_i)$!`
            },
            example: {
              title: 'Exemplo Guiado · 4 Bolas Rotuladas: 2 a 2 Sim, Mútua Não',
              body: r`<p>Uma urna tem 4 bolas equiprováveis: $\{a, b, c, d\}$ ($1/4$ cada). Sejam $E_1=\{a,b\}$, $E_2=\{a,c\}$ e $E_3=\{a,d\}$.</p>
              <p><strong>Passo 1 (Marginais):</strong> Cada evento tem 2 bolas, logo $P(E_1) = P(E_2) = P(E_3) = 2/4 = 1/2$.</p>
              <p><strong>Passo 2 (Pares):</strong> $E_1\cap E_2 = \{a\}$, $E_1\cap E_3 = \{a\}$, $E_2\cap E_3 = \{a\}$. Logo $P(E_i\cap E_j) = 1/4 = \frac{1}{2}\cdot\frac{1}{2} = P(E_i)P(E_j)$ (independentes 2 a 2!).</p>
              <p><strong>Passo 3 (Tripla):</strong> $E_1\cap E_2\cap E_3 = \{a\}$, então $P(E_1\cap E_2\cap E_3) = \frac{1}{4} \neq \frac{1}{2}\cdot\frac{1}{2}\cdot\frac{1}{2} = \frac{1}{8}$. Logo <strong>NÃO</strong> são mutuamente independentes!</p>`
            },
            fixations: [
              {
                id: 'p1_m2_d1_f1',
                level: 1,
                source: 'Aquecimento · Disjuntos e Independência',
                prompt: r`Quando dois eventos mutuamente exclusivos (disjuntos, $A \cap B = \emptyset$) podem ser independentes?`,
                hints: [
                  r`Se são disjuntos, $P(A\cap B) = 0$.`,
                  r`Para serem independentes, é preciso $P(A)P(B) = P(A\cap B) = 0$.`
                ],
                options: [
                  r`Somente quando pelo menos um deles tiver probabilidade zero ($P(A)=0$ ou $P(B)=0$).`,
                  r`Sempre que $P(A) + P(B) = 1$.`,
                  r`Nunca, em nenhuma hipótese.`,
                  r`Sempre que $P(A) = P(B) = 1/2$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Um produto $P(A)P(B)$ só é zero quando pelo menos um dos fatores é zero.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Como $A \cap B = \emptyset$, temos $P(A \cap B) = P(\emptyset) = 0$.`,
                    r`<strong>Passo 2:</strong> A condição de independência exige $P(A)P(B) = P(A \cap B) = 0$.`,
                    r`<strong>Passo 3:</strong> Logo $P(A) = 0$ ou $P(B) = 0$.`
                  ],
                  pitfalls: r`Confundir eventos disjuntos com independentes é o erro mais comum de Probabilidade 1.`,
                  shortcut: r`Eventos de chance $> 0$ que são disjuntos são SEMPRE dependentes (ocorrência de um zera a chance do outro!).`
                }
              },
              {
                id: 'p1_m2_d1_f2',
                level: 2,
                source: 'Aplicação · Limite na Independência 2 a 2',
                prompt: r`Sejam $A, B, C$ três eventos independentes dois a dois com $P(A)=P(B)=P(C)=x$ e $A \cap B \cap C = \emptyset$. Qual é o maior valor possível de $x$?`,
                hints: [
                  r`Note que $A \cap B$ e $A \cap C$ são subconjuntos de $A$.`,
                  r`Como $A \cap B \cap C = \emptyset$, $(A\cap B)$ e $(A\cap C)$ são disjuntos dentro de $A$, então $P(A\cap B) + P(A\cap C) \le P(A)$!`
                ],
                options: [
                  r`$x = 1/3$`,
                  r`$x = 1/2$`,
                  r`$x = 1/\sqrt{2}$`,
                  r`$x = 2/3$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Dentro de $A$, os pedaços $A\cap B$ e $A\cap C$ não se tocam porque $A\cap B\cap C = \emptyset$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Pela independência 2 a 2, $P(A \cap B) = x^2$ e $P(A \cap C) = x^2$.`,
                    r`<strong>Passo 2:</strong> Como $(A\cap B)\cap(A\cap C) = A\cap B\cap C = \emptyset$, a união deles é disjunta e está contida em $A$: $P((A\cap B)\cup(A\cap C)) = x^2 + x^2 \le P(A) = x$.`,
                    r`<strong>Passo 3:</strong> Logo $2x^2 \le x \implies x(2x - 1) \le 0 \implies x \le 1/2$ (atingido com $A=\{1,2\}, B=\{1,3\}, C=\{2,3\}$ em $\{1,2,3,4\}$!).`
                  ],
                  pitfalls: r`Aplicar $P(A \cup B \cup C) = 3x - 3x^2 \le 1$, que vale para todo $x \in [0,1]$ e deixa escapar o teto $x \le 1/2$.`,
                  shortcut: r`Sempre que $A\cap B\cap C = \emptyset$, fixe um conjunto ($A$) e some as interseções disjuntas $P(A\cap B)+P(A\cap C) \le P(A)$.`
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
                <li><strong>Em série</strong>: todos precisam funcionar $\implies p^k$.</li>
                <li><strong>Em paralelo</strong>: basta pelo menos um funcionar $\implies 1 - (1-p)^k$ (use o complementar "todos falham"!).</li>
              </ul>
              <p><strong>Lei da Probabilidade Total</strong>: se $\{B_1,\dots,B_m\}$ particiona $\Omega$, então $P(A) = \sum_{j=1}^m P(A \mid B_j)P(B_j)$.</p>`,
              intuition: r`Em sistemas mistos, reduza de dentro para fora: transforme cada bloco paralelo ou série interno num único "supercomponente" equivalente.`,
              shortcut: r`<strong>Teste de sanidade em confiabilidade:</strong> substitua $p = 0$ (tem de dar $0$) e $p = 1$ (tem de dar $1$) nas alternativas; elimine na hora qualquer fórmula que falhe!`
            },
            example: {
              title: 'Exemplo Guiado · 3 Máquinas e Taxa Global de Defeito',
              body: r`<p>Máquinas $M_1, M_2, M_3$ produzem $30\%, 30\%, 40\%$ das peças, com taxas de defeito $4\%, 3\%, 2\%$.</p>
              <p><strong>Passo 1 (Probabilidade de cada ramo defeituoso):</strong></p>
              <ul>
                <li>$P(M_1 \cap D) = 0{,}30 \times 0{,}04 = 0{,}012$;</li>
                <li>$P(M_2 \cap D) = 0{,}30 \times 0{,}03 = 0{,}009$;</li>
                <li>$P(M_3 \cap D) = 0{,}40 \times 0{,}02 = 0{,}008$.</li>
              </ul>
              <p><strong>Passo 2 (Somar pela Probabilidade Total):</strong> $P(D) = 0{,}012 + 0{,}009 + 0{,}008 = 0{,}029 = 2{,}9\%$.</p>`
            },
            fixations: [
              {
                id: 'p1_m2_d2_f1',
                level: 1,
                source: 'Aquecimento · Sistema Misto Série-Paralelo',
                prompt: r`Um sistema tem o componente $1$ ligado em <strong>série</strong> com um bloco em <strong>paralelo</strong> formado pelos componentes $2$ e $3$. Se cada componente funciona independentemente com probabilidade $p$, qual a confiabilidade do sistema?`,
                hints: [
                  r`Reduza primeiro o bloco paralelo $\{2, 3\}$: funciona se pelo menos um entre $2$ e $3$ funcionar.`,
                  r`Depois ligue esse bloco em série com o componente $1$ multiplicando as duas confiabilidades.`
                ],
                options: [
                  r`$1 - (1-p)^3$`,
                  r`$p^3$`,
                  r`$p \big[1 - (1-p)^2\big] = 2p^2 - p^3$`,
                  r`$1 - (1-p^2)^2$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Resolvemos de dentro para fora: primeiro o bloco paralelo $\{2,3\}$, depois a ligação em série com $1$.`,
                  steps: [
                    r`<strong>Passo 1 (Bloco paralelo $\{2,3\}$):</strong> Falha só se ambos falharem ($(1-p)^2$), logo funciona com $1 - (1-p)^2 = 1 - (1 - 2p + p^2) = 2p - p^2$.`,
                    r`<strong>Passo 2 (Série com $1$):</strong> Multiplicamos pela chance do componente $1$: $p(2p - p^2) = 2p^2 - p^3$.`
                  ],
                  pitfalls: r`$1 - (1-p^2)^2$ corresponde a dois ramos em paralelo onde cada ramo tem dois componentes em série.`,
                  shortcut: r`Teste $p = 1/2$: o bloco paralelo dá $1 - 1/4 = 3/4$; em série com $1$ dá $\frac{1}{2}\cdot\frac{3}{4} = \frac{3}{8} = 0{,}375$. Nas opções: $2(1/4)-1/8 = 3/8$!`
                }
              },
              {
                id: 'p1_m2_d2_f2',
                level: 2,
                source: 'Aplicação · Bayes com Condicional Inversa',
                prompt: r`Num grupo, $40\%$ são homens e $60\%$ são mulheres. Sabe-se que $50\%$ dos homens fumam e $30\%$ das mulheres fumam. Sorteando um fumante ao acaso, qual a probabilidade de ser homem?`,
                hints: [
                  r`Calcule os dois pesos conjuntos: homens fumantes ($0{,}40\times 0{,}50$) e mulheres fumantes ($0{,}60\times 0{,}30$).`,
                  r`Divida o peso dos homens fumantes pela soma dos dois pesos.`
                ],
                options: [
                  r`$0{,}50$`,
                  r`$0{,}20$`,
                  r`$0{,}40$`,
                  r`$\frac{20}{38} = \frac{10}{19} \approx 52{,}6\%$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Aplicamos Bayes comparando a parcela de homens fumantes dentro do total de fumantes.`,
                  steps: [
                    r`<strong>Passo 1 (Interseções):</strong> $P(H \cap F) = 0{,}40 \times 0{,}50 = 0{,}20$; $P(M \cap F) = 0{,}60 \times 0{,}30 = 0{,}18$.`,
                    r`<strong>Passo 2 (Total de fumantes):</strong> $P(F) = 0{,}20 + 0{,}18 = 0{,}38$.`,
                    r`<strong>Passo 3 (Bayes):</strong> $P(H \mid F) = \frac{0{,}20}{0{,}38} = \frac{20}{38} = \frac{10}{19} \approx 52{,}6\%$.`
                  ],
                  pitfalls: r`Responder $0{,}50$ confunde $P(F \mid H)$ com $P(H \mid F)$, e $0{,}20$ é a probabilidade conjunta $P(H\cap F)$.`,
                  shortcut: r`<strong>Truque de inteiros (em 100 pessoas):</strong> 40 homens $\to$ 20 fumam; 60 mulheres $\to$ 18 fumam. Total de fumantes = 38; logo $20/38 = 10/19$!`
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
              intuition: r`Mesmo um exame com $99\%$ de acurácia gera maioria de falsos positivos quando a doença é muito rara ($0{,}5\%$): $1\%$ de erro sobre $99{,}5\%$ de sadios ainda é maior que $95\%$ de $0{,}5\%$ de doentes!`,
              shortcut: r`<strong>Método da População Fictícia (1000 ou 10000 pessoas):</strong> transforme porcentagens em contagens inteiras — você resolve qualquer questão de Bayes em 15 segundos sem escrever fórmulas!`
            },
            visualizer: { type: 'bayesTree' },
            example: {
              title: 'Exemplo Guiado · Chute em Múltipla Escolha',
              body: r`<p>Um aluno sabe a questão com probabilidade $p$; se não souber ($1-p$), chuta entre $n$ alternativas (acerta com $1/n$).</p>
              <p><strong>Passo 1 (Caminhos para acertar $A$):</strong> Sabia e acertou $= p\cdot 1$; Não sabia e acertou no chute $= (1-p)\cdot\frac{1}{n}$.</p>
              <p><strong>Passo 2 (Bayes):</strong> $P(S \mid A) = \frac{p}{p + \frac{1-p}{n}}$. Multiplicando numerador e denominador por $n$, obtemos $\frac{np}{np + 1 - p}$.</p>`
            },
            fixations: [
              {
                id: 'p1_m2_d3_f1',
                level: 1,
                source: 'Aquecimento · Limite no Teste de Múltipla Escolha',
                prompt: r`Na fórmula $P(\text{Sabia} \mid \text{Acertou}) = \frac{p}{p + (1-p)/n}$ para $n$ alternativas, o que ocorre quando $n \to \infty$ (para $p > 0$)?`,
                hints: [
                  r`Observe o termo $(1-p)/n$ no denominador quando $n$ fica arbitrariamente grande.`
                ],
                options: [
                  r`Converge para $1$ (acertar no chute torna-se impossível, então todo acerto indica conhecimento).`,
                  r`Converge para $p$.`,
                  r`Converge para $0$.`,
                  r`Converge para $1/2$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Com infinitas alternativas, a probabilidade de acertar chutando $(1-p)/n$ desaparece.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Como $p$ é fixo ($p > 0$) e $n \to \infty$, temos $\lim_{n\to\infty}\frac{1-p}{n} = 0$.`,
                    r`<strong>Passo 2:</strong> Substituindo no quociente: $\lim_{n\to\infty}\frac{p}{p + (1-p)/n} = \frac{p}{p + 0} = 1$.`
                  ],
                  pitfalls: r`Confundir o limite $n \to \infty$ (dá $1$) com o limite $p \to 0$ (no qual dá $0$).`,
                  shortcut: r`Pense na prática: se a questão fosse dissertativa ($n \to \infty$), acertar no chute seria impossível, logo quem acertou certamente sabia ($100\%$).`
                }
              },
              {
                id: 'p1_m2_d3_f2',
                level: 2,
                source: 'Aplicação · Teste Diagnóstico de Doença Rara',
                prompt: r`Uma doença afeta $0{,}5\%$ da população. Um exame detecta $95\%$ dos doentes (sensibilidade) e dá falso positivo em $1\%$ dos sadios. Se uma pessoa testa positivo, qual a probabilidade aproximada de estar realmente doente?`,
                hints: [
                  r`Use uma população de $1000$ pessoas: quantos doentes existem? Quantos sadios?`,
                  r`Calcule quantos positivos vêm de cada grupo e divida os verdadeiros positivos pelo total de positivos.`
                ],
                options: [
                  r`$95{,}0\%$`,
                  r`$32{,}3\%$`,
                  r`$50{,}0\%$`,
                  r`$0{,}5\%$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como a doença é rara ($0{,}5\%$), a imensa maioria sã ($99{,}5\%$) gera mais falsos positivos ($1\%$) que verdadeiros positivos.`,
                  steps: [
                    r`<strong>Passo 1 (Verdadeiros positivos):</strong> $P(D \cap +) = 0{,}005 \times 0{,}95 = 0{,}00475$.`,
                    r`<strong>Passo 2 (Falsos positivos):</strong> $P(D^c \cap +) = 0{,}995 \times 0{,}01 = 0{,}00995$.`,
                    r`<strong>Passo 3 (Total positivo e razão):</strong> $P(+) = 0{,}00475 + 0{,}00995 = 0{,}01470 \implies P(D \mid +) = \frac{0{,}00475}{0{,}01470} = \frac{475}{1470} \approx 32{,}3\%$.`
                  ],
                  pitfalls: r`Responder $95\%$ confunde $P(+ \mid D)$ com $P(D \mid +)$.`,
                  shortcut: r`Em $1000$ pessoas: $5$ doentes ($\approx 4{,}75$ positivos) e $995$ sadios ($\approx 9{,}95$ falsos positivos). Logo $4{,}75 / (4{,}75 + 9{,}95) \approx 5/15 = 1/3 \approx 33\%$!`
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
                  r`Cada uma das 3 caixas tem probabilidade $1/3$ de ser escolhida.`,
                  r`Aplique a Probabilidade Total: $1/3\cdot 1 + 1/3\cdot (1/2) + 1/3\cdot 0$.`
                ],
                options: [
                  r`$1/3$`,
                  r`$2/3$`,
                  r`$1/2$`,
                  r`$3/4$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como todas as 6 moedas têm a mesma chance de ser sorteadas primeiro e 3 delas são de ouro, a chance é metade.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $P(O_1 \mid C_1) = 1$, $P(O_1 \mid C_2) = 1/2$, $P(O_1 \mid C_3) = 0$.`,
                    r`<strong>Passo 2:</strong> $P(O_1) = \frac{1}{3}(1) + \frac{1}{3}\left(\frac{1}{2}\right) + \frac{1}{3}(0) = \frac{1}{3} + \frac{1}{6} = \frac{1}{2}$.`
                  ],
                  pitfalls: r`Responder $2/3$ por contar quantas caixas contêm pelo menos uma moeda de ouro.`,
                  shortcut: r`Simetria total: $3$ moedas de ouro num total de $6$ moedas equiprováveis $\implies 3/6 = 1/2$!`
                }
              },
              {
                id: 'p1_m2_cx1_s2',
                title: 'Etapa 2: Atualizar para a Caixa OO via Bayes',
                prompt: r`Sabendo que a 1ª moeda retirada foi de ouro ($O_1$), qual a probabilidade de termos escolhido a Caixa 1 (OO)?`,
                hints: [
                  r`Use Bayes: $P(C_1 \mid O_1) = \frac{P(O_1 \mid C_1)P(C_1)}{P(O_1)}$.`,
                  r`Substitua $P(O_1 \mid C_1) = 1$, $P(C_1) = 1/3$ e $P(O_1) = 1/2$.`
                ],
                options: [
                  r`$1/2$`,
                  r`$1/3$`,
                  r`$3/4$`,
                  r`$2/3$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A Caixa 1 (OO) tem o dobro de moedas de ouro da Caixa 2 (OP), logo ela responde por $2$ das $3$ moedas de ouro possíveis.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $P(C_1 \cap O_1) = \frac{1}{3}\cdot 1 = \frac{1}{3}$.`,
                    r`<strong>Passo 2:</strong> Dividindo por $P(O_1) = \frac{1}{2}$: $P(C_1 \mid O_1) = \frac{1/3}{1/2} = \frac{2}{3}$.`
                  ],
                  pitfalls: r`Achar que sobram Caixa 1 e Caixa 2 com $50\%$ cada: $C_1$ é duas vezes mais compatível com "saiu ouro" do que $C_2$.`,
                  shortcut: r`<strong>Contagem de moedas de ouro:</strong> das $3$ moedas de ouro do jogo, $2$ estão na Caixa OO $\implies 2/3$!`
                }
              },
              {
                id: 'p1_m2_cx1_s3',
                title: 'Etapa 3: Probabilidade da outra moeda também ser ouro',
                prompt: r`Portanto, dado que a moeda retirada foi de ouro, qual é a probabilidade de a <strong>outra moeda da mesma caixa</strong> também ser de ouro?`,
                hints: [
                  r`Se estivermos na Caixa 1 (OO), a outra moeda é ouro com certeza ($1$); se estivermos na Caixa 2 (OP), a outra é prata ($0$).`,
                  r`Como a 1ª moeda já foi de ouro, só a Caixa OO possui uma segunda moeda de ouro.`],
                options: [
                  r`$2/3$`,
                  r`$1/2$`,
                  r`$1/3$`,
                  r`$5/6$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A outra moeda é de ouro se e somente se a caixa escolhida for a Caixa 1 (OO).`,
                  steps: [
                    r`<strong>Passo 1:</strong> $P(O_2 \mid O_1) = P(O_2 \mid C_1, O_1)P(C_1 \mid O_1) + P(O_2 \mid C_2, O_1)P(C_2 \mid O_1)$.`,
                    r`<strong>Passo 2:</strong> Substituindo: $1\cdot\frac{2}{3} + 0\cdot\frac{1}{3} = \frac{2}{3}$.`
                  ],
                  pitfalls: r`O erro clássico ($1/2$) trata as duas caixas sobreviventes como equiprováveis sem ponderar pelo número de moedas de ouro.`,
                  shortcut: r`Das 3 moedas de ouro que você poderia ter pegado, 2 têm outra moeda de ouro como parceira $\implies 2/3$!`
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
                  r`Multiplique a fatia de cada máquina pela sua taxa de defeito.`,
                  r`Some as três contribuições: $0{,}012 + 0{,}009 + 0{,}008$.`
                ],
                options: [
                  r`$3{,}0\%$`,
                  r`$2{,}9\%$`,
                  r`$9{,}0\%$`,
                  r`$2{,}5\%$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Aplicamos a Lei da Probabilidade Total ponderando cada máquina pelo seu volume de produção.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Máquina $A$: $0{,}30 \times 0{,}04 = 0{,}012$; Máquina $B$: $0{,}30 \times 0{,}03 = 0{,}009$; Máquina $C$: $0{,}40 \times 0{,}02 = 0{,}008$.`,
                    r`<strong>Passo 2:</strong> $P(D) = 0{,}012 + 0{,}009 + 0{,}008 = 0{,}029 = 2{,}9\%$.`
                  ],
                  pitfalls: r`Fazer média simples $(4\%+3\%+2\%)/3 = 3\%$ ignora que a máquina $C$ produz mais ($40\%$).`,
                  shortcut: r`Em $1000$ peças: $A$ gera $12$ defeitos, $B$ gera $9$, $C$ gera $8$. Total = $29$ em $1000 = 2{,}9\%$.`
                }
              },
              {
                id: 'p1_m2_cx2_s2',
                title: 'Etapa 2: Origem mais provável de um defeito',
                prompt: r`Dado que uma peça sorteada É defeituosa, qual é a probabilidade de ela ter sido produzida pela máquina $A$?`,
                hints: [
                  r`Use o resultado da Etapa 1 ($29$ defeitos em $1000$ peças) e veja quantos vieram de $A$ ($12$).`,
                  r`Use a razão $P(A \cap D) / P(D)$ com os valores encontrados na Etapa 1.`],
                options: [
                  r`$40{,}0\%$`,
                  r`$30{,}0\%$`,
                  r`$12/29 \approx 41{,}4\%$`,
                  r`$4{,}0\%$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Dividimos a fração de defeitos vindos de $A$ pelo total de defeitos $P(D)$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $P(A \cap D) = 0{,}012$ e $P(D) = 0{,}029$.`,
                    r`<strong>Passo 2:</strong> $P(A \mid D) = \frac{0{,}012}{0{,}029} = \frac{12}{29} \approx 41{,}38\%$.`
                  ],
                  pitfalls: r`Responder $0{,}012$ ($1{,}2\%$) dá a chance conjunta de sortear uma peça que seja de $A$ E defeituosa, sem condicionar em $D$.`,
                  shortcut: r`Com a contagem em $1000$ peças da Etapa 1: $12$ de $A$ sobre $29$ defeituosas = $12/29$ direto!`
                }
              },
              {
                id: 'p1_m2_cx2_s3',
                title: 'Etapa 3: Peça não defeituosa vinda de C',
                prompt: r`Qual a probabilidade de uma peça sorteada NÃO ser defeituosa e ter sido produzida pela máquina $C$?`,
                hints: [
                  r`Note a palavra "E" (interseção, não condicional!): queremos $P(D^c \cap C)$.`,
                  r`Multiplique a fatia de $C$ ($0{,}40$) pela chance de $C$ não falhar ($1 - 0{,}02$).`
                ],
                options: [
                  r`$0{,}40 \times 0{,}02 = 0{,}008$`,
                  r`$1 - 0{,}029 = 0{,}971$`,
                  r`$0{,}98 / 0{,}971$`,
                  r`$0{,}40 \times 0{,}98 = 0{,}392$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como o enunciado pede "não defeituosa E de $C$", é uma interseção direta pela regra do produto.`,
                  steps: [
                    r`<strong>Passo 1:</strong> A máquina $C$ produz $40\%$ das peças ($P(C) = 0{,}40$).`,
                    r`<strong>Passo 2:</strong> Dentro de $C$, $1 - 0{,}02 = 0{,}98$ são boas ($P(D^c \mid C) = 0{,}98$).`,
                    r`<strong>Passo 3:</strong> $P(D^c \cap C) = 0{,}40 \times 0{,}98 = 0{,}392$.`
                  ],
                  pitfalls: r`Dividir por $P(D^c) = 0{,}971$ calcularia $P(C \mid D^c)$, respondendo a uma pergunta condicional que não foi feita.`,
                  shortcut: r`Em $1000$ peças: $C$ faz $400$, sendo $8$ com defeito e $392$ boas $\implies 392/1000 = 0{,}392$.`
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
              body: r`<p>Para qualquer variável aleatória $X$, a FDA é $F_X(x) = P(X \le x)$: ela é não-decrescente, contínua à direita, vai a $0$ em $-\infty$ e a $1$ em $+\infty$.</p>
              <p><strong>Fórmula de salto</strong>: a probabilidade pontual em $x$ é o tamanho do salto da FDA naquele ponto:</p>
              $$P(X = x) = F_X(x) - F_X(x^-), \quad \text{onde } F_X(x^-) = P(X < x).$$`,
              warning: r`Em VAs discretas ou mistas, $P(X \ge x) = 1 - F_X(x^-)$ (inclui o salto em $x$) é DIFERENTE de $P(X > x) = 1 - F_X(x)$ (exclui o salto em $x$)!`,
              shortcut: r`<strong>Regra visual na escada:</strong> $F(x)$ é o degrau EM CIMA de $x$; $F(x^-)$ é o degrau LOGO ANTES de $x$. Para $P(X \ge x)$, subtraia de $1$ o degrau ANTERIOR!`
            },
            example: {
              title: 'Exemplo Guiado · Lendo saltos numa FDA em escada',
              body: r`<p>Se $F(x) = 0$ ($x < 0$), $0{,}2$ ($0 \le x < 1$), $0{,}7$ ($1 \le x < 2$) e $1$ ($x \ge 2$):</p>
              <p><strong>Passo 1 (Probabilidade pontual em $x=1$):</strong> $F(1) = 0{,}7$ e o degrau imediatamente à esquerda é $F(1^-) = 0{,}2$. Logo $P(X=1) = 0{,}7 - 0{,}2 = 0{,}5$.</p>
              <p><strong>Passo 2 (Cauda $P(X \ge 1)$ vs $P(X > 1)$):</strong> $P(X \ge 1) = 1 - F(1^-) = 1 - 0{,}2 = 0{,}8$, enquanto $P(X > 1) = 1 - F(1) = 1 - 0{,}7 = 0{,}3$.</p>`
            },
            fixations: [
              {
                id: 'p1_m3_d1_f1',
                level: 1,
                source: 'Aquecimento · Lendo Probabilidades na FDA',
                prompt: r`Para uma VA com saltos em $0, 1, 2$ dada por $F(0)=0{,}25$, $F(1)=0{,}65$ e $F(2)=1$, quanto valem $P(X = 1)$ e $P(X \ge 1)$?`,
                hints: [
                  r`Como os saltos estão em $0, 1, 2$, o limite à esquerda em $1$ é $F(1^-) = F(0) = 0{,}25$.`,
                  r`Use $P(X=1) = F(1) - F(1^-)$ e $P(X \ge 1) = 1 - F(1^-)$.`
                ],
                options: [
                  r`$P(X=1) = 0{,}40$ e $P(X \ge 1) = 0{,}75$`,
                  r`$P(X=1) = 0{,}65$ e $P(X \ge 1) = 0{,}35$`,
                  r`$P(X=1) = 0{,}40$ e $P(X \ge 1) = 0{,}35$`,
                  r`$P(X=1) = 0{,}35$ e $P(X \ge 1) = 0{,}65$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como $X$ só assume $0, 1, 2$, o evento $X < 1$ coincide com $X \le 0$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $F(1^-) = P(X < 1) = P(X \le 0) = F(0) = 0{,}25$.`,
                    r`<strong>Passo 2:</strong> $P(X = 1) = F(1) - F(1^-) = 0{,}65 - 0{,}25 = 0{,}40$.`,
                    r`<strong>Passo 3:</strong> $P(X \ge 1) = 1 - P(X < 1) = 1 - 0{,}25 = 0{,}75$ (que também confere com $P(X=1)+P(X=2) = 0{,}40 + 0{,}35$).`
                  ],
                  pitfalls: r`Fazer $1 - F(1) = 0{,}35$ calcula $P(X > 1)$, esquecendo de incluir o salto em $X=1$.`,
                  shortcut: r`Monte a PMF na hora: $p(0)=0{,}25$, $p(1)=0{,}65-0{,}25=0{,}40$, $p(2)=1-0{,}65=0{,}35$!`
                }
              },
              {
                id: 'p1_m3_d1_f2',
                level: 2,
                source: 'Aplicação · Classificação (Discreta, Contínua, Mista)',
                prompt: r`Se $F_X(x)$ vale $0$ para $x < 0$, $\frac{x}{2}$ para $0 \le x < 1$, e $1$ para $x \ge 1$, como classificamos $X$ e quanto vale $P(X = 1)$?`,
                hints: [
                  r`Calcule o limite à esquerda $\lim_{x\to 1^-} F_X(x)$ e compare com $F_X(1)$.`,
                  r`Se houver parte inclinada E salto, a VA é mista!`
                ],
                options: [
                  r`Contínua, com $P(X=1) = 0$.`,
                  r`Mista, com salto $P(X=1) = 1 - 1/2 = 1/2$ e parte contínua uniforme em $[0,1)$.`,
                  r`Discreta, concentrada apenas em $0$ e $1$.`,
                  r`Função inválida pois $\lim_{x\to 1^-} F(x) \neq F(1)$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Uma FDA válida só precisa ser contínua à direita (pode dar saltos para cima ao chegar pela esquerda!).`,
                  steps: [
                    r`<strong>Passo 1 (Checar $x=0$):</strong> $F(0^-) = 0 = F(0)$ (sem salto em $0$).`,
                    r`<strong>Passo 2 (Checar $x=1$):</strong> $F(1^-) = \lim_{x\to 1^-} \frac{x}{2} = \frac{1}{2}$, mas $F(1) = 1 \implies P(X=1) = 1 - \frac{1}{2} = \frac{1}{2}$.`,
                    r`<strong>Passo 3 (Classificação):</strong> Como cresce suavemente em $[0,1)$ (derivada $1/2$) e tem um salto em $x=1$, $X$ é mista.`
                  ],
                  pitfalls: r`Achar que uma FDA precisa ser contínua dos dois lados (só continuidade à direita é exigida!).`,
                  shortcut: r`<strong>Detector de tipo pela FDA:</strong> só degraus = discreta; sem saltos = contínua; rampa + degrau = mista.`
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
                <li><strong>Contínua</strong>: $f(x) \ge 0$ em todo o suporte e $\int_{-\infty}^\infty f(x)\,dx = 1$.</li>
              </ul>`,
              intuition: r`Em densidades com exponenciais compostas como $c x^2 e^{-x^3}$, a derivada do expoente $-x^3$ já está ali fora esperando uma substituição $u = x^3$!`,
              shortcut: r`<strong>Atalho da derivada do expoente:</strong> em $\int_0^\infty c\, g'(x) e^{-g(x)}dx$ (com $g(0)=0, g(\infty)=\infty$), a integral de $g'(x)e^{-g(x)}$ vale $1$, logo $c = 1$ (ajuste só o fator numérico que falta em $g'(x)$!).`
            },
            example: {
              title: 'Exemplo Guiado · Normalizando FP Geométrica',
              body: r`<p>Para $p(x) = k(1-\theta)^{x-1}$ em $x = 1, 2, 3, \dots$ ($0 < \theta < 1$):</p>
              <p><strong>Passo 1 (Identificar a PG infinita):</strong> Fazendo $r = 1 - \theta$ (com $|r| < 1$), o primeiro termo ($x=1$) é $a_1 = k$ e a razão é $r$.</p>
              <p><strong>Passo 2 (Somar e igualar a 1):</strong> $\sum_{x=1}^\infty k(1-\theta)^{x-1} = \frac{a_1}{1 - r} = \frac{k}{1 - (1-\theta)} = \frac{k}{\theta} = 1 \implies k = \theta$.</p>`
            },
            fixations: [
              {
                id: 'p1_m3_d2_f1',
                level: 1,
                source: 'Aquecimento · Normalização Contínua por Substituição',
                prompt: r`Para que $f(x) = c\, x^2 e^{-x^3}$ ($x > 0$, e $0$ fora) seja uma função densidade de probabilidade válida, quanto deve valer $c$?`,
                hints: [
                  r`Faça a substituição $u = x^3 \implies du = 3x^2\,dx$, logo $x^2\,dx = \frac{du}{3}$.`,
                  r`Calcule os novos limites de integração ($x=0 \to u=0$, $x\to\infty \to u\to\infty$) e iguale a integral a $1$.`
                ],
                options: [
                  r`$c = 1$`,
                  r`$c = 1/3$`,
                  r`$c = 3$`,
                  r`$c = 6$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $\frac{d}{dx}(-e^{-x^3}) = 3x^2 e^{-x^3}$, falta exatamente o fator $3$ para que a integral de $0$ a $\infty$ feche em $1$.`,
                  steps: [
                    r`<strong>Passo 1 (Substituição):</strong> Seja $u = x^3$, então $du = 3x^2\,dx \implies x^2\,dx = \frac{du}{3}$.`,
                    r`<strong>Passo 2 (Integrar):</strong> $\int_0^\infty c\, x^2 e^{-x^3}\,dx = \frac{c}{3}\int_0^\infty e^{-u}\,du = \frac{c}{3}\big[-e^{-u}\big]_0^\infty = \frac{c}{3}(0 - (-1)) = \frac{c}{3}$.`,
                    r`<strong>Passo 3 (Normalizar):</strong> $\frac{c}{3} = 1 \implies c = 3$.`
                  ],
                  pitfalls: r`Inverter a fração para $c = 1/3$ ao substituir $dx = du/(3x^2)$.`,
                  shortcut: r`Olhe para a derivada de $x^3$: é $3x^2$. Como só aparece $x^2$, $c$ precisa ser $3$ para completar o diferencial exato!`
                }
              },
              {
                id: 'p1_m3_d2_f2',
                level: 2,
                source: 'Aplicação · Suporte Trigonométrico e Exponencial Deslocada',
                prompt: r`Considere duas densidades: (1) $f_1(x) = \cos x$ para $0 < x < c$ (e $0$ fora); (2) $f_2(x) = \frac{1}{a}e^{-(x-b)/c}$ para $x \ge b$. Quais condições tornam ambas válidas?`,
                hints: [
                  r`Em (1), integre $\cos x$ de $0$ até $c$ e lembre que uma densidade NÃO pode ser negativa ($\cos x \ge 0$ em $(0,c)$).`,
                  r`Em (2), faça $u = (x-b)/c \implies dx = c\,du$ para integrar de $b$ a $\infty$.`
                ],
                options: [
                  r`(1) $c = \pi$; (2) $a = b > 0$.`,
                  r`(1) $c = 5\pi/2$; (2) $a = -c$.`,
                  r`(1) $c = 1$; (2) $a = 1$ qualquer que seja $c$.`,
                  r`(1) $c = \pi/2$; (2) $a = c > 0$ (para qualquer $b \in \mathbb{R}$).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Toda fdp precisa satisfazer DUAS condições: integral igual a $1$ E não-negatividade $f(x) \ge 0$ em todo o suporte.`,
                  steps: [
                    r`<strong>Passo 1 (Para $f_1$):</strong> $\int_0^c \cos x\,dx = \sin c - \sin 0 = \sin c = 1$. Mas para $\cos x \ge 0$ em todo $(0,c)$, devemos ter $c \le \pi/2$, logo a única solução válida é $c = \pi/2$ (em $5\pi/2$, $\cos x$ fica negativo entre $\pi/2$ e $3\pi/2$).`,
                    r`<strong>Passo 2 (Para $f_2$):</strong> Seja $u = (x-b)/c$ ($c > 0$ para $e^{-u}$ decair). Então $dx = c\,du$ e $\int_b^\infty \frac{1}{a}e^{-(x-b)/c}dx = \frac{c}{a}\int_0^\infty e^{-u}du = \frac{c}{a} = 1 \implies a = c > 0$.`,
                    r`<strong>Passo 3:</strong> O parâmetro $b$ apenas desloca o início da curva e cancela na integral, podendo ser qualquer real.`
                  ],
                  pitfalls: r`Aceitar $c = 5\pi/2$ porque $\sin(5\pi/2)=1$ esquece de checar $f_1(x) \ge 0$.`,
                  shortcut: r`Sempre cheque sinal! Em $\cos x$, o primeiro zero positivo é $\pi/2$, então $c$ jamais pode passar de $\pi/2$.`
                }
              }
            ]
          },
          {
            id: 'p1_m3_d3',
            shortTitle: 'Desigualdades da FDA & Quantis',
            title: 'Degrau 3 · Propriedades Algébricas da FDA, Quantis e Condicionais',
            concept: {
              body: r`<p>Em variáveis contínuas, $P(X=x)=0$ sempre, $F_X$ é contínua e o <strong>quantil de ordem $q \in (0,1)$</strong> resolve a equação $F_X(x_q) = q$.</p>
              <p>Para probabilidades condicionais em eventos contínuos: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, onde numerador e denominador saem direto por diferença de $F_X$!</p>`,
              intuition: r`Uma vez que você integra $f_X$ para achar $F_X$, não precisa mais reintegrar nada: qualquer intervalo e qualquer quantil saem de contas algébricas simples com $F_X$.`,
              shortcut: r`<strong>Checagem obrigatória do quantil:</strong> seu quantil $x_q$ TEM que cair dentro do suporte de $X$! Se o suporte é $[-1, 0]$, um quantil positivo é garantia de erro de sinal ou de limite inferior.`
            },
            example: {
              title: 'Exemplo Guiado · Prova algébrica: F(b) - F(a) ≥ ½[F²(b) - F²(a)]',
              body: r`<p>Para qualquer FDA $F$ e $a < b$, como provar $F(b) - F(a) \ge \frac{1}{2}\big[F^2(b) - F^2(a)\big]$?</p>
              <p><strong>Passo 1 (Diferença de quadrados):</strong> Fatore o lado direito: $\frac{1}{2}[F(b)-F(a)][F(b)+F(a)]$.</p>
              <p><strong>Passo 2 (Usar $0 \le F(a) \le F(b) \le 1$):</strong> Como $F(b) \le 1$ e $F(a) \le 1$, temos $F(b)+F(a) \le 2 \implies \frac{F(b)+F(a)}{2} \le 1$.</p>
              <p><strong>Passo 3 (Multiplicar por $F(b)-F(a) \ge 0$):</strong> Como $F$ é não-decrescente, multiplicar $\frac{F(b)+F(a)}{2} \le 1$ por $F(b)-F(a) \ge 0$ preserva a desigualdade e conclui a prova!</p>`
            },
            fixations: [
              {
                id: 'p1_m3_d3_f1',
                level: 1,
                source: 'Aquecimento · 1º Quartil via FDA',
                prompt: r`Seja $X$ com fdp $f(x) = 3x^2$ para $-1 < x < 0$ (e $0$ fora). Qual é o 1º quartil $q_{0{,}25}$ de $X$?`,
                hints: [
                  r`Integre $f(t)$ a partir do INÍCIO do suporte ($-1$), não de $0$: $F(x) = \int_{-1}^x 3t^2\,dt$.`,
                  r`Iguale $F(q) = 0{,}25$ e isole $q^3$ (lembrando que $q$ deve estar entre $-1$ e $0$).`
                ],
                options: [
                  r`$-(0{,}75)^{1/3} \approx -0{,}909$`,
                  r`$(0{,}25)^{1/3} \approx 0{,}630$`,
                  r`$-(0{,}25)^{1/3} \approx -0{,}630$`,
                  r`$-0{,}75$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como o suporte é $[-1, 0]$, a FDA acumula área a partir de $-1$, garantindo $F(-1)=0$ e $F(0)=1$.`,
                  steps: [
                    r`<strong>Passo 1 (Achar a FDA):</strong> $F(x) = \int_{-1}^x 3t^2\,dt = \big[t^3\big]_{-1}^x = x^3 - (-1)^3 = x^3 + 1$ para $x \in [-1, 0]$.`,
                    r`<strong>Passo 2 (Resolver $F(q) = 0{,}25$):</strong> $q^3 + 1 = 0{,}25 \implies q^3 = 0{,}25 - 1 = -0{,}75$.`,
                    r`<strong>Passo 3 (Raiz cúbica):</strong> $q = (-0{,}75)^{1/3} = -(0{,}75)^{1/3} \approx -0{,}909 \in [-1, 0]$.`
                  ],
                  pitfalls: r`Integrar a partir de $0$ gera $x^3 = 0{,}25$, dando um número positivo que sequer pertence ao suporte $[-1,0]$.`,
                  shortcut: r`Em $[-1,0]$, o único candidato negativo com módulo grande perto de $-1$ (onde $3x^2$ é grande!) é $-(0{,}75)^{1/3}$; $(0{,}25)^{1/3}$ já cai fora do suporte!`
                }
              },
              {
                id: 'p1_m3_d3_f2',
                level: 2,
                source: 'Aplicação · FDA por Partes e Continuidade',
                prompt: r`Para a função por partes $F(x) = 0$ ($x < 0$), $F(x) = a x^2$ ($0 \le x < 1$), $F(x) = b x + c$ ($1 \le x < 2$) e $F(x) = 1$ ($x \ge 2$), quais valores de $a, b, c$ tornam $X$ uma VA <strong>contínua</strong> com $P(X \le 1) = 1/4$?`,
                hints: [
                  r`Para ser contínua, o limite à esquerda e o valor à direita devem bater em $x=0$, $x=1$ e $x=2$.`,
                  r`Em $x=1$: $a(1)^2 = b(1)+c = 1/4$. Em $x=2$: $2b + c = 1$.`
                ],
                options: [
                  r`$a = 1/4,\; b = 1/2,\; c = -1/4$`,
                  r`$a = 1/4,\; b = 3/4,\; c = -1/2$`,
                  r`$a = 1/2,\; b = 1/2,\; c = 0$`,
                  r`$a = 1/4,\; b = 1/4,\; c = 0$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Igualamos os pedaços nas fronteiras $x=1$ e $x=2$ para eliminar qualquer salto.`,
                  steps: [
                    r`<strong>Passo 1 (Em $x=1$):</strong> $F(1) = P(X \le 1) = 1/4$. Pela continuidade à esquerda, $F(1^-) = a(1)^2 = 1/4 \implies a = 1/4$, e à direita $b + c = 1/4$.`,
                    r`<strong>Passo 2 (Em $x=2$):</strong> Pela continuidade, $F(2^-) = 2b + c = F(2) = 1$.`,
                    r`<strong>Passo 3 (Sistema $2\times 2$):</strong> Subtraindo $(2b + c) - (b + c) = 1 - 1/4$, obtemos $b = 3/4$. Voltando em $b + c = 1/4$: $c = 1/4 - 3/4 = -1/2$.`
                  ],
                  pitfalls: r`Esquecer a continuidade em $x=2$ (deixaria um salto em $2$, tornando a VA mista em vez de contínua).`,
                  shortcut: r`Teste $x = 2$ direto nas opções ($2b + c$ precisa dar $1$!): só $2(3/4) - 1/2 = 1$ funciona!`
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
                  r`Conte quantos pares $(d_1,d_2)$ dão soma $7$ (6 pares), soma $6$ ou $8$ (5 pares), soma $2$ ou $12$ (1 par).`,
                  r`Note que a quantidade cai linearmente conforme $s$ se afasta de $7$: $6 - |s - 7|$.`
                ],
                options: [
                  r`$p(s) = \frac{s - 1}{36}$`,
                  r`$p(s) = \frac{|s - 7|}{36}$`,
                  r`$p(s) = \frac{6 - |s - 7|}{36}$`,
                  r`$p(s) = \frac{1}{11}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Os $36$ pares $(d_1,d_2)$ formam diagonais na tabela $6\times 6$, com máximo $6$ na diagonal $s=7$ e decaimento de $1$ por passo.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Para $s = 7$, há $6$ pares: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1) \implies p(7)=6/36$.`,
                    r`<strong>Passo 2:</strong> A distância até $7$ é $|s - 7|$, então o número de pares é $6 - |s - 7|$.`,
                    r`<strong>Passo 3:</strong> Conferindo nos extremos: $s=2 \implies (6 - 5)/36 = 1/36$; $s=12 \implies (6 - 5)/36 = 1/36$.`
                  ],
                  pitfalls: r`Usar $1/11$ (uniforme) trata somas equiprováveis, quando na verdade $(d_1, d_2)$ é que são equiprováveis.`,
                  shortcut: r`Teste $s = 7$ nas alternativas: apenas $\frac{6 - |s-7|}{36}$ dá $6/36$ em $s=7$ e $1/36$ em $s=12$!`
                }
              },
              {
                id: 'p1_m3_cx1_s2',
                title: 'Etapa 2: Probabilidade de soma maior ou igual a 10',
                prompt: r`Quanto vale $P(S \ge 10)$?`,
                hints: [
                  r`Liste os valores inteiros possíveis em $S \ge 10$: são $10, 11$ e $12$.`,
                  r`Use a fórmula $p(s) = \frac{6 - |s-7|}{36}$ para cada um e some.`
                ],
                options: [
                  r`$1/12$`,
                  r`$3/36$`,
                  r`$1/4$`,
                  r`$6/36 = 1/6$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Somamos os três últimos degraus da cauda direita ($10, 11, 12$).`,
                  steps: [
                    r`<strong>Passo 1:</strong> $p(10) = \frac{6-3}{36} = \frac{3}{36}$; $p(11) = \frac{6-4}{36} = \frac{2}{36}$; $p(12) = \frac{6-5}{36} = \frac{1}{36}$.`,
                    r`<strong>Passo 2:</strong> $P(S \ge 10) = \frac{3 + 2 + 1}{36} = \frac{6}{36} = \frac{1}{6}$.`
                  ],
                  pitfalls: r`Incluir $S = 9$ ($4/36$) daria $10/36$ (que é $P(S > 8)$).`,
                  shortcut: r`Contagem triangular: as caudas de $12$ para baixo valem $1 + 2 + 3 + \dots$ trinta-e-seis avos!`
                }
              },
              {
                id: 'p1_m3_cx1_s3',
                title: 'Etapa 3: Esperança e simetria de S',
                prompt: r`Sem precisar multiplicar os $11$ valores, quanto vale $E[S]$ pela simetria em torno de $7$?`,
                hints: [
                  r`Observe que $p(7 - k) = p(7 + k)$ para todo $k = 1, 2, 3, 4, 5$.`,
                  r`Em distribuições simétricas com média finita, $E[S]$ é o centro de simetria.`
                ],
                options: [
                  r`$7$`,
                  r`$6$`,
                  r`$6{,}5$`,
                  r`$7{,}5$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Todo par simétrico $(7-k,\; 7+k)$ tem a mesma probabilidade e média $\frac{(7-k)+(7+k)}{2} = 7$.`,
                  steps: [
                    r`<strong>Passo 1 (Por simetria):</strong> $p(2)=p(12)$, $p(3)=p(11)$, ..., $p(6)=p(8)$, logo o centro de massa é $7$.`,
                    r`<strong>Passo 2 (Conferindo por linearidade):</strong> $E[D_1] = \frac{1+\dots+6}{6} = 3{,}5 \implies E[S] = E[D_1]+E[D_2] = 3{,}5 + 3{,}5 = 7$.`
                  ],
                  pitfalls: r`Confundir a média de 1 dado ($3{,}5$) ou metade de $12$ ($6$) com a média da soma ($7$).`,
                  shortcut: r`Linearidade: $E[D_1+D_2] = E[D_1] + E[D_2] = 3{,}5 + 3{,}5 = 7$ em 2 segundos!`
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
                  r`Integre $c x^2$ de $-1$ até $0$ e iguale a $1$ para achar $c$.`,
                  r`Depois integre $3t^2$ de $-1$ até $x$ (atenção ao sinal de $(-1)^3 = -1$ no limite inferior!).`
                ],
                options: [
                  r`$c = 3$ e $F(x) = x^3$`,
                  r`$c = 3$ e $F(x) = x^3 + 1$`,
                  r`$c = -3$ e $F(x) = 1 - x^3$`,
                  r`$c = 1/3$ e $F(x) = (x^3+1)/9$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como o suporte começa em $-1$, $F(-1)$ precisa ser $0$ e $F(0)$ precisa ser $1$.`,
                  steps: [
                    r`<strong>Passo 1 (Achar $c$):</strong> $\int_{-1}^0 c x^2\,dx = c\left[\frac{x^3}{3}\right]_{-1}^0 = c\left(0 - \frac{(-1)^3}{3}\right) = \frac{c}{3} = 1 \implies c = 3$.`,
                    r`<strong>Passo 2 (Achar $F(x)$):</strong> $F(x) = \int_{-1}^x 3t^2\,dt = \big[t^3\big]_{-1}^x = x^3 - (-1)^3 = x^3 + 1$ para $x \in [-1, 0]$.`
                  ],
                  pitfalls: r`Esquecer o termo $-(-1)^3 = +1$ deixa $F(-1) = -1$ (impossível para uma FDA!).`,
                  shortcut: r`Teste $F(-1) = 0$ e $F(0) = 1$ nas alternativas: apenas $x^3 + 1$ zera em $-1$ e dá $1$ em $0$!`
                }
              },
              {
                id: 'p1_m3_cx2_s2',
                title: 'Etapa 2: Probabilidade condicional P(X > b | X < b/2)',
                prompt: r`Para um número fixo $b \in (-1, 0)$, note que $b < b/2 < 0$. Quanto vale $P(X > b \mid X < b/2)$?`,
                hints: [
                  r`Como $b$ é negativo (ex: $b = -0{,}6$), temos $b < b/2$ ($-0{,}6 < -0{,}3$).`,
                  r`Logo $\{X > b\} \cap \{X < b/2\} = \{b < X < b/2\}$, cuja chance é $F(b/2) - F(b)$.`
                ],
                options: [
                  r`$\frac{1 - b^3}{1 + (b/2)^3}$`,
                  r`$\frac{(b/2)^3 - b^3}{b^3 + 1}$`,
                  r`$\frac{(b/2)^3 - b^3}{1 + (b/2)^3}$`,
                  r`$0$, pois $b > b/2$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Com $b \in (-1, 0)$, $b$ está à esquerda de $b/2$, formando o intervalo válido $(b,\; b/2)$.`,
                  steps: [
                    r`<strong>Passo 1 (Numerador):</strong> $P(b < X < b/2) = F(b/2) - F(b) = \big[(b/2)^3 + 1\big] - \big[b^3 + 1\big] = (b/2)^3 - b^3$.`,
                    r`<strong>Passo 2 (Denominador):</strong> $P(X < b/2) = F(b/2) = 1 + (b/2)^3$.`,
                    r`<strong>Passo 3 (Razão):</strong> $P(X > b \mid X < b/2) = \frac{(b/2)^3 - b^3}{1 + (b/2)^3}$.`
                  ],
                  pitfalls: r`Esquecer que $b < 0$ inverte a ordem usual ($-0{,}6 < -0{,}3$) e achar que $(b, b/2)$ é vazio.`,
                  shortcut: r`Teste um valor concreto na cabeça: $b = -0{,}8 \implies b/2 = -0{,}4$. Veja que $F(-0{,}4) = 1 - 0{,}064 = 0{,}936$ vai no denominador!`
                }
              },
              {
                id: 'p1_m3_cx2_s3',
                title: 'Etapa 3: Valor esperado E[X]',
                prompt: r`Quanto vale $E[X] = \int_{-1}^0 3x^3\,dx$?`,
                hints: [
                  r`A primitiva de $3x^3$ é $\frac{3}{4}x^4$.`,
                  r`Avalie em $0$ e subtraia o valor em $-1$, lembrando que $(-1)^4 = +1$.`
                ],
                options: [
                  r`$3/4$`,
                  r`$-1/2$`,
                  r`$0$`,
                  r`$-3/4$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como todo o suporte de $X$ é negativo ($[-1, 0]$), a média tem que ser negativa.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $E[X] = \int_{-1}^0 x\,(3x^2)\,dx = \int_{-1}^0 3x^3\,dx$.`,
                    r`<strong>Passo 2:</strong> $\left[\frac{3}{4}x^4\right]_{-1}^0 = \frac{3}{4}(0)^4 - \frac{3}{4}(-1)^4 = 0 - \frac{3}{4}(1) = -\frac{3}{4}$.`
                  ],
                  pitfalls: r`Errar o sinal de $-(-1)^4$ daria $+3/4$, impossível para uma VA que só assume valores em $[-1,0]$.`,
                  shortcut: r`Por sinal e suporte: $X \in [-1,0]$ elimina $0$ e $+3/4$ na hora; e $3x^2$ concentra massa perto de $-1$, puxando a média abaixo de $-1/2$ ($\implies -3/4$)!`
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
              body: r`<p>Identidades essenciais que economizam contas:</p>
              <ul>
                <li>$\text{Var}(X) = E[X^2] - (E[X])^2 = E[X(X-1)] + E[X] - (E[X])^2$ (o <strong>momento fatorial</strong> $E[X(X-1)]$ é muito mais fácil em séries discretas!).</li>
                <li><strong>Teorema dos Eixos Paralelos</strong>: $E[(X - \alpha)^2] = \text{Var}(X) + (E[X] - \alpha)^2$ (valor mínimo ocorre em $\alpha = E[X]$).</li>
                <li><strong>Simetria</strong>: se $f(c-x) = f(c+x)$ e $E[X]$ existe, então $E[X] = c$.</li>
              </ul>`,
              intuition: r`Expandir $E[(X-\alpha)^2] - E[(X-\beta)^2]$ sempre cancela $E[X^2]$ e sobra uma equação linear simples em $E[X]$!`,
              shortcut: r`Em distribuições simétricas em torno de $0$, $E[X]=0$ imediatamente e $\text{Var}(X) = 2\int_0^a x^2 f(x)\,dx$ (integre só a metade positiva e dobre!).`
            },
            example: {
              title: 'Exemplo Guiado · Momento Fatorial para p(x) = 1/2ˣ (x = 1, 2, ...)',
              body: r`<p>Parta da série geométrica $\sum_{x=1}^\infty r^x = \frac{r}{1-r}$ ($|r| < 1$):</p>
              <p><strong>Passo 1 (1ª derivada para achar $E[X]$):</strong> Derivando em $r$: $\sum x r^{x-1} = \frac{1}{(1-r)^2}$. Multiplicando por $r$: $\sum x r^x = \frac{r}{(1-r)^2}$. Em $r = 1/2$: $E[X] = \frac{1/2}{(1/2)^2} = 2$.</p>
              <p><strong>Passo 2 (2ª derivada para achar $E[X(X-1)]$):</strong> Derivando de novo $\sum x r^{x-1}$: $\sum x(x-1)r^{x-2} = \frac{2}{(1-r)^3}$. Multiplicando por $r^2$: $\sum x(x-1)r^x = \frac{2r^2}{(1-r)^3}$. Em $r=1/2$: $E[X(X-1)] = \frac{2(1/4)}{1/8} = 4$.</p>
              <p><strong>Passo 3 (Variância):</strong> $\text{Var}(X) = E[X(X-1)] + E[X] - (E[X])^2 = 4 + 2 - 2^2 = 2$.</p>`
            },
            fixations: [
              {
                id: 'p1_m4_d1_f1',
                level: 1,
                source: 'Aquecimento · Simetria e Variância Triangular',
                prompt: r`Seja $X$ com densidade triangular $f(x) = 1 - |x|$ para $-1 < x < 1$ (e $0$ fora). Quanto valem $E[X]$ e $\text{Var}(X)$?`,
                hints: [
                  r`Como $f(-x) = f(x)$, $E[X] = 0$ por simetria, logo $\text{Var}(X) = E[X^2]$.`,
                  r`Para $x \in (0,1)$, $|x| = x$, então $E[X^2] = 2\int_0^1 x^2(1-x)\,dx$.`
                ],
                options: [
                  r`$E[X] = 0$ e $\text{Var}(X) = 1/6$`,
                  r`$E[X] = 1/2$ e $\text{Var}(X) = 1/12$`,
                  r`$E[X] = 0$ e $\text{Var}(X) = 1/12$`,
                  r`$E[X] = 0$ e $\text{Var}(X) = 1/3$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Usamos simetria par para zerar a média e dobrar a integral de $0$ a $1$, eliminando o módulo $|x|$.`,
                  steps: [
                    r`<strong>Passo 1 (Média):</strong> $f(-x) = 1 - |-x| = f(x)$ em $(-1,1) \implies E[X] = 0$.`,
                    r`<strong>Passo 2 (Momento 2):</strong> $\text{Var}(X) = E[X^2] = \int_{-1}^1 x^2(1-|x|)\,dx = 2\int_0^1 (x^2 - x^3)\,dx$.`,
                    r`<strong>Passo 3 (Conta final):</strong> $2\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_0^1 = 2\left(\frac{1}{3} - \frac{1}{4}\right) = 2\cdot\frac{1}{12} = \frac{1}{6}$.`
                  ],
                  pitfalls: r`Esquecer de multiplicar por $2$ ao trocar $\int_{-1}^1$ por $\int_0^1$ daria $1/12$.`,
                  shortcut: r`Soma de 2 Uniformes $U(-1/2, 1/2)$ independentes gera exatamente essa Triangular! Logo $\text{Var}(X) = 1/12 + 1/12 = 1/6$ sem integrar nada!`
                }
              },
              {
                id: 'p1_m4_d1_f2',
                level: 2,
                source: 'Aplicação · Eixos Paralelos da Variância',
                prompt: r`Sabe-se que para certa VA $X$, $E[(X-2)^2] = 10$ e $E[(X-4)^2] = 6$. Quanto valem $E[X]$ e $\text{Var}(X)$?`,
                hints: [
                  r`Subtraia as duas equações: $(X-2)^2 - (X-4)^2 = (X^2 - 4X + 4) - (X^2 - 8X + 16) = 4X - 12$.`,
                  r`Iguale $4E[X] - 12 = 10 - 6$ para achar $E[X]$, e depois use $\text{Var}(X) = E[(X-\alpha)^2] - (E[X]-\alpha)^2$.`
                ],
                options: [
                  r`$E[X] = 3$ e $\text{Var}(X) = 9$`,
                  r`$E[X] = 4$ e $\text{Var}(X) = 6$`,
                  r`$E[X] = 2$ e $\text{Var}(X) = 10$`,
                  r`$E[X] = 3$ e $\text{Var}(X) = 5$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Subtraindo os dois momentos quadráticos, $E[X^2]$ cancela e sobra apenas $E[X]$!`,
                  steps: [
                    r`<strong>Passo 1 (Expandir a diferença):</strong> $E[(X-2)^2] - E[(X-4)^2] = E[(X^2-4X+4) - (X^2-8X+16)] = 4E[X] - 12$.`,
                    r`<strong>Passo 2 (Achar $E[X]$):</strong> $4E[X] - 12 = 10 - 6 = 4 \implies 4E[X] = 16 \implies E[X] = 4$.`,
                    r`<strong>Passo 3 (Achar $\text{Var}(X)$):</strong> Como $E[X] = 4$, o segundo dado é exatamente a variância: $\text{Var}(X) = E[(X-4)^2] = 6$.`
                  ],
                  pitfalls: r`Achar que falta informação para descobrir $E[X^2]$ em vez de subtrair os dois momentos.`,
                  shortcut: r`Por Eixos Paralelos: se $E[(X-4)^2] = 6$ e $E[(X-2)^2] = 10$, a diferença $10 - 6 = 4$ deve ser $(4 - \mu)^2$? Quase: $(2-\mu)^2 - (4-\mu)^2 = 4 \implies \mu = 4$ na hora!`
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
                <li><strong>Integral da cauda</strong>: para $X \ge 0$, vale $E[X] = \int_0^\infty \big(1 - F_X(x)\big)\,dx$ (permite calcular $E[X]$ diretamente pela FDA sem achar $f_X$!).</li>
                <li><strong>Markov</strong> ($X \ge 0$): $P(X \ge a) \le \frac{E[X]}{a}$.</li>
                <li><strong>Chebyshev</strong>: $P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2} \iff P(|X - \mu| < k\sigma) \ge 1 - \frac{1}{k^2}$.</li>
              </ul>`,
              intuition: r`No <strong>Paradoxo da Inspeção</strong> (sortear um aluno em vez de um ônibus), ônibus mais cheios têm mais alunos e portanto maior chance de serem sorteados — por isso a média vista pelo aluno ($40{,}27$) supera a média por ônibus ($40$)!`,
              shortcut: r`<strong>Fórmula da média ponderada por tamanho:</strong> $E[X_{\text{inspeção}}] = \mu + \frac{\sigma^2}{\mu} > \mu$ sempre que os grupos tiverem tamanhos diferentes ($\sigma^2 > 0$)!`
            },
            example: {
              title: 'Exemplo Guiado · Paradoxo dos Ônibus (40,27 > 40)',
              body: r`<p>Três ônibus levam $36, 40, 44$ alunos (total $120$).</p>
              <p><strong>Passo 1 (Média por ônibus):</strong> $\mu_{\text{ônibus}} = \frac{36 + 40 + 44}{3} = 40$.</p>
              <p><strong>Passo 2 (Pesos ao sortear um aluno):</strong> $P(X=36)=\frac{36}{120}$, $P(X=40)=\frac{40}{120}$, $P(X=44)=\frac{44}{120}$.</p>
              <p><strong>Passo 3 (Média vista pelo aluno):</strong> $E[X] = \frac{36^2 + 40^2 + 44^2}{120} = \frac{1296 + 1600 + 1936}{120} = \frac{4832}{120} \approx 40{,}27 > 40$!</p>`
            },
            fixations: [
              {
                id: 'p1_m4_d2_f1',
                level: 1,
                source: 'Aquecimento · Cota de Chebyshev',
                prompt: r`Para uma VA $X$ qualquer com média $\mu$ e desvio padrão $\sigma > 0$ finitos, qual é a garantia mínima dada pela Desigualdade de Chebyshev para $P(|X - \mu| < 2\sigma)$?`,
                hints: [
                  r`Identifique $k = 2$ na desigualdade $P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}$.`,
                  r`Passe para o evento complementar $|X - \mu| < 2\sigma$ fazendo $1 - \frac{1}{k^2}$.`
                ],
                options: [
                  r`Pelo menos $95\%$`,
                  r`Pelo menos $50\%$`,
                  r`Pelo menos $75\%$ ($3/4$)`,
                  r`Exatamente $68\%$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Chebyshev vale para QUALQUER distribuição com variância finita, dando um piso conservador ($1 - 1/k^2$).`,
                  steps: [
                    r`<strong>Passo 1:</strong> Com $k = 2$, a probabilidade de cair fora de $2$ desvios padrão é no máximo $P(|X - \mu| \ge 2\sigma) \le \frac{1}{2^2} = \frac{1}{4} = 25\%$.`,
                    r`<strong>Passo 2:</strong> Logo a probabilidade de cair dentro é pelo menos $1 - \frac{1}{4} = \frac{3}{4} = 75\%$.`
                  ],
                  pitfalls: r`Responder $95\%$ confunde uma cota universal (Chebyshev) com a regra empírica exclusiva da Normal.`,
                  shortcut: r`Memorize os 3 marcos de Chebyshev ($1 - 1/k^2$): $k=2 \to 75\%$; $k=3 \to 88{,}9\%$; $k=4 \to 93{,}75\%$.`
                }
              },
              {
                id: 'p1_m4_d2_f2',
                level: 2,
                source: 'Aplicação · Esperança pela Integral da Cauda',
                prompt: r`Uma VA não-negativa $X \ge 0$ possui FDA dada por $F_X(x) = 1 - \frac{1}{(1+x)^2}$ para $x \ge 0$. Sem derivar para achar a densidade, quanto vale $E[X]$?`,
                hints: [
                  r`Calcule a função de sobrevivência $1 - F_X(x) = (1+x)^{-2}$.`,
                  r`Integre $(1+x)^{-2}$ de $0$ até $+\infty$ usando $\int (1+x)^{-2}dx = -(1+x)^{-1}$.`
                ],
                options: [
                  r`$2$`,
                  r`$1/2$`,
                  r`$+\infty$ (não existe)`,
                  r`$1$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A integral da cauda $E[X] = \int_0^\infty (1 - F_X(x))\,dx$ evita derivar $F_X$ e integrar $x f_X(x)$ por partes.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Como $X \ge 0$, $1 - F_X(x) = 1 - \left(1 - \frac{1}{(1+x)^2}\right) = (1+x)^{-2}$.`,
                    r`<strong>Passo 2:</strong> $E[X] = \int_0^\infty (1+x)^{-2}\,dx = \left[-(1+x)^{-1}\right]_0^\infty = 0 - (-1) = 1$.`
                  ],
                  pitfalls: r`Integrar $F_X(x)$ em vez de $1 - F_X(x)$ diverge para $+\infty$.`,
                  shortcut: r`Para qualquer sobrevivência do tipo $(1+x)^{-p}$ ($p > 1$), $\int_0^\infty (1+x)^{-p}dx = \frac{1}{p-1}$ direto!`
                }
              }
            ]
          },
          {
            id: 'p1_m4_d3',
            shortTitle: 'Função Geradora de Momentos',
            title: 'Degrau 3 · Função Geradora de Momentos $M_X(t)$',
            concept: {
              body: r`<p>A FGM é $M_X(t) = E[e^{tX}]$ (quando finita em torno de $t=0$). Propriedades-chave:</p>
              <ul>
                <li><strong>Momentos via derivada ou série</strong>: $M_X^{(k)}(0) = E[X^k]$, isto é, $M_X(t) = \sum_{k=0}^\infty \frac{E[X^k]}{k!} t^k$.</li>
                <li><strong>Transformação linear</strong>: $M_{aX+b}(t) = e^{bt} M_X(at)$.</li>
                <li><strong>Soma independente</strong>: se $X \perp Y$, então $M_{X+Y}(t) = M_X(t)M_Y(t)$.</li>
              </ul>`,
              warning: r`Se $X$ e $Y$ NÃO são independentes, $M_{X+Y}(t) \neq M_X(t)M_Y(t)$ em geral! Por exemplo, $M_{X+X}(t) = M_X(2t)$, enquanto $[M_X(t)]^2$ seria a FGM da soma de duas cópias INDEPENDENTES.`,
              shortcut: r`<strong>Truque de Maclaurin na FGM:</strong> em vez de derivar frações complicadas como $\frac{1}{1-t^2}$, expanda $M_X(t)$ em potências de $t$ e leia $E[X]$ (coef. de $t$) e $E[X^2]/2$ (coef. de $t^2$)!`
            },
            example: {
              title: 'Exemplo Guiado · FGM de VA Degenerada',
              body: r`<p>Se $M_X(t) = e^{5t}$ para todo $t \in \mathbb{R}$:</p>
              <p><strong>Passo 1:</strong> $M_X'(t) = 5e^{5t} \implies E[X] = M_X'(0) = 5$.</p>
              <p><strong>Passo 2:</strong> $M_X''(t) = 25e^{5t} \implies E[X^2] = M_X''(0) = 25$.</p>
              <p><strong>Passo 3:</strong> $\text{Var}(X) = 25 - 5^2 = 0 \implies X$ é constante igual a $5$ com probabilidade $1$.</p>`
            },
            fixations: [
              {
                id: 'p1_m4_d3_f1',
                level: 1,
                source: 'Aquecimento · Extraindo E[X] e Var(X) da FGM',
                prompt: r`Se uma VA $X$ possui FGM $M_X(t) = \frac{1}{1 - t^2}$ para $|t| < 1$ (distribuição de Laplace padrão), quanto valem $E[X]$ e $\text{Var}(X)$?`,
                hints: [
                  r`Expanda pela série geométrica $\frac{1}{1-u} = 1 + u + u^2 + \dots$ com $u = t^2$.`,
                  r`Compare com $1 + E[X]\,t + \frac{E[X^2]}{2!}t^2 + \dots$ (atenção ao $2!$!).`
                ],
                options: [
                  r`$E[X] = 0$ e $\text{Var}(X) = 2$`,
                  r`$E[X] = 1$ e $\text{Var}(X) = 1$`,
                  r`$E[X] = 0$ e $\text{Var}(X) = 1$`,
                  r`$E[X] = 0$ e $\text{Var}(X) = 4$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Na série de Maclaurin de $M_X(t)$, o coeficiente de $t$ é $E[X]$ e o coeficiente de $t^2$ é $E[X^2]/2!$.`,
                  steps: [
                    r`<strong>Passo 1 (Expandir):</strong> $M_X(t) = \frac{1}{1 - t^2} = 1 + 0\cdot t + 1\cdot t^2 + 0\cdot t^3 + 1\cdot t^4 + \dots$.`,
                    r`<strong>Passo 2 (Ler os momentos):</strong> Coeficiente de $t$ é $0 \implies E[X] = 0$. Coeficiente de $t^2$ é $1 \implies \frac{E[X^2]}{2!} = 1 \implies E[X^2] = 2$.`,
                    r`<strong>Passo 3 (Variância):</strong> $\text{Var}(X) = E[X^2] - (E[X])^2 = 2 - 0^2 = 2$.`
                  ],
                  pitfalls: r`Esquecer o $2! = 2$ e achar que o coeficiente de $t^2$ já é $E[X^2] = 1$.`,
                  shortcut: r`Para toda FGM par ($M_X(-t)=M_X(t)$), $E[X]=0$ e $\text{Var}(X) = 2\times(\text{coef. de } t^2)$!`
                }
              },
              {
                id: 'p1_m4_d3_f2',
                level: 2,
                source: 'Aplicação · Armadilha na FGM de X + X',
                prompt: r`Um estudante observa que para $X$ e $Y$ independentes vale $M_{X+Y}(t) = M_X(t)M_Y(t)$, e afirma: "Como $M_{X+X}(t) = M_X(2t)$, se $[M_X(t)]^2 = M_X(2t)$ para todo $t$, então $X$ seria independente de si mesma". Qual é a análise correta?`,
                hints: [
                  r`Compare o coeficiente de $t^2$ em $M_X(2t)$ (que corresponde a $\text{Var}(2X) = 4\text{Var}(X)$) com o de $[M_X(t)]^2$ (que dá $2\text{Var}(X)$).`,
                  r`Quando $4\text{Var}(X) = 2\text{Var}(X)$? Apenas quando $\text{Var}(X) = 0$!`
                ],
                options: [
                  r`Uma VA não-degenerada pode ser independente de si mesma.`,
                  r`$[M_X(t)]^2 = M_X(2t)$ vale se e somente se $X$ é degenerada ($X = a$ com prob. 1), caso em que $X$ de fato é independente de si mesma; para VAs com $\text{Var}(X) > 0$, $\text{Var}(2X) = 4\text{Var}(X) \neq 2\text{Var}(X)$!`,
                  r`$M_{X+X}(t)$ sempre vale $[M_X(t)]^2$ para qualquer distribuição simétrica.`,
                  r`A FGM não existe para $2X$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Igualar a FGM de $2X$ à FGM de $X_1 + X_2$ (cópias independentes) força $4\text{Var}(X) = 2\text{Var}(X)$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Se $X_1, X_2$ são cópias independentes de $X$, $\text{Var}(X_1+X_2) = 2\text{Var}(X)$ (FGM $[M_X(t)]^2$).`,
                    r`<strong>Passo 2:</strong> Já para $2X$, $\text{Var}(2X) = 2^2\text{Var}(X) = 4\text{Var}(X)$ (FGM $M_X(2t)$).`,
                    r`<strong>Passo 3:</strong> Portanto $[M_X(t)]^2 = M_X(2t) \implies 2\text{Var}(X) = 4\text{Var}(X) \implies \text{Var}(X) = 0$, ou seja, $X = a$ constante (que realmente é independente de si mesma!).`
                  ],
                  pitfalls: r`Esquecer que $X$ constante ($M_X(t)=e^{at}$) é o único caso onde $e^{2at} = (e^{at})^2$.`,
                  shortcut: r`Sempre compare variâncias primeiro: $\text{Var}(2X) = 4\text{Var}(X)$ contra $2\text{Var}(X)$ mata a questão em 3 segundos.`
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
                  r`Integre $3e^{-3x}$ de $0{,}3$ até $+\infty$.`,
                  r`Ou use diretamente a sobrevivência da Exponencial($\lambda$): $P(X \ge t) = e^{-\lambda t}$.`
                ],
                options: [
                  r`$1 - e^{-0{,}9}$`,
                  r`$e^{-3}$`,
                  r`$e^{-0{,}9} \approx 0{,}4066$`,
                  r`$e^{-0{,}3}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Na Exponencial($\lambda$), a chance de sobreviver além de $t$ é simplesmente $e^{-\lambda t}$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $P(X \ge 0{,}3) = \int_{0{,}3}^\infty 3e^{-3x}\,dx = \big[-e^{-3x}\big]_{0{,}3}^\infty$.`,
                    r`<strong>Passo 2:</strong> $0 - (-e^{-3\cdot 0{,}3}) = e^{-0{,}9} \approx 0{,}4066$.`
                  ],
                  pitfalls: r`Calcular $1 - e^{-0{,}9}$ dá a probabilidade de FALHAR antes de $0{,}3$ anos.`,
                  shortcut: r`Multiplique a taxa pelo tempo ($\lambda t = 3 \times 0{,}3 = 0{,}9$): sobreviver é $e^{-\lambda t}$.`
                }
              },
              {
                id: 'p1_m4_cx1_s2',
                title: 'Etapa 2: Expressão do lucro esperado E[L]',
                prompt: r`Chamando $p = P(X \ge 0{,}3) = e^{-0{,}9}$, qual é o lucro esperado $E[L]$ (em milhões)?`,
                hints: [
                  r`$L$ só assume dois valores: $+3$ (com chance $p$) e $-2$ (com chance $1-p$).`,
                  r`Monte $E[L] = 3p + (-2)(1-p)$ e agrupe os termos com $p$.`
                ],
                options: [
                  r`$3p + 2(1-p)$`,
                  r`$5(1-e^{-0{,}9}) - 2$`,
                  r`$3e^{-0{,}9} - 2$`,
                  r`$3p - 2(1-p) = 5e^{-0{,}9} - 2 \approx +0{,}033$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como $L$ é uma função por partes com apenas dois resultados possíveis, $E[L]$ é a média ponderada dos dois valores.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $E[L] = (+3)\cdot P(X \ge 0{,}3) + (-2)\cdot P(X < 0{,}3) = 3p - 2(1-p)$.`,
                    r`<strong>Passo 2 (Simplificar):</strong> $3p - 2 + 2p = 5p - 2 = 5e^{-0{,}9} - 2$.`,
                    r`<strong>Passo 3 (Valor numérico):</strong> $5(0{,}4066) - 2 = 2{,}033 - 2 = +0{,}033$ milhões.`
                  ],
                  pitfalls: r`Esquecer de multiplicar $-2$ por $(1-p)$ e escrever $3e^{-0{,}9} - 2$.`,
                  shortcut: r`Quando há ganho $+G$ com chance $p$ e perda $-P$ com chance $1-p$: $E[L] = (G+P)p - P$!`
                }
              },
              {
                id: 'p1_m4_cx1_s3',
                title: 'Etapa 3: Momento de ordem k da Exponencial(1)',
                prompt: r`Se $Y \sim \text{Exp}(1)$ ($f(y)=e^{-y}, y \ge 0$), quanto vale o $k$-ésimo momento $E[Y^k]$ para $k \in \mathbb{N}$?`,
                hints: [
                  r`Escreva $E[Y^k] = \int_0^\infty y^k e^{-y}\,dy$.`,
                  r`Compare com a definição da função Gama: $\Gamma(\alpha) = \int_0^\infty y^{\alpha - 1} e^{-y}\,dy$ (onde $\Gamma(k+1) = k!$).`
                ],
                options: [
                  r`$k!$`,
                  r`$(k-1)!$`,
                  r`$1/k!$`,
                  r`$k$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A integral $\int_0^\infty y^k e^{-y}dy$ é exatamente $\Gamma(k+1) = k!$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Na definição $\Gamma(\alpha) = \int_0^\infty y^{\alpha-1}e^{-y}dy$, fazemos $\alpha - 1 = k \implies \alpha = k+1$.`,
                    r`<strong>Passo 2:</strong> Para inteiro $k \ge 0$, $\Gamma(k+1) = k!$, logo $E[Y^k] = k!$. (E para $\text{Exp}(\lambda)$, sai $\frac{k!}{\lambda^k}$.)`
                  ],
                  pitfalls: r`Responder $(k-1)!$ por confundir $y^k$ com $y^{k-1}$ na função Gama.`,
                  shortcut: r`Teste $k=1$ e $k=2$: na $\text{Exp}(1)$, $E[Y]=1 = 1!$ e $E[Y^2] = \text{Var}+(E[Y])^2 = 1 + 1 = 2 = 2!$. Só $k!$ bate!`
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
                  r`Para $x < 0$, $|x| = -x$, logo $e^{tx}e^{-|x|} = e^{tx}e^{x} = e^{(t+1)x}$.`,
                  r`Para $x > 0$, $|x| = x$, logo $e^{tx}e^{-x} = e^{(t-1)x}$. Cheque o sinal necessário em cada expoente para convergir!`
                ],
                options: [
                  r`$\frac{1}{2}\int_{-\infty}^0 e^{(t-1)x}dx + \frac{1}{2}\int_0^\infty e^{(t+1)x}dx$, converge para todo $t$.`,
                  r`$\frac{1}{2}\int_{-\infty}^0 e^{(t+1)x}dx + \frac{1}{2}\int_0^\infty e^{(t-1)x}dx$, convergindo apenas quando $t+1 > 0$ e $t-1 < 0$, isto é, $|t| < 1$.`,
                  r`Converge somente em $t = 0$.`,
                  r`Converge para $|t| > 1$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Quebramos a reta em $(-\infty, 0)$ e $(0, \infty)$ para remover o módulo $|x|$ e garantir que ambas as integrais impróprias convirjam.`,
                  steps: [
                    r`<strong>Passo 1 (Em $x < 0$):</strong> $|x| = -x \implies e^{-|x|} = e^x \implies \frac{1}{2}\int_{-\infty}^0 e^{(t+1)x}\,dx$, que só converge em $-\infty$ se $t + 1 > 0 \iff t > -1$.`,
                    r`<strong>Passo 2 (Em $x > 0$):</strong> $|x| = x \implies \frac{1}{2}\int_0^\infty e^{(t-1)x}\,dx$, que só converge em $+\infty$ se $t - 1 < 0 \iff t < 1$.`,
                    r`<strong>Passo 3 (Domínio comum):</strong> $-1 < t < 1$, ou seja, $|t| < 1$.`
                  ],
                  pitfalls: r`Errar o sinal de $|x| = -x$ na parte negativa $x < 0$.`,
                  shortcut: r`Pense na simetria: a densidade cai como $e^{-|x|}$, logo $e^{tx}$ não pode crescer mais rápido que $e^{|x|}$ em nenhum dos dois lados $\implies |t| < 1$!`
                }
              },
              {
                id: 'p1_m4_cx2_s2',
                title: 'Etapa 2: Fechar a expressão algébrica de M_X(t)',
                prompt: r`Resolvendo as duas integrais para $|t| < 1$, obtemos $\frac{1}{2}\left(\frac{1}{1+t} + \frac{1}{1-t}\right)$. Quanto isso simplifica?`,
                hints: [
                  r`Some as duas frações usando o MMC $(1+t)(1-t) = 1 - t^2$.`,
                  r`O numerador fica $(1-t) + (1+t) = 2$, que cancela o $1/2$ da frente.`
                ],
                options: [
                  r`$\frac{t}{1 - t^2}$`,
                  r`$\frac{2}{1 - t^2}$`,
                  r`$\frac{1}{1 - t^2}$`,
                  r`$\frac{1}{(1-t)^2}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Os termos $+t$ e $-t$ se anulam no numerador, e o $2$ cancela com $\frac{1}{2}$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $\frac{1}{1+t} + \frac{1}{1-t} = \frac{(1-t) + (1+t)}{(1+t)(1-t)} = \frac{2}{1 - t^2}$.`,
                    r`<strong>Passo 2:</strong> Multiplicando por $\frac{1}{2}$: $M_X(t) = \frac{1}{2}\cdot\frac{2}{1-t^2} = \frac{1}{1 - t^2}$ ($|t| < 1$).`
                  ],
                  pitfalls: r`Esquecer de multiplicar por $1/2$ e deixar $2$ no numerador.`,
                  shortcut: r`<strong>Checagem obrigatória em $t=0$:</strong> toda FGM vale $M_X(0) = E[e^0] = 1$! Em $t=0$, apenas $\frac{1}{1-t^2}$ vale $1$ (e $t/(1-t^2)=0$, $2/(1-t^2)=2$).`
                }
              },
              {
                id: 'p1_m4_cx2_s3',
                title: 'Etapa 3: Soma de n cópias independentes',
                prompt: r`Se $X_1, \dots, X_n$ são iid com essa mesma distribuição de Laplace, qual é a FGM de $S_n = \sum_{i=1}^n X_i$?`,
                hints: [
                  r`Pela independência, a FGM da soma é o PRODUTO das FGMs individuais: $\prod_{i=1}^n M_{X_i}(t)$.`,
                  r`A constante $M_{S_n}(0)$ tem que ser $1$ — só a potência $n$-ésima preserva $1^n = 1$.`],
                options: [
                  r`$\frac{n}{1 - t^2}$`,
                  r`$\frac{1}{1 - (nt)^2}$`,
                  r`$\frac{1}{(1 - nt)^n}$`,
                  r`$\frac{1}{(1 - t^2)^n}$ para $|t| < 1$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Na soma de variáveis independentes, somam-se os expoentes em $e^{t(X_1+\dots+X_n)} = \prod e^{tX_i}$, logo multiplicam-se as FGMs.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $M_{S_n}(t) = E[e^{t(X_1+\dots+X_n)}] = \prod_{i=1}^n E[e^{tX_i}] = [M_X(t)]^n$.`,
                    r`<strong>Passo 2:</strong> Como $M_X(t) = \frac{1}{1-t^2}$, temos $M_{S_n}(t) = \left(\frac{1}{1-t^2}\right)^n = \frac{1}{(1-t^2)^n}$ ($|t| < 1$).`
                  ],
                  pitfalls: r`Multiplicar $M_X(t)$ por $n$ (daria $M_{S_n}(0) = n \neq 1$!).`,
                  shortcut: r`Teste $t = 0$: $M_{S_n}(0)$ tem de ser $1$, e pela derivada segunda $\text{Var}(S_n) = n\text{Var}(X) = 2n$. Só $\frac{1}{(1-t^2)^n}$ satisfaz ambos!`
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
                <li><strong>Uniforme Discreta</strong> em $\{a, a+1, \dots, b\}$: possui exatamente $b - a + 1$ valores equiprováveis!</li>
              </ul>`,
              warning: r`Contando inteiros de $0$ até $2000$, existem $2000 - 0 + 1 = 2001$ valores (não $2000$!).`,
              shortcut: r`<strong>Atalho para achar $n$ e $p$ na Binomial:</strong> divida $\frac{\text{Var}(X)}{E[X]} = \frac{np(1-p)}{np} = 1 - p$ para achar $p$ em uma linha, e depois $n = E[X]/p$!`
            },
            example: {
              title: 'Exemplo Guiado · Achando n e p da Binomial',
              body: r`<p>Se $X \sim \text{Bin}(n,p)$ tem $E[X] = 6$ e $\text{Var}(X) = 2{,}4$:</p>
              <p><strong>Passo 1 (Achar $1-p$ pela razão):</strong> $\frac{\text{Var}(X)}{E[X]} = \frac{np(1-p)}{np} = 1 - p = \frac{2{,}4}{6} = 0{,}4 \implies p = 0{,}6$.</p>
              <p><strong>Passo 2 (Achar $n$):</strong> $np = 6 \implies n(0{,}6) = 6 \implies n = \frac{6}{0{,}6} = 10$.</p>`
            },
            fixations: [
              {
                id: 'p1_m5_d1_f1',
                level: 1,
                source: 'Aquecimento · Razão Recursiva na Binomial',
                prompt: r`Para $X \sim \text{Bin}(n=3, p)$, sabe-se que $P(X=2) = 12\,P(X=3)$. Quanto vale $p$?`,
                hints: [
                  r`Escreva $P(X=2) = \binom{3}{2}p^2(1-p) = 3p^2(1-p)$ e $P(X=3) = p^3$.`,
                  r`Como $p > 0$, divida os dois lados por $p^2$ para virar uma equação do 1º grau em $p$.`
                ],
                options: [
                  r`$p = 1/5$`,
                  r`$p = 1/4$`,
                  r`$p = 4/5$`,
                  r`$p = 1/12$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Comparando termos consecutivos da Binomial, todas as potências altas cancelam.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $P(X=2) = 3p^2(1-p)$ e $P(X=3) = 1\cdot p^3(1-p)^0 = p^3$.`,
                    r`<strong>Passo 2 (Cancelar $p^2$):</strong> $3p^2(1-p) = 12p^3 \implies 3(1-p) = 12p$.`,
                    r`<strong>Passo 3 (Isolar $p$):</strong> $3 - 3p = 12p \implies 3 = 15p \implies p = \frac{3}{15} = \frac{1}{5}$.`
                  ],
                  pitfalls: r`Esquecer o coeficiente binomial $\binom{3}{2} = 3$ levaria a $1-p = 12p \implies p = 1/13$.`,
                  shortcut: r`Use a razão recursiva $\frac{P(X=k+1)}{P(X=k)} = \frac{p}{1-p}\frac{n-k}{k+1}$: aqui $\frac{1}{12} = \frac{p}{1-p}\cdot\frac{1}{3} \implies \frac{p}{1-p} = \frac{1}{4} \implies p = \frac{1}{1+4} = \frac{1}{5}$!`
                }
              },
              {
                id: 'p1_m5_d1_f2',
                level: 2,
                source: 'Aplicação · Sem Reposição vs. Com Reposição',
                prompt: r`Em uma estante há $20$ livros, sendo $4$ com defeito de impressão. Escolhem-se $5$ livros ao acaso <strong>sem reposição</strong>. Qual é a chance de exatamente $2$ terem defeito?`,
                hints: [
                  r`Retirada sem reposição de população finita ($N=20$) é Hipergeométrica!`,
                  r`No numerador, escolha $2$ dos $4$ defeituosos E $3$ dos $16$ livros perfeitos.`
                ],
                options: [
                  r`$\binom{5}{2}(0{,}2)^2(0{,}8)^3$`,
                  r`$\frac{\binom{4}{2}\binom{16}{3}}{\binom{20}{5}}$`,
                  r`$\frac{\binom{4}{2}\binom{20}{3}}{\binom{20}{5}}$`,
                  r`$\frac{4}{20}\cdot\frac{3}{19}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como os $5$ livros são escolhidos sem reposição de um lote finito ($N=20$), os ensaios não são independentes: usamos a Hipergeométrica.`,
                  steps: [
                    r`<strong>Passo 1 (Espaço amostral):</strong> Total de maneiras de escolher $5$ livros entre $20$: $\binom{20}{5}$.`,
                    r`<strong>Passo 2 (Casos favoráveis):</strong> Escolher $2$ defeituosos entre $4$ ($\binom{4}{2}$) e os $5-2=3$ bons entre os $20-4=16$ livros bons ($\binom{16}{3}$).`,
                    r`<strong>Passo 3:</strong> $P(X=2) = \frac{\binom{4}{2}\binom{16}{3}}{\binom{20}{5}}$.`
                  ],
                  pitfalls: r`Usar $\binom{20}{3}$ em vez de $\binom{16}{3}$, ou usar Binomial $\binom{5}{2}(0{,}2)^2(0{,}8)^3$ (que só vale com reposição).`,
                  shortcut: r`<strong>Checagem de soma na Hipergeométrica:</strong> os números de cima no numerador somam o total ($4 + 16 = 20$), e os de baixo somam a amostra ($2 + 3 = 5$)!`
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
              <p><strong>Recursão fundamental</strong>: $P(X = k+1) = \frac{\lambda}{k+1} P(X = k)$. Quando $n$ é grande e $p$ é pequeno, $\text{Bin}(n,p) \approx \text{Poisson}(\lambda = np)$.</p>`,
              intuition: r`Sempre que conhecer dois valores consecutivos $P(X=k)$ e $P(X=k+1)$ de uma Poisson, a razão entre eles elimina $e^{-\lambda}$ e entrega $\lambda$ direto!`,
              shortcut: r`<strong>Atalho da razão na Poisson:</strong> $\frac{P(X=k+1)}{P(X=k)} = \frac{\lambda}{k+1}$. Para $k=1$, $\lambda = 2\cdot\frac{P(X=2)}{P(X=1)}$!`
            },
            example: {
              title: 'Exemplo Guiado · Achando λ pela Razão Consecutiva',
              body: r`<p>Se $X \sim \text{Poisson}(\lambda)$ e $P(X=1) = P(X=2)$, quanto vale $\lambda$?</p>
              <p><strong>Passo 1 (Escrever as fórmulas):</strong> $\frac{e^{-\lambda}\lambda^1}{1!} = \frac{e^{-\lambda}\lambda^2}{2!}$.</p>
              <p><strong>Passo 2 (Cancelar $e^{-\lambda}$ e $\lambda > 0$):</strong> $1 = \frac{\lambda}{2} \implies \lambda = 2$.</p>`
            },
            fixations: [
              {
                id: 'p1_m5_d2_f1',
                level: 1,
                source: 'Aquecimento · Poisson via Razão Consecutiva',
                prompt: r`Para $X \sim \text{Poisson}(\lambda)$, suponha que $P(X=1) = 0{,}1$ e $P(X=2) = 0{,}2$. Quanto vale $P(X=3)$ segundo a relação recursiva da Poisson?`,
                hints: [
                  r`Use $\frac{P(X=2)}{P(X=1)} = \frac{\lambda}{2}$ para achar $\lambda$.`,
                  r`Depois avance um degrau com $P(X=3) = \frac{\lambda}{3}P(X=2)$.`
                ],
                options: [
                  r`$0{,}30$`,
                  r`$0{,}20$`,
                  r`$\frac{4}{3}(0{,}2) = \frac{4}{15} \approx 0{,}2667$`,
                  r`$0{,}40$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A recursão $P(X=k+1) = \frac{\lambda}{k+1}P(X=k)$ resolve $\lambda$ e calcula $P(X=3)$ sem precisar de $e^{-\lambda}$.`,
                  steps: [
                    r`<strong>Passo 1 (Achar $\lambda$):</strong> $\frac{P(X=2)}{P(X=1)} = \frac{\lambda}{2} \implies \frac{0{,}2}{0{,}1} = 2 = \frac{\lambda}{2} \implies \lambda = 4$.`,
                    r`<strong>Passo 2 (Calcular $P(X=3)$):</strong> $P(X=3) = \frac{\lambda}{3}P(X=2) = \frac{4}{3}(0{,}2) = \frac{4}{3}\cdot\frac{1}{5} = \frac{4}{15} \approx 0{,}2667$.`
                  ],
                  pitfalls: r`Assumir uma progressão aritmética ($0{,}1 \to 0{,}2 \to 0{,}3$) em vez da recursão da Poisson.`,
                  shortcut: r`De $k=1$ para $k=2$ dobrou ($\times 2$), então $\lambda/2 = 2 \implies \lambda=4$. De $k=2$ para $k=3$ multiplica por $\lambda/3 = 4/3$!`
                }
              },
              {
                id: 'p1_m5_d2_f2',
                level: 2,
                source: 'Aplicação · Poisson + Binomial Encadeadas',
                prompt: r`O número de erros por página em um livro segue $\text{Poisson}(2)$. Escolhendo $5$ páginas independentes ao acaso, qual a probabilidade de <strong>exatamente 2</strong> dessas páginas não terem nenhum erro?`,
                hints: [
                  r`Primeiro ache a probabilidade $p$ de UMA página ter $0$ erros usando $\text{Poisson}(2)$.`,
                  r`Depois conte quantas entre $5$ páginas independentes tiveram esse "sucesso" usando $\text{Bin}(5, p)$.`
                ],
                options: [
                  r`$\frac{e^{-2} 2^2}{2!}$`,
                  r`$5 e^{-4}(1 - e^{-2})^3$`,
                  r`$(e^{-2})^2$`,
                  r`$\binom{5}{2} (e^{-2})^2 (1 - e^{-2})^3$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Temos dois níveis: dentro de cada página conta-se erros ($\text{Poisson}(2)$); entre as 5 páginas conta-se quantas zeraram ($\text{Bin}(5, p)$).`,
                  steps: [
                    r`<strong>Passo 1 (Probabilidade de 1 página sem erro):</strong> $p = P(Y = 0) = \frac{e^{-2} 2^0}{0!} = e^{-2}$.`,
                    r`<strong>Passo 2 (Contagem nas 5 páginas):</strong> Seja $Z$ o nº de páginas sem erro entre as $5$: $Z \sim \text{Bin}(5,\; p = e^{-2})$.`,
                    r`<strong>Passo 3:</strong> $P(Z = 2) = \binom{5}{2} p^2 (1-p)^{5-2} = \binom{5}{2}(e^{-2})^2(1 - e^{-2})^3$.`
                  ],
                  pitfalls: r`Esquecer o coeficiente binomial $\binom{5}{2}=10$ (que conta quais 2 das 5 páginas zeraram).`,
                  shortcut: r`Identificou "entre $n$ unidades independentes, exatamente $k$ satisfazem o evento $E$"? Já procure o formato $\binom{n}{k}p^k(1-p)^{n-k}$ nas opções!`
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
                <li><strong>Geométrica($p$)</strong> (ensaios até o 1º sucesso, $k=1,2,\dots$): $P(X=k) = (1-p)^{k-1}p$, $E[X] = \frac{1}{p}$, $\text{Var}(X) = \frac{1-p}{p^2}$.</li>
                <li><strong>Falta de memória</strong>: $P(X > m + n \mid X > m) = P(X > n) = (1-p)^n$.</li>
                <li><strong>Binomial Negativa($r,p$)</strong> (ensaio do $r$-ésimo sucesso, $k=r,r+1,\dots$): $P(X=k) = \binom{k-1}{r-1} p^r (1-p)^{k-r}$, $E[X] = \frac{r}{p}$, $\text{Var}(X) = \frac{r(1-p)}{p^2}$.</li>
              </ul>`,
              intuition: r`Na Binomial Negativa para o $r$-ésimo sucesso acontecer na tentativa $k$, a tentativa $k$ TEM que ser sucesso, e os outros $r-1$ sucessos ficam espalhados nas $k-1$ tentativas anteriores ($\binom{k-1}{r-1}$).`,
              shortcut: r`<strong>Soma de Geométricas = Binomial Negativa:</strong> nunca derive $E[X]$ e $\text{Var}(X)$ da $\text{BN}(r,p)$ por somatório — apenas multiplique $E[G] = 1/p$ e $\text{Var}(G) = \frac{1-p}{p^2}$ por $r$!`
            },
            example: {
              title: 'Exemplo Guiado · 4º Seis no 10º Lançamento de um Dado',
              body: r`<p>Qual a chance de o 4º seis sair exatamente no 10º lançamento de um dado equilibrado ($p = 1/6$)?</p>
              <p><strong>Passo 1 (Fixar o último lançamento):</strong> O 10º lançamento precisa ser seis (prob. $1/6$).</p>
              <p><strong>Passo 2 (Organizar os 9 primeiros):</strong> Nos $9$ primeiros lançamentos precisamos de exatamente $3$ seis e $6$ não-seis: $\binom{9}{3}(1/6)^3(5/6)^6$.</p>
              <p><strong>Passo 3 (Multiplicar):</strong> $P(X=10) = \binom{9}{3}\left(\frac{1}{6}\right)^4\left(\frac{5}{6}\right)^6$, com espera média $E[X] = \frac{4}{1/6} = 24$.</p>`
            },
            fixations: [
              {
                id: 'p1_m5_d3_f1',
                level: 1,
                source: 'Aquecimento · Falta de Memória na Geométrica',
                prompt: r`Uma lâmpada é testada a cada dia e queima em um dia com probabilidade $p = 0{,}3$ (independentemente). Se ela já sobreviveu aos primeiros $10$ dias, qual a probabilidade de durar pelo menos mais $4$ dias (ou seja, $P(X > 14 \mid X > 10)$)?`,
                hints: [
                  r`Na Geométrica, "durar mais de $n$ dias" significa falhar em todos os $n$ dias? Não — significa NÃO queimar em nenhum dos $n$ próximos dias!`,
                  r`Aplique a falta de memória: $P(X > 10 + 4 \mid X > 10) = P(X > 4)$.`
                ],
                options: [
                  r`$0{,}7^4$`,
                  r`$0{,}7^{14}$`,
                  r`$0{,}3 \cdot 0{,}7^4$`,
                  r`$1 - 0{,}7^4$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Pela propriedade da falta de memória, sobreviver aos primeiros $10$ dias zera o relógio.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Pela falta de memória da Geométrica, $P(X > 10 + 4 \mid X > 10) = P(X > 4)$.`,
                    r`<strong>Passo 2:</strong> O evento $X > 4$ significa que a lâmpada NÃO queimou nos próximos $4$ dias: $(1 - 0{,}3)^4 = 0{,}7^4$.`
                  ],
                  pitfalls: r`Multiplicar por $0{,}3$ calcula $P(X = 5)$, que seria queimar exatamente no 5º dia extra, não durar $> 4$ dias.`,
                  shortcut: r`Em $P(X > m + n \mid X > m)$, simplesmente apague o "$m +$" e o "$\mid X > m$": sobra $P(X > n) = (1-p)^n$!`
                }
              },
              {
                id: 'p1_m5_d3_f2',
                level: 2,
                source: 'Aplicação · Média e Variância da Binomial Negativa',
                prompt: r`Em lançamentos independentes de um dado equilibrado ($p = 1/6$ de sair seis), seja $X$ o número do lançamento em que ocorre o <strong>4º seis</strong>. Quanto valem $E[X]$ e $\text{Var}(X)$?`,
                hints: [
                  r`Quebre $X$ na soma de $4$ esperas independentes $G_1 + G_2 + G_3 + G_4$, cada uma $\text{Geo}(1/6)$.`,
                  r`Calcule $E[G_i] = 1/p$ e $\text{Var}(G_i) = (1-p)/p^2$ e multiplique ambos por $4$.`
                ],
                options: [
                  r`$E[X] = 24$ e $\text{Var}(X) = 144$`,
                  r`$E[X] = 24$ e $\text{Var}(X) = 120$`,
                  r`$E[X] = 20$ e $\text{Var}(X) = 120$`,
                  r`$E[X] = 6$ e $\text{Var}(X) = 30$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como os lançamentos são independentes e sem memória, o tempo até o 4º sucesso é a soma de 4 variáveis $\text{Geo}(1/6)$ independentes.`,
                  steps: [
                    r`<strong>Passo 1 (1 espera geométrica):</strong> $E[G_i] = \frac{1}{1/6} = 6$ e $\text{Var}(G_i) = \frac{1 - 1/6}{(1/6)^2} = \frac{5/6}{1/36} = 5 \times 6 = 30$.`,
                    r`<strong>Passo 2 (Somar $r = 4$ cópias independentes):</strong> $E[X] = 4 \times 6 = 24$ e $\text{Var}(X) = 4 \times 30 = 120$.`
                  ],
                  pitfalls: r`Esquecer o fator $(1-p) = 5/6$ na variância daria $4 \times 36 = 144$.`,
                  shortcut: r`Lembre da relação $\text{Var}(\text{Geo}) = \frac{1-p}{p}\cdot E[\text{Geo}]$: aqui $\frac{5/6}{1/6} \times 24 = 5 \times 24 = 120$!`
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
                  r`Some os casos $X = 2$ e $X = 3$ para $X \sim \text{Bin}(3, p)$.`,
                  r`Expanda $3p^2(1-p) + p^3$ para simplificar.`
                ],
                options: [
                  r`$3p^2(1-p)$`,
                  r`$p^3$`,
                  r`$3p^2(1-p) + p^3 = 3p^2 - 2p^3$`,
                  r`$1 - (1-p)^3$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`"Pelo menos 2 de 3" significa exatamente 2 funcionando OU todos os 3 funcionando.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $P(X=2) = \binom{3}{2}p^2(1-p) = 3p^2 - 3p^3$ e $P(X=3) = p^3$.`,
                    r`<strong>Passo 2:</strong> Somando: $R_3(p) = 3p^2 - 3p^3 + p^3 = 3p^2 - 2p^3$.`
                  ],
                  pitfalls: r`Esquecer o termo $p^3$ (todos os 3 funcionando).`,
                  shortcut: r`Teste $p = 1$: $R_3(1)$ precisa dar $1$. Em $3p^2 - 2p^3$: $3 - 2 = 1$ (e $3p^2(1-p)$ daria $0$!).`
                }
              },
              {
                id: 'p1_m5_cx1_s2',
                title: 'Etapa 2: Fatorar a diferença R₅(p) - R₃(p)',
                prompt: r`Sabendo que $R_5(p) = 10p^3(1-p)^2 + 5p^4(1-p) + p^5$, a diferença $R_5(p) - R_3(p)$ simplifica exatamente para qual expressão fatorada?`,
                hints: [
                  r`Quando $p > 1/2$ (ex: $p = 0{,}9$), esperamos que $R_5(p) > R_3(p)$, logo a diferença tem que ser POSITIVA para $p > 1/2$.`,
                  r`Em $p=0$, $p=1$ e $p=1/2$, ambos os sistemas dão $0$, $1$ e $1/2$, respectivamente — logo $p$, $(1-p)$ e $(2p-1)$ são raízes!`
                ],
                options: [
                  r`$p(1-p)(2p+1)$`,
                  r`$3p^2(1-p)^2(1-2p)$`,
                  r`$6p^2(1-p)^2$`,
                  r`$3p^2(1-p)^2(2p - 1)$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Expandindo os polinômios e fatorando as raízes comuns ($p=0, p=1, p=1/2$), chegamos a um produto de sinal transparente.`,
                  steps: [
                    r`<strong>Passo 1 (Expandir $R_5$):</strong> $10p^3(1-2p+p^2) + 5p^4 - 5p^5 + p^5 = 10p^3 - 15p^4 + 6p^5$.`,
                    r`<strong>Passo 2 (Subtrair $R_3 = 3p^2 - 2p^3$):</strong> $6p^5 - 15p^4 + 12p^3 - 3p^2 = 3p^2(2p^3 - 5p^2 + 4p - 1)$.`,
                    r`<strong>Passo 3 (Fatorar o cúbico):</strong> Como $p=1$ é raiz dupla, $2p^3-5p^2+4p-1 = (p-1)^2(2p-1) = (1-p)^2(2p-1)$, logo $R_5 - R_3 = 3p^2(1-p)^2(2p-1)$.`
                  ],
                  pitfalls: r`Trocar $(2p-1)$ por $(1-2p)$ inverte quando o sistema de 5 componentes vence o de 3.`,
                  shortcut: r`<strong>Eliminação em 5 segundos:</strong> em $p=1/2$, $R_5(1/2) = R_3(1/2) = 1/2$, então a diferença PRECISA zerar em $p=1/2$! Só $(2p-1)$ e $(1-2p)$ zeram em $1/2$, e para $p$ perto de $1$ o sinal é positivo $\implies 3p^2(1-p)^2(2p-1)$!`
                }
              },
              {
                id: 'p1_m5_cx1_s3',
                title: 'Etapa 3: Quando 5 componentes é melhor que 3?',
                prompt: r`Com base em $R_5(p) - R_3(p) = 3p^2(1-p)^2(2p-1)$, qual sistema é mais confiável?`,
                hints: [
                  r`Como $3p^2(1-p)^2 \ge 0$ sempre, o sinal de $R_5 - R_3$ depende exclusivamente de $2p - 1$.`,
                  r`Teste um exemplo numérico como $p = 0{,}2$: compare $R_3(0{,}2)$ com $R_5(0{,}2)$.`],
                options: [
                  r`O sistema de $5$ é melhor se e somente se $p > 1/2$ (se $p < 1/2$, o de $3$ é melhor!).`,
                  r`O sistema de $5$ é sempre melhor para qualquer $p \in (0,1)$.`,
                  r`O sistema de $3$ é sempre melhor.`,
                  r`Ambos têm sempre a mesma confiabilidade.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Pela Lei dos Grandes Números, aumentar o número de votantes amplifica a tendência individual: se $p > 1/2$, melhora; se $p < 1/2$, piora!`,
                  steps: [
                    r`<strong>Passo 1:</strong> $R_5(p) - R_3(p) > 0 \iff 3p^2(1-p)^2(2p-1) > 0$.`,
                    r`<strong>Passo 2:</strong> Para $p \in (0,1)$, $3p^2(1-p)^2 > 0$, logo $R_5 > R_3 \iff 2p - 1 > 0 \iff p > 1/2$.`
                  ],
                  pitfalls: r`Intuição falsa de que "mais componentes sempre melhora": num júri majoritário com componentes ruins ($p < 1/2$), adicionar mais componentes torna mais provável que a maioria erre.`,
                  shortcut: r`Teorema do Júri de Condorcet: maioria com $p > 1/2$ melhora com $n$; com $p < 1/2$ piora com $n$!`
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
                  r`Calcule $E[X] = np$ e $\text{Var}(X) = np(1-p)$.`,
                  r`Não esqueça de tirar a raiz quadrada da variância para obter o desvio padrão $\sigma$!`
                ],
                options: [
                  r`$E[X] = 15$ e $\sigma = 7{,}5$`,
                  r`$E[X] = 15$ e $\sigma = \sqrt{7{,}5} \approx 2{,}74$`,
                  r`$E[X] = 10$ e $\sigma = 2{,}74$`,
                  r`$E[X] = 15$ e $\sigma = 15$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Aplicamos as fórmulas de média e variância da Binomial e tiramos a raiz para o desvio padrão.`,
                  steps: [
                    r`<strong>Passo 1 (Média):</strong> $E[X] = np = 30 \times 0{,}5 = 15$.`,
                    r`<strong>Passo 2 (Variância):</strong> $\text{Var}(X) = np(1-p) = 30 \times 0{,}5 \times 0{,}5 = 7{,}5$.`,
                    r`<strong>Passo 3 (Desvio padrão):</strong> $\sigma = \sqrt{7{,}5} \approx 2{,}74$.`
                  ],
                  pitfalls: r`Responder $7{,}5$ confunde variância com desvio padrão.`,
                  shortcut: r`Para $p = 0{,}5$, $\sigma = \frac{\sqrt{n}}{2}$: aqui $\frac{\sqrt{30}}{2} \approx \frac{5{,}48}{2} = 2{,}74$!`
                }
              },
              {
                id: 'p1_m5_cx2_s2',
                title: 'Etapa 2: Comparar "pelo menos 80%" vs. "no máximo 10%"',
                prompt: r`Queremos comparar $P(\text{acertar} \ge 80\%) = P(X \ge 24)$ com $P(\text{acertar} \le 10\%) = P(X \le 3)$. Pela simetria da $\text{Bin}(30,\; 0{,}5)$, qual evento é MAIS provável?`,
                hints: [
                  r`Por simetria ($p=0{,}5$), acertar no máximo $3$ equivale a errar pelo menos $27$, ou seja, $P(X \le 3) = P(X \ge 27)$.`,
                  r`Compare a distância até a média $15$: $24$ está a $+9$ ($\approx 3{,}3\sigma$), enquanto $3$ está a $-12$ ($\approx 4{,}4\sigma$).`
                ],
                options: [
                  r`Ambos têm a mesma probabilidade.`,
                  r`$P(X \le 3)$ é muito maior porque $3$ é menor que $24$.`,
                  r`$P(X \ge 24)$ é MUITO maior, pois $P(X \le 3) = P(X \ge 27)$ (cauda bem mais extrema!).`,
                  r`Não é possível comparar sem tabela.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Em uma distribuição simétrica em torno de $15$, o evento mais próximo de $15$ tem probabilidade muito maior.`,
                  steps: [
                    r`<strong>Passo 1 (Simetria):</strong> Como $p = 0{,}5$, $P(X = k) = P(X = 30 - k)$, logo $P(X \le 3) = P(X \ge 27)$.`,
                    r`<strong>Passo 2 (Inclusão):</strong> A soma $P(X \ge 24) = P(X=24)+P(X=25)+P(X=26) + P(X \ge 27)$ é estritamente maior que $P(X \ge 27)$.`
                  ],
                  pitfalls: r`Comparar $80\%$ vs $10\%$ sem medir a distância em relação ao centro esperado ($50\%$).`,
                  shortcut: r`Meça a distância até $50\%$: $80\%$ está a $30$ pontos de distância; $10\%$ está a $40$ pontos — quanto mais longe de $50\%$, mais raro!`
                }
              },
              {
                id: 'p1_m5_cx2_s3',
                title: 'Etapa 3: Ordem de grandeza via razão',
                prompt: r`Aproximadamente quantas vezes $P(X \ge 24)$ é maior do que $P(X \le 3)$?`,
                hints: [
                  r`Como $p=0{,}5$, toda sequência tem probabilidade $2^{-30}$, então a soma é dominada pelo primeiro termo de cada cauda: $\binom{30}{24}$ vs $\binom{30}{3}$.`,
                  r`Calcule $\binom{30}{6} / \binom{30}{3}$.`
                ],
                options: [
                  r`Cerca de $2$ vezes maior.`,
                  r`Cerca de $8$ vezes maior.`,
                  r`Menor que $1$ vez.`,
                  r`Mais de $100$ vezes maior (pois $\binom{30}{24}/\binom{30}{3} \approx 146$)!`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Nas caudas da Binomial($30, 0{,}5$), o termo da borda ($k=24$ vs $k=3$) concentra quase toda a massa e cresce exponencialmente rápido.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $\binom{30}{24} = \binom{30}{6} = \frac{30\cdot 29\cdot 28\cdot 27\cdot 26\cdot 25}{720} = 593\,775$.`,
                    r`<strong>Passo 2:</strong> $\binom{30}{3} = \frac{30\cdot 29\cdot 28}{6} = 4\,060$.`,
                    r`<strong>Passo 3:</strong> Só a razão dos termos principais já dá $\frac{593\,775}{4\,060} \approx 146$ (e com os demais termos da cauda passa de $160$ vezes!).`
                  ],
                  pitfalls: r`Achar que $3{,}3\sigma$ e $4{,}4\sigma$ têm probabilidades parecidas (na cauda gaussiana/binomial, $1\sigma$ extra derruba a chance em mais de $100\times$!).`,
                  shortcut: r`Compare $\binom{30}{6}/\binom{30}{3} = \frac{27\cdot 26\cdot 25}{6\cdot 5\cdot 4} = \frac{17550}{120} = 146{,}25$ em 10 segundos!`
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
              intuition: r`Na Exponencial, a mediana $m$ é sempre MENOR que a média $1/\lambda$, porque a cauda longa à direita puxa a média para cima: $e^{-\lambda m} = 0{,}5 \implies m = \frac{\ln 2}{\lambda} \approx 0{,}693/\lambda$.`,
              shortcut: r`<strong>Mediana da Exponencial em 1 segundo:</strong> $\text{mediana} = (\ln 2)\times \text{média} \approx 0{,}693\mu$!`
            },
            example: {
              title: 'Exemplo Guiado · Corte Aleatório em Tubo de 6m',
              body: r`<p>Um tubo de $6\text{ m}$ é cortado em um ponto $X \sim U(0, 6)$. Qual a chance de o ponto de corte estar a menos de $1\text{ m}$ de uma das extremidades?</p>
              <p><strong>Passo 1 (Traduzir "uma das extremidades"):</strong> Estar a menos de $1\text{ m}$ de $0$ é $0 \le X < 1$; de $6$ é $5 < X \le 6$.</p>
              <p><strong>Passo 2 (Somar os comprimentos):</strong> $1\text{ m} + 1\text{ m} = 2\text{ m}$.</p>
              <p><strong>Passo 3 (Dividir pelo total):</strong> $P = \frac{2}{6} = \frac{1}{3}$.</p>`
            },
            fixations: [
              {
                id: 'p1_m6_d1_f1',
                level: 1,
                source: 'Aquecimento · Uniforme Simétrica Deslocada',
                prompt: r`Se $X \sim U(-1/2,\; 1/2)$, quanto vale $E[(X - 1/2)^2]$?`,
                hints: [
                  r`Identifique $E[X] = 0$ e $\text{Var}(X) = \frac{(b-a)^2}{12} = \frac{1^2}{12}$.`,
                  r`Use $E[(X - \alpha)^2] = \text{Var}(X) + (E[X] - \alpha)^2$ com $\alpha = 1/2$.`
                ],
                options: [
                  r`$1/3$`,
                  r`$1/12$`,
                  r`$1/4$`,
                  r`$1/6$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Aplicamos o Teorema dos Eixos Paralelos em vez de integrar $(x - 1/2)^2$ de $-1/2$ a $1/2$.`,
                  steps: [
                    r`<strong>Passo 1 (Média e Variância):</strong> $E[X] = \frac{-1/2 + 1/2}{2} = 0$ e $\text{Var}(X) = \frac{(1/2 - (-1/2))^2}{12} = \frac{1^2}{12} = \frac{1}{12}$.`,
                    r`<strong>Passo 2 (Eixos Paralelos):</strong> $E[(X - 1/2)^2] = \text{Var}(X) + (0 - 1/2)^2 = \frac{1}{12} + \frac{1}{4}$.`,
                    r`<strong>Passo 3 (Somar frações):</strong> $\frac{1}{12} + \frac{3}{12} = \frac{4}{12} = \frac{1}{3}$.`
                  ],
                  pitfalls: r`Responder $1/12$ esquece o termo de deslocamento $(0 - 1/2)^2 = 1/4$.`,
                  shortcut: r`Note que $Y = X - 1/2$ é Uniforme em $[-1, 0]$, onde $E[Y^2] = \int_{-1}^0 y^2 dy = \frac{1}{3}$ em uma linha!`
                }
              },
              {
                id: 'p1_m6_d1_f2',
                level: 2,
                source: 'Aplicação · Mediana e Sobrevivência na Exponencial',
                prompt: r`A vida útil de um componente segue Exponencial com média $60$ dias ($\lambda = 1/60$), e um vírus permanece ativo por tempo Exponencial com $\lambda = 1/20$ min. Respectivamente, qual a <strong>mediana</strong> de vida do componente e quanto vale $P(T > 15 \mid T > 10)$ para o vírus?`,
                hints: [
                  r`Para a mediana $m$, resolva $P(X > m) = e^{-m/60} = 0{,}5$ aplicando $\ln$ nos dois lados.`,
                  r`Para a condicional, use a falta de memória: $P(T > 10 + 5 \mid T > 10) = P(T > 5)$.`
                ],
                options: [
                  r`$60$ dias e $e^{-15/20}$`,
                  r`$60\ln 2 \approx 41{,}6$ dias e $e^{-5/20} = e^{-1/4}$`,
                  r`$30$ dias e $1 - e^{-1/4}$`,
                  r`$60/\ln 2$ dias e $e^{-10/20}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Na Exponencial, a mediana sai igualando a sobrevivência a $1/2$, e a condicional depende só do tempo extra $15 - 10 = 5$.`,
                  steps: [
                    r`<strong>Passo 1 (Mediana):</strong> $e^{-m/60} = \frac{1}{2} \implies -\frac{m}{60} = \ln(1/2) = -\ln 2 \implies m = 60\ln 2 \approx 41{,}59$ dias.`,
                    r`<strong>Passo 2 (Falta de memória):</strong> $P(T > 15 \mid T > 10) = P(T > 15 - 10) = P(T > 5)$.`,
                    r`<strong>Passo 3:</strong> Como $\lambda = 1/20$, $P(T > 5) = e^{-5/20} = e^{-1/4}$.`
                  ],
                  pitfalls: r`Achar que a mediana da Exponencial é igual à média ($60$) ou à metade ($30$).`,
                  shortcut: r`Mediana = $0{,}693 \times 60 \approx 41{,}6$; condicional = $e^{-\lambda \Delta t} = e^{-5/20} = e^{-1/4}$!`
                }
              }
            ]
          },
          {
            id: 'p1_m6_d2',
            shortTitle: 'Distribuição Normal',
            title: 'Degrau 2 · Normal, Padronização $Z$ e Decisão sob Risco',
            concept: {
              body: r`<p>Se $X \sim N(\mu, \sigma^2)$, então padronizamos com $Z = \frac{X - \mu}{\sigma} \sim N(0,1)$.</p>
              <p><strong>Atenção à notação</strong>: $N(100, 100)$ significa $\mu = 100$ e <strong>variância</strong> $\sigma^2 = 100$, logo o desvio padrão é $\sigma = \sqrt{100} = 10$!</p>`,
              intuition: r`Ao comparar duas Normais tentando superar uma meta ACIMA da média de ambas, maior variância pode ser vantajosa porque joga mais área para a cauda direita!`,
              shortcut: r`<strong>Comparação rápida de duas Normais para $P(X_i > t)$:</strong> quanto MENOR o escore $z_i = \frac{t - \mu_i}{\sigma_i}$, MAIOR é a probabilidade de superar $t$!`
            },
            example: {
              title: 'Exemplo Guiado · Normal + Geométrica Combinadas',
              body: r`<p>A produção diária é $X \sim N(\mu, \sigma^2)$ e a fábrica para no dia em que $|X - \mu| > 2\sigma$. Qual a chance de a 1ª parada ocorrer exatamente no 10º dia?</p>
              <p><strong>Passo 1 (Probabilidade diária de parada):</strong> $|X - \mu| > 2\sigma \iff |Z| > 2$, logo $p = P(|Z| > 2) \approx 0{,}0455$.</p>
              <p><strong>Passo 2 (Contagem de dias até a 1ª parada):</strong> Como os dias são independentes, $D \sim \text{Geo}(p)$.</p>
              <p><strong>Passo 3 (Probabilidade no 10º dia):</strong> $9$ dias normais seguidos de $1$ parada: $P(D = 10) = (1-p)^9 p$.</p>`
            },
            fixations: [
              {
                id: 'p1_m6_d2_f1',
                level: 1,
                source: 'Aquecimento · Notação N(μ, σ²) vs Desvio Padrão',
                prompt: r`Se a nota em um exame segue $X \sim N(100, 100)$, qual é a probabilidade aproximada de um candidato tirar mais que $120$?`,
                hints: [
                  r`Na notação $N(\mu, \sigma^2)$, o segundo número ($100$) é a variância $\sigma^2$, portanto $\sigma = \sqrt{100} = 10$.`,
                  r`Calcule $z = \frac{120 - 100}{10}$ e olhe a cauda direita $P(Z > z)$.`
                ],
                options: [
                  r`$P(Z > 0{,}2) \approx 42{,}1\%$`,
                  r`$P(Z > 20) \approx 0\%$`,
                  r`$P(Z > 2) \approx 2{,}28\%$`,
                  r`$P(Z < 2) \approx 97{,}72\%$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Extraímos primeiro a raiz da variância para obter $\sigma = 10$ antes de padronizar.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $\mu = 100$ e $\sigma^2 = 100 \implies \sigma = 10$.`,
                    r`<strong>Passo 2:</strong> $Z = \frac{120 - 100}{10} = 2{,}0$.`,
                    r`<strong>Passo 3:</strong> $P(X > 120) = P(Z > 2) = 1 - \Phi(2) \approx 1 - 0{,}9772 = 0{,}0228 = 2{,}28\%$.`
                  ],
                  pitfalls: r`Dividir por $100$ em vez de $10$ dá $z = 0{,}2$; usar $P(Z < 2)$ dá o complementar ($97{,}72\%$).`,
                  shortcut: r`Regra empírica da Normal: acima de $\mu + 2\sigma$ fica metade dos $4{,}5\%$ das duas caudas, ou seja, $\approx 2{,}28\%$!`
                }
              },
              {
                id: 'p1_m6_d2_f2',
                level: 2,
                source: 'Aplicação · Estoque Normal e Meta de Ruptura',
                prompt: r`A demanda diária de um produto é $X \sim N(500,\; 50^2)$. Para que a chance de faltar produto no dia seja de apenas $5\%$ ($z_{0{,}95} \approx 1{,}645$), qual deve ser o estoque inicial $E$?`,
                hints: [
                  r`Faltar produto significa a demanda superar o estoque: $P(X > E) = 0{,}05 \iff P(X \le E) = 0{,}95$.`,
                  r`Padronize: $\frac{E - 500}{50} = 1{,}645$.`
                ],
                options: [
                  r`$500 - 1{,}645(50) \approx 417{,}75$`,
                  r`$500 + 1{,}96(50) = 598$`,
                  r`$500 + 50/1{,}645 \approx 530{,}4$`,
                  r`$500 + 1{,}645(50) = 582{,}25$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Para ter apenas $5\%$ de chance de ruptura, o estoque $E$ deve corresponder ao quantil de $95\%$ da demanda.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $P(X > E) = 0{,}05 \implies \Phi\left(\frac{E - 500}{50}\right) = 0{,}95 \implies \frac{E - 500}{50} = 1{,}645$.`,
                    r`<strong>Passo 2:</strong> $E = 500 + 1{,}645 \times 50 = 500 + 82{,}25 = 582{,}25$.`
                  ],
                  pitfalls: r`Subtrair $1{,}645\sigma$ colocaria o estoque abaixo da média, causando falta em $95\%$ dos dias; e usar $1{,}96$ é para $2{,}5\%$ na cauda (bicaudal $95\%$).`,
                  shortcut: r`Para $5\%$ de falta (unicaudal!), use $z = 1{,}645$ somado à média: $500 + 1{,}645\times 50 = 582{,}25$.`
                }
              }
            ]
          },
          {
            id: 'p1_m6_d3',
            shortTitle: 'FGM em Somas & Modelos',
            title: 'Degrau 3 · Identificação de Modelos e Combinações via FGM',
            concept: {
              body: r`<p>Pelo <strong>Teorema da Unicidade da FGM</strong>, se duas VAs têm a mesma FGM numa vizinhança de $0$, têm a mesma distribuição:</p>
              <ul>
                <li>$\text{Bin}(n,p)$: $(pe^t + 1 - p)^n$.</li>
                <li>$\text{Poisson}(\lambda)$: $\exp\big(\lambda(e^t - 1)\big)$.</li>
                <li>$N(\mu,\sigma^2)$: $\exp\left(\mu t + \frac{1}{2}\sigma^2 t^2\right)$.</li>
                <li>$\text{Exp}(\lambda)$: $\frac{\lambda}{\lambda - t}$ ($t < \lambda$).</li>
              </ul>`,
              warning: r`Soma de $n$ Exponenciais independentes com a <strong>mesma</strong> taxa $\lambda$ dá $\text{Gama}(n,\lambda)$. Mas com <strong>taxas diferentes</strong> ($\lambda_1 \neq \lambda_2$), o produto $\frac{\lambda_1}{\lambda_1-t}\frac{\lambda_2}{\lambda_2-t}$ NÃO é Gama!`,
              shortcut: r`<strong>Reconhecimento instantâneo de FGM:</strong> expoente com $t$ e $t^2$ = Normal; expoente com $e^t - 1$ = Poisson; parêntese com $e^t$ elevado a $n$ = Binomial!`
            },
            example: {
              title: 'Exemplo Guiado · Decodificando M_X(t) = (eᵗ + 1)³ / 8',
              body: r`<p><strong>Passo 1 (Jogar o $8 = 2^3$ para dentro do cubo):</strong> $\frac{1}{8}(e^t + 1)^3 = \left(\frac{e^t + 1}{2}\right)^3$.</p>
              <p><strong>Passo 2 (Separar os coeficientes):</strong> $\left(\frac{1}{2}e^t + \frac{1}{2}\right)^3$.</p>
              <p><strong>Passo 3 (Comparar com $(pe^t + 1-p)^n$):</strong> $n = 3$ e $p = 1/2$, logo $X \sim \text{Bin}(3,\; 1/2)$!</p>`
            },
            fixations: [
              {
                id: 'p1_m6_d3_f1',
                level: 1,
                source: 'Aquecimento · Soma de Geométricas via FGM',
                prompt: r`Se $X_1,\dots,X_k \stackrel{\text{iid}}{\sim} \text{Geo}(p)$ (com $M_{X_i}(t) = \frac{pe^t}{1-(1-p)e^t}$), qual é a distribuição da soma $S = X_1 + \dots + X_k$?`,
                hints: [
                  r`Pela independência, $M_S(t) = \prod_{i=1}^k M_{X_i}(t) = [M_{X_1}(t)]^k$.`,
                  r`Interprete o significado físico de somar $k$ tempos de espera até o 1º sucesso.`
                ],
                options: [
                  r`$\text{Binomial Negativa}(k, p)$, com $M_S(t) = \left(\frac{pe^t}{1-(1-p)e^t}\right)^k$.`,
                  r`$\text{Binomial}(k, p)$.`,
                  r`$\text{Geométrica}(kp)$.`,
                  r`$\text{Poisson}(k/p)$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Somar $k$ tempos geométricos independentes mede exatamente o número total de tentativas até obter $k$ sucessos.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Pela independência, $M_S(t) = \prod_{i=1}^k M_{X_i}(t) = \left(\frac{pe^t}{1-(1-p)e^t}\right)^k$.`,
                    r`<strong>Passo 2:</strong> Pela unicidade da FGM, essa é a FGM da distribuição $\text{Binomial Negativa}(k, p)$.`
                  ],
                  pitfalls: r`Confundir com Binomial($k,p$) (que soma Bernoullis, não Geométricas!).`,
                  shortcut: r`<strong>Árvore das somas iid:</strong> $\sum \text{Ber}(p) = \text{Bin}$; $\sum \text{Geo}(p) = \text{Bin. Negativa}$; $\sum \text{Exp}(\lambda) = \text{Gama}$.`
                }
              },
              {
                id: 'p1_m6_d3_f2',
                level: 2,
                source: 'Aplicação · Combinação Linear de Normais',
                prompt: r`Sejam $X_1, X_2, X_3, X_4$ independentes com $X_j \sim N(j\mu,\; \sigma^2)$. Qual é a distribuição de $Y = \sum_{j=1}^4 (-1)^j X_j = -X_1 + X_2 - X_3 + X_4$?`,
                hints: [
                  r`Combinação linear de Normais independentes continua sendo Normal!`,
                  r`Calcule a média $E[Y] = -\mu + 2\mu - 3\mu + 4\mu$ e lembre que na variância $(-1)^2 = +1$.`
                ],
                options: [
                  r`$N(0,\; 4\sigma^2)$`,
                  r`$N(2\mu,\; 4\sigma^2)$`,
                  r`$N(2\mu,\; 0)$`,
                  r`$N(10\mu,\; 4\sigma^2)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A média segue os sinais da soma, mas a variância eleva todos os coeficientes ao quadrado ($ (+1)^2 = (-1)^2 = +1$).`,
                  steps: [
                    r`<strong>Passo 1 (Média):</strong> $E[Y] = -E[X_1] + E[X_2] - E[X_3] + E[X_4] = -\mu + 2\mu - 3\mu + 4\mu = 2\mu$.`,
                    r`<strong>Passo 2 (Variância):</strong> Pela independência, $\text{Var}(Y) = (-1)^2\sigma^2 + 1^2\sigma^2 + (-1)^2\sigma^2 + 1^2\sigma^2 = 4\sigma^2$.`,
                    r`<strong>Passo 3 (FGM):</strong> $M_Y(t) = \exp\left(2\mu t + \frac{1}{2}(4\sigma^2)t^2\right) \implies Y \sim N(2\mu, 4\sigma^2)$.`
                  ],
                  pitfalls: r`Subtrair variâncias ($-\sigma^2 + \sigma^2 - \sigma^2 + \sigma^2 = 0$) é impossível para VAs independentes não-degeneradas.`,
                  shortcut: r`Variância de soma/diferença independente NUNCA diminui: conte quantas variáveis há ($4$) e multiplique por $\sigma^2 \implies 4\sigma^2$!`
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
                  r`Note que $45$ é a média de $D_2$ ($50\%$), mas está acima da média $42$ de $D_1$.`,
                  r`Calcule $z_1 = (45-42)/6 = 0{,}5$ e compare com $z_2 = 0$.`
                ],
                options: [
                  r`$D_1$, porque tem maior variância.`,
                  r`Ambos têm $50\%$.`,
                  r`$D_2$ ($50\%$ contra $\approx 30{,}85\%$ de $D_1$).`,
                  r`$D_1$ ($69{,}15\%$ contra $50\%$ de $D_2$).`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Quando a meta já está igual ou abaixo da média de $D_2$ mas acima da de $D_1$, $D_2$ supera $50\%$ enquanto $D_1$ fica abaixo de $50\%$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Para $D_2$: $z_2 = \frac{45-45}{3} = 0 \implies P(D_2 \ge 45) = P(Z \ge 0) = 50\%$.`,
                    r`<strong>Passo 2:</strong> Para $D_1$: $z_1 = \frac{45-42}{6} = 0{,}5 \implies P(D_1 \ge 45) = 1 - \Phi(0{,}5) \approx 1 - 0{,}6915 = 30{,}85\%$.`
                  ],
                  pitfalls: r`Usar a variância $36$ em vez de $\sigma_1 = 6$, ou pegar $\Phi(0{,}5)$ em vez de $1 - \Phi(0{,}5)$.`,
                  shortcut: r`Meta $t = 45$ está acima da média de $D_1$ ($< 50\%$) e na média de $D_2$ ($= 50\%$) $\implies D_2$ vence sem fazer conta!`
                }
              },
              {
                id: 'p1_m6_cx1_s2',
                title: 'Etapa 2: Meta extrema de 49 horas',
                prompt: r`Agora você precisa que a bateria dure pelo menos $49$ horas. Compare os escores $z$ de $D_1$ e $D_2$ em $49$ horas.`,
                hints: [
                  r`Calcule $z_1 = \frac{49 - 42}{6}$ e $z_2 = \frac{49 - 45}{3}$.`,
                  r`Quanto MENOR o valor de $z$, mais perto do centro a meta está e MAIOR a área à direita $P(Z \ge z)$!`
                ],
                options: [
                  r`$z_1 = 1{,}17$ e $z_2 = 1{,}33$, logo $D_2$ vence.`,
                  r`$z_1 = 7/36$ e $z_2 = 4/9$.`,
                  r`Os dois dão o mesmo escore $z$.`,
                  r`$z_1 = 7/6 \approx 1{,}17$ e $z_2 = 4/3 \approx 1{,}33$, logo $D_1$ tem MAIOR chance ($12{,}1\%$ vs $9{,}2\%$)!`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Em metas extremas ($49$h), a maior dispersão de $D_1$ ($\sigma_1 = 6$ contra $\sigma_2 = 3$) facilita alcançar valores altos.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $z_1 = \frac{49 - 42}{6} = \frac{7}{6} \approx 1{,}167 \implies P(Z \ge 1{,}167) \approx 12{,}1\%$.`,
                    r`<strong>Passo 2:</strong> $z_2 = \frac{49 - 45}{3} = \frac{4}{3} \approx 1{,}333 \implies P(Z \ge 1{,}333) \approx 9{,}1\%$.`,
                    r`<strong>Passo 3:</strong> Como $z_1 < z_2$, $D_1$ tem maior probabilidade de atingir $49$h.`
                  ],
                  pitfalls: r`Escolher $D_2$ só porque $\mu_2 > \mu_1$, ou achar que $z$ maior significa probabilidade maior de superar $t$ (é o oposto!).`,
                  shortcut: r`Basta comparar $7/6$ ($= 1{,}17$) vs $4/3$ ($= 8/6 = 1{,}33$): menor $z \implies$ maior área à direita!`
                }
              },
              {
                id: 'p1_m6_cx1_s3',
                title: 'Etapa 3: Ponto de virada entre D₁ e D₂',
                prompt: r`A partir de qual duração $t^*$ o modelo $D_1$ passa a ter probabilidade maior de superar $t$ do que $D_2$?`,
                hints: [
                  r`As duas probabilidades empatam quando os dois escores $z$ são iguais: $\frac{t - 42}{6} = \frac{t - 45}{3}$.`,
                  r`Multiplique a equação por $6$ e isole $t$.`
                ],
                options: [
                  r`$t^* = 48$ horas`,
                  r`$t^* = 45$ horas`,
                  r`$t^* = 43{,}5$ horas`,
                  r`$t^* = 50$ horas`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`O ponto de virada ocorre exatamente quando $t$ está ao mesmo número de desvios padrão acima de cada média.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Igualando os escores $z$: $\frac{t - 42}{6} = \frac{t - 45}{3}$.`,
                    r`<strong>Passo 2:</strong> Multiplicando por $6$: $t - 42 = 2(t - 45) = 2t - 90$.`,
                    r`<strong>Passo 3:</strong> $t^* = 90 - 42 = 48$ horas (ambas a $+1\sigma$ da própria média!).`
                  ],
                  pitfalls: r`Tirar a média simples $(42+45)/2 = 43{,}5$ ignora que os desvios padrão são diferentes ($6$ vs $3$).`,
                  shortcut: r`Note que $42 + 1(6) = 48$ e $45 + 1(3) = 48$: ambas ficam a exatos $+1\sigma$ em $t^* = 48$!`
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
                  r`Em $M_X(t) = \exp(\mu t + \frac{1}{2}\sigma^2 t^2)$, o coeficiente de $t$ já é $E[X]$ (ou derive $M_X'(0)$).`,
                  r`Depois aplique a linearidade da esperança: $E[3X-1] = 3E[X] - 1$.`
                ],
                options: [
                  r`$2$`,
                  r`$5$`,
                  r`$6$`,
                  r`$14$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Extraímos $E[X]$ pelo coeficiente de $t$ (ou derivada em $t=0$) e aplicamos linearidade.`,
                  steps: [
                    r`<strong>Passo 1:</strong> $M_X'(t) = (2 + 10t)e^{2t+5t^2} \implies E[X] = M_X'(0) = 2$.`,
                    r`<strong>Passo 2:</strong> $E[3X - 1] = 3E[X] - 1 = 3(2) - 1 = 5$.`
                  ],
                  pitfalls: r`Responder $E[X] = 2$ (esquecendo de aplicar $3X-1$), ou confundir $5t^2$ com $\mu = 5$.`,
                  shortcut: r`Para $M_X(t) = e^{at + bt^2}$, $E[X] = a$ e $\text{Var}(X) = 2b$ instantaneamente: $3(2)-1 = 5$!`
                }
              },
              {
                id: 'p1_m6_cx2_s2',
                title: 'Etapa 2: Identificar modelo discreto por M_X(t)',
                prompt: r`Qual distribuição corresponde exatamente à FGM $M_Y(t) = e^{4(e^t - 1)}$?`,
                hints: [
                  r`Compare com a FGM padrão da Poisson($\lambda$): $M(t) = \exp\big(\lambda(e^t - 1)\big)$.`,
                  r`O fator que multiplica $(e^t - 1)$ no expoente é exatamente o parâmetro $\lambda$.`],
                options: [
                  r`$\text{Bin}(4, 1/e)$`,
                  r`$\text{Exp}(4)$`,
                  r`$\text{Poisson}(4)$`,
                  r`$N(4, 1)$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A estrutura $\exp\big(\lambda(e^t - 1)\big)$ pertence exclusivamente à $\text{Poisson}(\lambda)$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> Comparando $e^{4(e^t - 1)}$ com $e^{\lambda(e^t - 1)}$, identificamos $\lambda = 4$.`,
                    r`<strong>Passo 2:</strong> Pelo Teorema da Unicidade da FGM, $Y \sim \text{Poisson}(4)$.`
                  ],
                  pitfalls: r`Confundir com $\text{Exp}(4)$ (cuja FGM é $\frac{4}{4-t}$) ou Normal (que tem $t$ e $t^2$, não $e^t$).`,
                  shortcut: r`Viu $e^t - 1$ dentro de outro $e^{(\cdots)}$? É Poisson na hora, e o número multiplicando $(e^t - 1)$ é $\lambda$!`
                }
              },
              {
                id: 'p1_m6_cx2_s3',
                title: 'Etapa 3: Soma de Exponenciais com taxas diferentes',
                prompt: r`Se $T_1 \sim \text{Exp}(1)$ e $T_2 \sim \text{Exp}(2)$ são independentes, a FGM de $T_1 + T_2$ é $\frac{1}{1-t}\cdot\frac{2}{2-t}$ ($t < 1$). A soma $T_1 + T_2$ segue distribuição Gama?`,
                hints: [
                  r`A FGM de uma $\text{Gama}(r, \lambda)$ tem a forma $\left(\frac{\lambda}{\lambda - t}\right)^r$, com um ÚNICO polo $t = \lambda$ repetido $r$ vezes.`,
                  r`Aqui temos dois polos distintos: $t = 1$ e $t = 2$.`
                ],
                options: [
                  r`Sim, $\text{Gama}(2, 3)$.`,
                  r`Sim, $\text{Gama}(2, 3/2)$.`,
                  r`Sim, $\text{Exp}(3)$.`,
                  r`Não: tem dois polos distintos ($t=1$ e $t=2$), logo não é $\text{Gama}(r,\lambda)$ (é Hipoexponencial).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Somar Exponenciais independentes só gera distribuição Gama quando TODAS têm exatamente a mesma taxa $\lambda$.`,
                  steps: [
                    r`<strong>Passo 1:</strong> A FGM de $\text{Gama}(2, \lambda)$ é $\frac{\lambda^2}{(\lambda - t)^2}$ (denominador é um quadrado perfeito com raiz dupla $t = \lambda$).`,
                    r`<strong>Passo 2:</strong> O denominador $(1-t)(2-t)$ tem duas raízes distintas ($1 \neq 2$), logo nunca pode ser escrito como $(\lambda - t)^2/\lambda^2$.`
                  ],
                  pitfalls: r`Generalizar "soma de Exponenciais iid é Gama" para o caso de taxas diferentes.`,
                  shortcut: r`Cheque as raízes do denominador da FGM: raiz dupla $\implies$ Gama; raízes distintas $\implies$ NÃO é Gama!`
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
          hints: [r`Compare $P(A\cap B) = 0$ com o produto $P(A)P(B) = 0{,}20$.`],
          options: [
            r`Sim, porque $0{,}4 + 0{,}5 \le 1$.`,
            r`Não: como $P(A\cap B) = 0 \neq 0{,}20$, eles são dependentes.`,
            r`Sim, porque um não interfere no outro.`,
            r`Só se $A \cup B = \Omega$.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Eventos disjuntos com probabilidades positivas nunca são independentes: se $A$ acontece, $B$ torna-se impossível.`,
            steps: [
              r`<strong>Passo 1:</strong> Como $A \cap B = \emptyset$, $P(A \cap B) = 0$.`,
              r`<strong>Passo 2:</strong> Por outro lado, $P(A)P(B) = 0{,}4 \times 0{,}5 = 0{,}20 \neq 0$, violando $P(A\cap B) = P(A)P(B)$.`
            ],
            pitfalls: r`Confundir exclusão mútua (conjuntos separados) com independência (ausência de influência probabilística).`,
            shortcut: r`Disjunto + chance $> 0$ = SEMPRE dependente!`
          }
        },
        {
          id: 'p1_interp_q2',
          level: 1,
          source: 'Conceito · Saltos da FDA',
          prompt: r`Para uma VA discreta $X$, qual expressão calcula corretamente $P(X \ge 3)$ em termos da FDA $F_X$?`,
          hints: [r`O evento $X \ge 3$ é o complementar de $X < 3$ (que corresponde a $F_X(3^-)$).`],
          options: [
            r`$1 - F_X(3)$`,
            r`$F_X(3)$`,
            r`$1 - F_X(3^-)$`,
            r`$F_X(3) - F_X(3^-)$`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Para incluir a massa pontual em $X = 3$, subtraímos de $1$ apenas a probabilidade estritamente à esquerda de $3$.`,
            steps: [
              r`<strong>Passo 1:</strong> $\{X \ge 3\} = \{X < 3\}^c \implies P(X \ge 3) = 1 - P(X < 3)$.`,
              r`<strong>Passo 2:</strong> Por definição de limite à esquerda da FDA, $P(X < 3) = F_X(3^-)$, logo $P(X \ge 3) = 1 - F_X(3^-)$.`
            ],
            pitfalls: r`$1 - F_X(3)$ calcula $P(X > 3)$, deixando o ponto $X=3$ de fora.`,
            shortcut: r`Tem sinal de igual ($\ge$)? Use $F(x^-)$ para não jogar o ponto $x$ fora!`
          }
        },
        {
          id: 'p1_interp_q3',
          level: 2,
          source: 'Conceito · Caixas de Bertrand',
          prompt: r`Por que nas 3 caixas (OO, OP, PP), após retirar uma moeda de ouro, a chance de a outra moeda da mesma caixa ser ouro é $2/3$ e não $1/2$?`,
          hints: [r`Conte quantas moedas de ouro existem na caixa OO contra a caixa OP.`],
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
              r`<strong>Passo 1:</strong> A chance de tirar ouro na Caixa OO é $1$; na Caixa OP é $1/2$; na PP é $0$.`,
              r`<strong>Passo 2:</strong> Pelo Teorema de Bayes: $P(OO \mid O_1) = \frac{(1/3)\cdot 1}{(1/3)\cdot 1 + (1/3)\cdot(1/2)} = \frac{1/3}{1/2} = \frac{2}{3}$.`
            ],
            pitfalls: r`Tratar hipóteses sobreviventes como igualmente prováveis após observar um dado que tem maior chance de vir de uma delas.`,
            shortcut: r`Pense nas $3$ moedas de ouro do experimento: $2$ delas têm uma parceira de ouro $\implies 2/3$!`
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
              r`<strong>Passo 1:</strong> $P(T > 9 \mid T > 5) = \frac{P(T > 9)}{P(T > 5)} = \frac{1/10}{5/10} = \frac{1}{5} = 0{,}20$.`,
              r`<strong>Passo 2:</strong> Já $P(T > 4) = \frac{6}{10} = \frac{3}{5} = 0{,}60 \neq 0{,}20$.`
            ],
            pitfalls: r`Achar que densidade constante implica ausência de memória (a Uniforme tem teto em $10$, então o passado encurta o tempo restante!).`,
            shortcut: r`Falta de memória só existe em 2 modelos clássicos: <strong>Geométrica</strong> (discreta) e <strong>Exponencial</strong> (contínua)!`
          }
        },
        {
          id: 'p1_interp_q5',
          level: 2,
          source: 'Conceito · FGM e Variância',
          prompt: r`Se $X$ e $Y$ são independentes com $\text{Var}(X) = 5$ e $\text{Var}(Y) = 3$, quanto vale $\text{Var}(2X - Y)$?`,
          hints: [r`Use $\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y)$ com $a=2$ e $b=-1$.`],
          options: [
            r`$7$`,
            r`$23$`,
            r`$17$`,
            r`$4$`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Coeficientes saem ao quadrado na variância: o $2$ vira $4$ e o $-1$ vira $+1$.`,
            steps: [
              r`<strong>Passo 1:</strong> Pela independência, $\text{Var}(2X - Y) = 2^2\text{Var}(X) + (-1)^2\text{Var}(Y)$.`,
              r`<strong>Passo 2:</strong> Substituindo: $4(5) + 1(3) = 20 + 3 = 23$.`
            ],
            pitfalls: r`Subtrair $3$ (dando $17$) ou esquecer de elevar o $2$ ao quadrado (dando $13$).`,
            shortcut: r`Na variância, sinal negativo sempre vira $+$ e constante sempre vai ao quadrado!`
          }
        },
        {
          id: 'p1_interp_q6',
          level: 2,
          source: 'Conceito · Urna de Pólya',
          prompt: r`Na Urna de Pólya ($a$ azuis, $b$ brancas, devolve $+c$ da mesma cor), a 1ª e a 2ª retiradas são independentes?`,
          hints: [r`Compare $P(A_2) = \frac{a}{a+b}$ com $P(A_2 \mid A_1) = \frac{a+c}{a+b+c}$.`],
          options: [
            r`Sim, porque $P(A_2) = P(A_1) = \frac{a}{a+b}$.`,
            r`Sim, desde que $c = 0$.`,
            r`Não (para $c > 0$): $P(A_2 \mid A_1) = \frac{a+c}{a+b+c} > P(A_2)$, embora as marginais sejam iguais!`,
            r`Não, porque $P(A_2) \neq P(A_1)$.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Ter a mesma distribuição marginal não significa independência: $A_1$ altera a chance condicional de $A_2$.`,
            steps: [
              r`<strong>Passo 1:</strong> Já vimos que $P(A_2) = P(A_1) = \frac{a}{a+b}$.`,
              r`<strong>Passo 2:</strong> Porém, se $A_1$ ocorreu, entraram $+c$ bolas azuis, logo $P(A_2 \mid A_1) = \frac{a+c}{a+b+c} > \frac{a}{a+b} = P(A_2)$ para $c > 0, b > 0$.`
            ],
            pitfalls: r`Confundir "identicamente distribuídas" ($P(A_1)=P(A_2)$) com "independentes".`,
            shortcut: r`Em Pólya com $c > 0$, tirar azul na 1ª ajuda a tirar azul na 2ª (dependência positiva!).`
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
            idea: r`Como a Exponencial tem cauda longa à direita, a média é puxada acima da mediana.`,
            steps: [
              r`<strong>Passo 1:</strong> $e^{-\lambda m} = 0{,}5 \implies m = \frac{\ln 2}{\lambda}$.`,
              r`<strong>Passo 2:</strong> Como $\mu = \frac{1}{\lambda}$ e $\ln 2 \approx 0{,}693 < 1$, temos $m = (\ln 2)\mu < \mu$.`
            ],
            pitfalls: r`Assumir que média e mediana coincidem (isso vale em distribuições simétricas como a Normal, não na Exponencial).`,
            shortcut: r`Assimetria à direita $\implies$ mediana $<$ média ($\ln 2 \approx 0{,}693$).`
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
            idea: r`A soma de $n$ $\text{Exp}(\lambda)$ iid é $\text{Gama}(n,\lambda)$, mas taxas diferentes quebram a potência $(\lambda - t)^{-2}$ da FGM.`,
            steps: [
              r`<strong>Passo 1:</strong> $M_{T_1+T_2}(t) = \frac{\lambda_1}{\lambda_1-t}\cdot\frac{\lambda_2}{\lambda_2-t}$.`,
              r`<strong>Passo 2:</strong> Como $\lambda_1 \neq \lambda_2$, o denominador tem duas raízes distintas e não pode igualar $\left(\frac{\lambda}{\lambda-t}\right)^2$ de uma $\text{Gama}(2,\lambda)$.`
            ],
            pitfalls: r`Generalizar a soma de Exponenciais iid para o caso de taxas distintas.`,
            shortcut: r`Mesma taxa $\lambda \implies$ Gama; taxas diferentes $\implies$ NÃO é Gama!`
          }
        }
      ]
    },

    summaries: {
      decisionTree: [
        { question: 'Preciso contar ou provar propriedades de σ-álgebras?', answer: r`Cheque os 3 axiomas ($\Omega \in \mathcal{F}$, complementar, união enumerável). Interseção de $\sigma$-álgebras é $\sigma$-álgebra; união NÃO em geral.` },
        { question: 'Como limitar P(A ∩ B) ou interseção de n eventos sem independência?', answer: r`2 eventos: $\max\{0, P(A)+P(B)-1\} \le P(A\cap B) \le \min\{P(A),P(B)\}$. $n$ eventos: <strong>Bonferroni</strong> $P(\bigcap A_k) \ge 1 - \sum P(A_k^c)$.` },
        { question: 'Inverter uma condicional P(H | Evidência)?', answer: r`Monte a árvore de probabilidades, ache $P(E) = \sum P(E|H_j)P(H_j)$ (Prob. Total) e divida pelo caminho de $H$ (<strong>Bayes</strong>).` },
        { question: 'Amostra sem reposição vs. com reposição?', answer: r`Com reposição (ou população infinita): <strong>Binomial</strong>. Sem reposição em população finita $N$: <strong>Hipergeométrica</strong>.` },
        { question: 'Contar tentativas até o 1º ou r-ésimo sucesso?', answer: r`Até o 1º sucesso: <strong>Geométrica($p$)</strong>. Até o $r$-ésimo sucesso: <strong>Binomial Negativa($r,p$)</strong>.` },
        { question: 'Soma ou transformação linear de VAs independentes?', answer: r`Use a <strong>FGM</strong>: $M_{aX+b}(t) = e^{bt}M_X(at)$ e $M_{X+Y}(t) = M_X(t)M_Y(t)$.` }
      ],
      shortcuts: [
        {
          title: '1. Partições para σ-álgebras finitas',
          trigger: r`Questão pede quantas σ-álgebras existem num conjunto finito`,
          trick: r`Conte as <strong>partições</strong> possíveis do conjunto (blocos disjuntos). Em $\{a,b,c\}$ há $1$ partição de 1 bloco, $3$ de 2 blocos e $1$ de 3 blocos = <strong>5</strong> σ-álgebras.`,
          example: r`Nenhuma σ-álgebra finita pode ter 3, 5 ou 6 elementos — a cardinalidade é sempre $2^k$!`
        },
        {
          title: '2. "Pelo menos um" e "No máximo n-1" pelo complementar',
          trigger: r`Eventos com muitas uniões ou condições "no máximo"`,
          trick: r`Negue o evento!<ul><li>"Pelo menos um" $= 1 - P(\text{nenhum})$</li><li>"No máximo $n-1$" $= (A_1\cap\dots\cap A_n)^c$</li></ul>`,
          example: r`"No máximo 2 de 3" $= (A\cap B\cap C)^c = A^c \cup B^c \cup C^c$.`
        },
        {
          title: '3. Bayes com População Fictícia (1000 casos)',
          trigger: r`Questões de exames médicos, máquinas ou testes com porcentagens`,
          trick: r`Converta tudo para contagens inteiras em $1000$ (ou $100$) indivíduos, some os positivos e faça a fração direta sem decorar fórmula.`,
          example: r`$0{,}5\%$ doentes $\implies 5$ doentes ($4{,}75$ positivos) e $995$ sadios ($9{,}95$ falsos +) $\implies 4{,}75/14{,}70 \approx 32{,}3\%$.`
        },
        {
          title: '4. Saltos da FDA em 3 segundos',
          trigger: r`Ler $P(X=x)$ ou $P(X \ge x)$ em FDA em escada`,
          trick: r`$P(X=x) = F(x) - F(x^-)$ (degrau atual menos o anterior). E $P(X \ge x) = 1 - F(x^-)$, nunca $1 - F(x)$!`,
          example: r`Se $F(0)=0{,}25$ e $F(1)=0{,}65$, então $P(X=1)=0{,}40$ e $P(X \ge 1)=1-0{,}25=0{,}75$.`
        },
        {
          title: '5. Integral da cauda em X ≥ 0',
          trigger: r`Você tem $F_X(x)$ e precisa de $E[X]$ sem achar $f_X(x)$`,
          trick: r`Integre diretamente $E[X] = \int_0^\infty (1 - F_X(x))\,dx$.`,
          example: r`Se $F_X(x) = 1 - (1+x)^{-2}$, então $E[X] = \int_0^\infty (1+x)^{-2}dx = 1$ em 1 linha!`
        },
        {
          title: '6. Razão consecutiva na Binomial e Poisson',
          trigger: r`Enunciado relaciona $P(X=k)$ com $P(X=k+1)$`,
          trick: r`<ul><li><strong>Binomial:</strong> $\frac{P(X=k+1)}{P(X=k)} = \frac{p}{1-p}\frac{n-k}{k+1}$</li><li><strong>Poisson:</strong> $\frac{P(X=k+1)}{P(X=k)} = \frac{\lambda}{k+1}$</li></ul>`,
          example: r`Na Poisson, $P(X=1)=0{,}1$ e $P(X=2)=0{,}2 \implies \lambda/2 = 2 \implies \lambda=4$.`
        },
        {
          title: '7. Eixos Paralelos da Variância',
          trigger: r`Dados como $E[(X-\alpha)^2]$ e $E[(X-\beta)^2]$, ou média deslocada`,
          trick: r`Use $E[(X-\alpha)^2] = \text{Var}(X) + (E[X]-\alpha)^2$. Subtrair dois deles cancela $E[X^2]$ e isola $E[X]$!`,
          example: r`$X \sim U(-1/2, 1/2) \implies E[(X-1/2)^2] = 1/12 + (0-1/2)^2 = 1/3$.`
        },
        {
          title: '8. Comparação de Normais por Escore z',
          trigger: r`Decidir qual Normal $N(\mu_i, \sigma_i^2)$ tem maior $P(X_i \ge t)$`,
          trick: r`Calcule $z_i = \frac{t - \mu_i}{\sigma_i}$ (atenção: $\sigma_i = \sqrt{\sigma_i^2}$!). O MENOR $z_i$ sempre vence em $P(X_i \ge t)$!`,
          example: r`Em $t=49$h: $z_1 = 7/6 \approx 1{,}17 < z_2 = 4/3 \approx 1{,}33 \implies D_1$ vence!`
        }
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
