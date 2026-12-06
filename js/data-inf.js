(function () {
  var r = String.raw;
  window.STAT_DATA = window.STAT_DATA || {};

  window.STAT_DATA.inf = {
    key: 'inf',
    code: 'CE309',
    title: 'Inferência Estatística',
    subtitle: 'Convergências, Distribuições Amostrais, Intervalos de Confiança, Estimadores, EMV e Assintótica',
    modules: [
      // =========================================================================
      // I1 — DESIGUALDADES E CONVERGÊNCIAS PARA INFERÊNCIA
      // =========================================================================
      {
        id: 'i1',
        title: 'Desigualdades e Convergências para Inferência',
        listRef: 'Desigualdades e Consistência',
        description: 'Domine Markov, Chebyshev, consistência de estimadores (Ȳ, S², S) e a combinação TCL + Slutsky para a estatística t.',
        steps: [
          {
            id: 'i1_d1',
            shortTitle: 'Markov',
            title: 'Degrau 1 · Desigualdade de Markov (Apenas com a Média)',
            concept: {
              body: r`<p>Quando sabemos apenas que uma variável é <strong>não-negativa</strong> ($Y \ge 0$) e conhecemos sua média $E[Y]$, a <strong>Desigualdade de Markov</strong> fornece um limite superior universal:</p>
              $$P(Y \ge a) \le \frac{E[Y]}{a}, \quad \text{para todo } a > 0.$$`,
              intuition: r`Se a média de uma receita positiva é $3.000$, não é possível que metade dos dias fature $12.000$ ou mais — pois só isso já puxaria a média para pelo menos $6.000$!`,
              shortcut: r`<strong>Checagem de 2 segundos:</strong> se o intervalo é <strong>simétrico</strong> em torno de $\mu$ ($[\mu-a, \mu+a]$), Chebyshev dá cota direto para $P(|Y-\mu| \ge a)$; se pede apenas $P(Y \ge a)$ ($Y\ge 0$), é <strong>Markov</strong>!`
            },
            example: {
              title: 'Exemplo Guiado · Markov vs. Chebyshev',
              body: r`<p>Considere $Y \ge 0$ com $\mu = 10$ e $\sigma = 2$. Como escolher e aplicar cada cota?</p>
              <p><strong>Passo 1 (Markov — usa só $\mu$):</strong> Para limitar $P(Y \ge 25)$, fazemos $P(Y \ge 25) \le \frac{E[Y]}{25} = \frac{10}{25} = 0{,}40$ ($40\%$).</p>
              <p><strong>Passo 2 (Chebyshev — usa $\mu$ e $\sigma$):</strong> Para limitar desvios simétricos $P(|Y - 10| \ge 6)$, identificamos $k\sigma = 6 \implies k = \frac{6}{2} = 3$ desvios padrão.</p>
              <p><strong>Passo 3 (Conclusão):</strong> $P(|Y - 10| \ge 6) \le \frac{1}{3^2} = \frac{1}{9} \approx 11{,}1\%$ (e pelo menos $8/9 \approx 88{,}9\%$ cai em $(4, 16)$).</p>`
            },
            fixations: [
              {
                id: 'i1_d1_f1',
                level: 1,
                source: 'Aquecimento · Condição de Markov',
                prompt: r`Em qual situação a Desigualdade de Markov $P(Y \ge a) \le E[Y]/a$ ($a > 0$) NÃO pode ser aplicada diretamente sem transformar $Y$?`,
                hints: [
                  r`Verifique as hipóteses exigidas por Markov sobre o sinal da variável $Y$.`
                ],
                options: [
                  r`Quando $Y$ é contínua e positiva.`,
                  r`Quando não conhecemos a variância de $Y$.`,
                  r`Quando $Y$ pode assumir valores negativos (não é não-negativa).`,
                  r`Quando $a > E[Y]$.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Markov não exige variância finita nem formato de distribuição, mas exige obrigatoriamente $Y \ge 0$ (não-negatividade).`,
                  steps: [
                    r`Se $Y$ assume valores negativos, a prova $E[Y] = \int_{-\infty}^\infty y f(y)\,dy \ge a P(Y \ge a)$ falha porque a parte negativa reduz $E[Y]$.`,
                    r`Nesses casos, aplica-se Markov a $|Y|$ ou $(Y-\mu)^2$ (que origina Chebyshev!).`
                  ],
                  pitfalls: r`Não conhecer a variância é justamente o motivo para usar Markov em vez de Chebyshev!`,
                  shortcut: r`Viu $P(X \ge a)$ e só sabe $E[X]$ ($X \ge 0$)? É Markov direto: $\text{Média}/\text{Limiar} = 50/200 = 1/4$!`
                }
              },
              {
                id: 'i1_d1_f2',
                level: 2,
                source: 'Aplicação · Receita Diária',
                prompt: r`A receita diária $Y \ge 0$ de uma pequena empresa tem média $\text{R\$ } 3.000{,}00$ (sem informação sobre a variância). Usando Markov, qual é o limite superior para $P(Y \ge 12.000)$?`,
                hints: [
                  r`Identifique $E[Y] = 3000$ e o corte $a = 12000$.`
                ],
                options: [
                  r`$0{,}25$ (ou $25\%$)`,
                  r`$0{,}75$ (ou $75\%$)`,
                  r`$0{,}0625$ (ou $6{,}25\%$)`,
                  r`Não é possível limitar sem conhecer $\sigma^2$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como $Y \ge 0$ e só conhecemos $E[Y]$, aplicamos Markov diretamente.`,
                  steps: [
                    r`<strong>Passo 1 (Identificar $\mu, \sigma$ e $k$):</strong> Temos $\mu = 100$, $\sigma = 5$, e o intervalo $(90, 110)$ corresponde a $|X - 100| < 10$.`,
                    r`<strong>Passo 2 (Expressar em desvios padrão):</strong> $k\sigma = 10 \implies k = \frac{10}{5} = 2$ desvios padrão.`,
                    r`<strong>Passo 3 (Aplicar Chebyshev):</strong> $P(|X - 100| < 2\sigma) \ge 1 - \frac{1}{2^2} = 1 - \frac{1}{4} = \frac{3}{4} = 75\%$.`
                  ],
                  pitfalls: r`Elevar a razão ao quadrado (dando $1/16$) confundiria Markov com Chebyshev sem ter a variância.`,
                  shortcut: r`Distância do centro ($10$) dividido por $\sigma$ ($5$) dá $k = 2 \implies 1 - 1/2^2 = 75\%$!`
                }
              }
            ]
          },
          {
            id: 'i1_d2',
            shortTitle: 'Chebyshev',
            title: 'Degrau 2 · Desigualdade de Chebyshev e Tamanho Amostral Conservador',
            concept: {
              body: r`<p>Quando conhecemos média $\mu$ e variância $\sigma^2 < \infty$, a <strong>Desigualdade de Chebyshev</strong> limita desvios nos dois sentidos:</p>
              $$P(|Y - \mu| \ge \varepsilon) \le \frac{\text{Var}(Y)}{\varepsilon^2} \iff P(|Y - \mu| < \varepsilon) \ge 1 - \frac{\text{Var}(Y)}{\varepsilon^2}.$$
              <p>Para a média amostral $\bar{Y}_n$, $\text{Var}(\bar{Y}_n) = \sigma^2/n$, logo $P(|\bar{Y}_n - \mu| \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2} \to 0$ (Lei Fraca dos Grandes Números!).</p>`,
              intuition: r`Chebyshev serve para qualquer distribuição com variância finita — por isso o tamanho amostral $n$ que ela exige é bem maior (mais conservador) do que o obtido pelo TCL.`,
              shortcut: r`<strong>Regra da potência de $n$:</strong> se $E$ cai pela metade, $n$ precisa ser multiplicado por $4$; se $n$ dobra, a margem de erro encolhe apenas por $\sqrt{2} \approx 1{,}414$.`
            },
            example: {
              title: 'Exemplo Guiado · Moeda lançada 100 vezes',
              body: r`<p>Para $S_{100} \sim \text{Bin}(100, 0{,}5)$, temos $\mu = 50$ e $\sigma^2 = 100(0{,}5)(0{,}5) = 25$.</p>
              <p>O evento "$S_{100} \ge 60$ ou $S_{100} \le 40$" é exatamente $\{|S_{100} - 50| \ge 10\}$.</p>
              <p>Por Chebyshev: $P(|S_{100}-50| \ge 10) \le \frac{25}{10^2} = 0{,}25$.</p>`
            },
            fixations: [
              {
                id: 'i1_d2_f1',
                level: 1,
                source: 'Aquecimento · Limite por Chebyshev',
                prompt: r`Uma variável $Y$ tem média $\mu = 50$ e variância $\sigma^2 = 16$. Sem saber o formato da distribuição, qual é o limite superior de Chebyshev para $P(|Y - 50| \ge 8)$?`,
                hints: [
                  r`Substitua $\text{Var}(Y) = 16$ e $\varepsilon = 8$ em $\frac{\text{Var}(Y)}{\varepsilon^2}$.`
                ],
                options: [
                  r`$16/8 = 2$ (trivial)`,
                  r`$1 - 16/64 = 0{,}75$`,
                  r`$16/64 = 0{,}25$`,
                  r`$4/8 = 0{,}50$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Aplicamos Chebyshev com desvio $\varepsilon = 8$ e variância $\sigma^2 = 16$.`,
                  steps: [
                    r`<strong>Passo 1 (Fórmula da margem):</strong> $E = z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$ com $z_{0{,}025} = 1{,}96$.`,
                    r`<strong>Passo 2 (Substituir para $n=100$):</strong> $\sqrt{100} = 10 \implies E = 1{,}96\cdot\frac{20}{10} = 1{,}96 \times 2 = 3{,}92$.`
                  ],
                  pitfalls: r`Esquecer de elevar $\varepsilon$ ao quadrado daria $16/8 = 2$; e $0{,}75$ é o limite INFERIOR do evento complementar $P(|Y-50|<8)$.`,
                  shortcut: r`Para $n = 100$, $\sqrt{n} = 10$, logo $EP = \sigma/10 = 2$ e a margem $95\%$ é praticamente $2 \times 2 = 4$ ($3{,}92$)!`
                }
              },
              {
                id: 'i1_d2_f2',
                level: 2,
                source: 'Aplicação · Dimensionamento Conservador',
                prompt: r`Para uma amostra aleatória com $\sigma^2 = 9$, quantas observações $n$, no mínimo, garantem por Chebyshev que $P(|\bar{Y}_n - \mu| < 0{,}5) \ge 0{,}95$?`,
                hints: [
                  r`Use $P(|\bar{Y}_n - \mu| < 0{,}5) \ge 1 - \frac{\sigma^2}{n \varepsilon^2} \ge 0{,}95$.`,
                  r`Logo $\frac{9}{n(0{,}5)^2} \le 0{,}05$.`
                ],
                options: [
                  r`$n \ge 139$ (valor pela Normal $z=1{,}96$)`,
                  r`$n \ge 360$`,
                  r`$n \ge 180$`,
                  r`$n \ge 720$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Usamos a forma complementar de Chebyshev para $\bar{Y}_n$, onde $\text{Var}(\bar{Y}_n) = \sigma^2/n$.`,
                  steps: [
                    r`<strong>Passo 1 (Relação $n$ vs $E$):</strong> De $E = z\frac{\sigma}{\sqrt{n}}$, isolamos $n = \left(\frac{z\sigma}{E}\right)^2$.`,
                    r`<strong>Passo 2 (Trocar $E$ por $E/3$):</strong> $n' = \left(\frac{z\sigma}{E/3}\right)^2 = 3^2 \left(\frac{z\sigma}{E}\right)^2 = 9n$.`
                  ],
                  pitfalls: r`Usar $z=1{,}96$ ($n \approx 139$) assume Normalidade/TCL; Chebyshev não faz nenhuma suposição sobre a forma da distribuição e exige $n \ge 720$.`,
                  shortcut: r`Regra quadrática do tamanho amostral: reduzir a margem de erro por um fator $c$ exige multiplicar $n$ por $c^2$ ($3^2 = 9$)!`
                }
              }
            ]
          },
          {
            id: 'i1_d3',
            shortTitle: 'TCL, CMT e Slutsky',
            title: 'Degrau 3 · TCL, Mapeamento Contínuo (CMT) e Consistência',
            concept: {
              body: r`<p>Pelo <strong>Teorema Central do Limite (TCL)</strong>, para amostras iid com variância finita $\sigma^2$, temos $\bar{Y}_n \approx N(\mu,\; \sigma^2/n)$ quando $n$ é grande.</p>
              <p>Pelo <strong>Teorema do Mapeamento Contínuo (CMT)</strong>, se um estimador converge em probabilidade ($\hat{\theta}_n \stackrel{P}{\to} \theta$) e $g$ é contínua em $\theta$, então $g(\hat{\theta}_n) \stackrel{P}{\to} g(\theta)$.</p>`,
              intuition: r`Na prática, se já provamos que $S^2 \stackrel{P}{\to} \sigma^2$, o CMT entrega imediatamente que o desvio padrão amostral $S = \sqrt{S^2}$ converge em probabilidade para $\sigma$!`,
              shortcut: r`<strong>Sinais da soma/média pelo TCL:</strong> $S_n = \sum Y_i$ tem média $n\mu$ e DP $\sqrt{n}\sigma$; já $\bar{Y}_n$ tem média $\mu$ e DP $\sigma/\sqrt{n}$!`
            },
            example: {
              title: 'Exemplo Guiado · LGN vs. TCL na Média Amostral',
              body: r`<p>Seja $Y_1, \dots, Y_{100}$ iid com média $\mu = 50$ e desvio padrão $\sigma = 10$.</p>
              <p><strong>Passo 1 (O que diz a LGN):</strong> Quando $n$ cresce, $\bar{Y}_n \stackrel{P}{\to} 50$ (a massa concentra-se num único ponto em $50$, sem forma de sino).</p>
              <p><strong>Passo 2 (O que diz o TCL para $n=100$):</strong> O erro padrão é $\frac{\sigma}{\sqrt{n}} = \frac{10}{\sqrt{100}} = 1$, logo $\bar{Y}_{100} \approx N(50,\; 1^2)$.</p>
              <p><strong>Passo 3 (Calculando uma chance):</strong> $P(\bar{Y}_{100} > 52) \approx P\left(Z > \frac{52-50}{1}\right) = P(Z > 2) \approx 2{,}28\%$.</p>`
            },
            fixations: [
              {
                id: 'i1_d3_f1',
                level: 1,
                source: 'Aquecimento · TCL na Exponencial',
                prompt: r`O tempo de vida de um dispositivo segue $\text{Exp}(\lambda = 100)$ (média $1/100$ e variância $1/100^2$). Para uma amostra iid de tamanho $n$, qual é a distribuição aproximada de $\bar{Y}_n$ pelo TCL?`,
                hints: [
                  r`Na $\text{Exp}(\lambda)$, lembre que $\mu = 1/\lambda$ e $\sigma^2 = 1/\lambda^2$, e divida $\sigma^2$ por $n$.`
                ],
                options: [
                  r`$\bar{Y}_n \approx N\left(\frac{1}{100},\; \frac{1}{10000 n}\right)$`,
                  r`$\bar{Y}_n \approx N(100,\; 10000/n)$`,
                  r`$\bar{Y}_n \approx N(0{,}01,\; 0{,}01/n)$`,
                  r`$\bar{Y}_n \approx \text{Exp}(100n)$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Pelo TCL, $\bar{Y}_n$ tem aproximadamente distribuição Normal com média $\mu$ e variância $\sigma^2/n$.`,
                  steps: [
                    r`Com taxa $\lambda = 100$: $\mu = 1/100 = 0{,}01$ e $\sigma^2 = 1/100^2 = 1/10000$.`,
                    r`Dividindo $\sigma^2$ por $n$: $\bar{Y}_n \approx N\left(\frac{1}{100},\; \frac{1}{10000n}\right)$.`
                  ],
                  pitfalls: r`Usar $\mu = 100$ confunde parametrização de taxa com parametrização de escala (média).`,
                  shortcut: r`Padronizou subtraindo a média e dividindo por $\sigma/\sqrt{n}$? O limite pelo TCL é sempre $N(0,1)$!`
                }
              },
              {
                id: 'i1_d3_f2',
                level: 2,
                source: 'Aplicação · Consistência de S por CMT',
                prompt: r`Sabendo que a variância amostral satisfaz $S^2 \stackrel{P}{\to} \sigma^2$ ($\sigma > 0$), qual teorema garante diretamente que $S = \sqrt{S^2} \stackrel{P}{\to} \sigma$?`,
                hints: [
                  r`Olhe para a função $g(x) = \sqrt{x}$ aplicada sobre $S^2$.`
                ],
                options: [
                  r`Teorema Central do Limite.`,
                  r`Teorema do Mapeamento Contínuo (CMT), pois $g(x)=\sqrt{x}$ é contínua em $\sigma^2 > 0$.`,
                  r`Desigualdade de Markov.`,
                  r`Invariância do EMV.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A convergência em probabilidade é preservada por qualquer função contínua no ponto limite.`,
                  steps: [
                    r`Como $\sigma^2 > 0$, a função $g(x) = \sqrt{x}$ é contínua em $x = \sigma^2$.`,
                    r`Pelo CMT, $S^2 \stackrel{P}{\to} \sigma^2 \implies \sqrt{S^2} \stackrel{P}{\to} \sqrt{\sigma^2} = \sigma$.`
                  ],
                  pitfalls: r`Note que $E[S] \neq \sigma$ (raiz quadrada é côncava, logo $S$ é viciado por Jensen!), mas mesmo assim $S$ é consistente por CMT.`,
                  shortcut: r`Cuidado: $S_n$ tem variância $n\sigma^2$ (DP $\sqrt{n}\sigma$); $\bar{Y}_n$ tem variância $\sigma^2/n$ (DP $\sigma/\sqrt{n}$).`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'i1_cx1',
            title: 'Consistência de S² e Normalidade Assintótica de t',
            represents: 'Arquétipo: LGN + CMT + Slutsky para estatística t',
            statement: r`Seja $Y_1, \dots, Y_n$ uma amostra aleatória de uma distribuição qualquer com média $\mu$ e variância $\sigma^2 < \infty$. Mostre que $S^2 = \frac{1}{n-1}\sum_{i=1}^n (Y_i - \bar{Y})^2 \stackrel{P}{\to} \sigma^2$ e justifique por que $t = \frac{\bar{Y}-\mu}{S/\sqrt{n}} \stackrel{D}{\to} N(0,1)$.`,
            checkpoints: [
              {
                id: 'i1_cx1_s1',
                title: 'Etapa 1: Decomposição algébrica de S²',
                prompt: r`Para ligar $S^2$ à Lei dos Grandes Números, como reescrevemos $\sum_{i=1}^n (Y_i - \bar{Y})^2$?`,
                hints: [
                  r`Some e subtraia $\mu$ dentro do quadrado: $(Y_i - \mu) - (\bar{Y} - \mu)$.`,
                  r`Use $\sum (Y_i - \bar{Y})^2 = \sum (Y_i - \mu)^2 - n(\bar{Y} - \mu)^2$.`,
                  r`Divida por $n-1$ e coloque $n$ em evidência.`
                ],
                options: [
                  r`$S^2 = \frac{1}{n}\sum_{i=1}^n (Y_i - \mu)^2 + (\bar{Y} - \mu)^2$`,
                  r`$S^2 = \frac{1}{n-1}\sum_{i=1}^n Y_i^2 - \mu^2$`,
                  r`$S^2 = \frac{n}{n-1}\left[\frac{1}{n}\sum_{i=1}^n (Y_i - \mu)^2 - (\bar{Y} - \mu)^2\right]$`,
                  r`$S^2 = \frac{n-1}{n}\left[\frac{1}{n}\sum Y_i^2 - \bar{Y}^2\right]$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Precisamos isolar médias amostrais (com $1/n$ na frente) para poder aplicar a Lei dos Grandes Números.`,
                  steps: [
                    r`$\sum (Y_i - \mu)^2 = \sum [(Y_i - \bar{Y}) + (\bar{Y} - \mu)]^2 = \sum (Y_i - \bar{Y})^2 + n(\bar{Y} - \mu)^2$ (o termo cruzado zera porque $\sum (Y_i - \bar{Y}) = 0$).`,
                    r`Isolando e dividindo por $n-1$: $S^2 = \frac{n}{n-1}\left[\frac{1}{n}\sum (Y_i-\mu)^2 - (\bar{Y}-\mu)^2\right]$.`
                  ],
                  pitfalls: r`O sinal entre os dois termos dentro do colchete é MENOS, pois a média amostral $\bar{Y}$ minimiza a soma de quadrados (logo $\sum(Y_i-\bar{Y})^2 \le \sum(Y_i-\mu)^2$).`,
                  shortcut: r`Sempre que aparecer $P(|X - \mu| < a)$ com $\mu$ e $\sigma$ dados (sem saber a distribuição), traduza $a = k\sigma$ e aplique Chebyshev!`
                }
              },
              {
                id: 'i1_cx1_s2',
                title: 'Etapa 2: Passar ao limite em probabilidade',
                prompt: r`Aplicando a LGN e o CMT na expressão da Etapa 1, para onde converge cada termo?`,
                hints: [
                  r`$\frac{n}{n-1} \to 1$.`,
                  r`Pela LGN, $\frac{1}{n}\sum (Y_i-\mu)^2 \stackrel{P}{\to} E[(Y_1-\mu)^2] = \sigma^2$.`,
                  r`Como $\bar{Y} \stackrel{P}{\to} \mu$, temos $(\bar{Y}-\mu)^2 \stackrel{P}{\to} 0$.`
                ],
                options: [
                  r`$\sigma^2 - \mu^2$`,
                  r`$0$, pois $\bar{Y} \to \mu$`,
                  r`Converge apenas se $Y_i$ for Normal`,
                  r`$1 \cdot (\sigma^2 - 0) = \sigma^2$, logo $S^2 \stackrel{P}{\to} \sigma^2$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Combinamos a LGN aplicada aos desvios quadráticos $(Y_i-\mu)^2$ com a consistência da própria média $\bar{Y}$.`,
                  steps: [
                    r`$\frac{n}{n-1} \to 1$; $\frac{1}{n}\sum (Y_i-\mu)^2 \stackrel{P}{\to} \sigma^2$; $(\bar{Y}-\mu)^2 \stackrel{P}{\to} 0$.`,
                    r`Logo $S^2 \stackrel{P}{\to} \sigma^2$ para qualquer população com variância finita.`
                  ],
                  pitfalls: r`Não é necessário supor Normalidade para a consistência de $S^2$ — apenas $\text{Var}(Y_1) = \sigma^2 < \infty$.`,
                  shortcut: r`Para $1 - \frac{1}{k^2} = 0{,}96$, pense: $\frac{1}{k^2} = 0{,}04 = \frac{1}{25} \implies k = 5$!`
                }
              },
              {
                id: 'i1_cx1_s3',
                title: 'Etapa 3: Concluir a convergência da estatística t',
                prompt: r`Escrevendo $t = \frac{\bar{Y}-\mu}{S/\sqrt{n}} = \frac{\frac{\bar{Y}-\mu}{\sigma/\sqrt{n}}}{S/\sigma}$, como justificamos $t \stackrel{D}{\to} N(0,1)$?`,
                hints: [
                  r`O numerador vai para $N(0,1)$ pelo TCL.`,
                  r`O denominador $S/\sigma \stackrel{P}{\to} 1$ pelo CMT.`,
                  r`Use o Teorema de Slutsky para a razão.`
                ],
                options: [
                  r`Pelo TCL o numerador vai para $N(0,1)$; pelo CMT $S/\sigma \stackrel{P}{\to} 1$; por Slutsky, $t \stackrel{D}{\to} N(0,1)$.`,
                  r`Porque $t$ tem distribuição $t_{n-1}$ exata para qualquer população e $t_{n-1} \to N(0,1)$.`,
                  r`Apenas pela Lei dos Grandes Números.`,
                  r`Porque $S$ e $\bar{Y}$ são sempre independentes.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Mesmo sem Normalidade na população (onde $t$ não é exata $t_{n-1}$), o TCL + Slutsky garantem a aproximação Normal padrão para $n$ grande.`,
                  steps: [
                    r`$\frac{\bar{Y}-\mu}{\sigma/\sqrt{n}} \stackrel{D}{\to} N(0,1)$ pelo TCL.`,
                    r`$S/\sigma \stackrel{P}{\to} 1$ (consistência de $S$ via CMT).`,
                    r`Pelo Teorema de Slutsky, a razão converge em distribuição para $N(0,1)/1 = N(0,1)$.`
                  ],
                  pitfalls: r`Dizer que $t \sim t_{n-1}$ exatamente sem supor Normalidade é falso (a independência entre $\bar{Y}$ e $S^2$ caracteriza a Normal).`,
                  shortcut: r`Com $n=100$, $\sigma_{\bar{X}} = \sigma/10$: o intervalo fica $10\times$ mais estreito para o mesmo $k$!`
                }
              }
            ]
          },
          {
            id: 'i1_cx2',
            title: 'Diferença de Poissons Padronizada',
            represents: 'Arquétipo: TCL de duas amostras + Slutsky no denominador',
            statement: r`Sejam $X_n \sim \text{Poisson}(n)$ e $Y_m \sim \text{Poisson}(m)$ independentes ($n, m \to \infty$). Mostre que $R = \frac{(X_n - n) - (Y_m - m)}{\sqrt{X_n + Y_m}} \stackrel{D}{\longrightarrow} N(0,1)$.`,
            checkpoints: [
              {
                id: 'i1_cx2_s1',
                title: 'Etapa 1: Normalizar pela variância teórica √(n + m)',
                prompt: r`Como $X_n$ é soma de $n$ Poissons(1) iid e $Y_m$ de $m$ Poissons(1) iid, qual é a distribuição assintótica de $W = \frac{(X_n - n) - (Y_m - m)}{\sqrt{n + m}}$?`,
                hints: [
                  r`Calcule a média e a variância de $(X_n - n) - (Y_m - m)$.`,
                  r`Por independência, $\text{Var}(X_n - Y_m) = \text{Var}(X_n) + \text{Var}(Y_m) = n + m$.`,
                  r`Aplique o TCL.`
                ],
                options: [
                  r`$W \stackrel{D}{\to} N(0, n+m)$`,
                  r`$W \stackrel{D}{\to} N(0,1)$, pois $E[(X_n-n)-(Y_m-m)] = 0$ e a variância é $n + m$`,
                  r`$W \stackrel{P}{\to} 0$`,
                  r`$W \stackrel{D}{\to} N(0, 2)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Trocamos primeiro o denominador aleatório $\sqrt{X_n+Y_m}$ pelo desvio padrão determinístico $\sqrt{n+m}$ para usar o TCL.`,
                  steps: [
                    r`$X_n - Y_m$ tem média $n - m$ e variância $n + m$ (variâncias somam!).`,
                    r`Logo $W = \frac{(X_n - Y_m) - (n - m)}{\sqrt{n+m}} \stackrel{D}{\to} N(0,1)$ quando $n, m \to \infty$.`
                  ],
                  pitfalls: r`Subtrair as variâncias ($n-m$) em vez de somar ($n+m$) é um erro clássico ao lidar com diferença de variáveis independentes.`,
                  shortcut: r`Em $n=400$, $\sqrt{n} = 20$: $p(1-p) \le 0{,}25 \implies EP \le 0{,}5/20 = 0{,}025$!`
                }
              },
              {
                id: 'i1_cx2_s2',
                title: 'Etapa 2: Comportamento da razão no denominador',
                prompt: r`Escrevemos $R = W \cdot \sqrt{\frac{n+m}{X_n + Y_m}}$. Para onde converge $\frac{X_n + Y_m}{n + m}$ quando $n, m \to \infty$?`,
                hints: [
                  r`Note que $X_n + Y_m \sim \text{Poisson}(n + m)$.`,
                  r`Calcule média $= 1$ e variância $= \frac{n+m}{(n+m)^2} = \frac{1}{n+m} \to 0$.`,
                  r`Aplique Chebyshev e o CMT.`
                ],
                options: [
                  r`Converge para $n + m$`,
                  r`Converge para $0$`,
                  r`Converge em probabilidade para $1$ (e pelo CMT, $\sqrt{\frac{n+m}{X_n+Y_m}} \stackrel{P}{\to} 1$)`,
                  r`Converge em distribuição para $\chi^2_1$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Mostramos que a variância da razão vai a zero para concluir convergência em probabilidade para $1$.`,
                  steps: [
                    r`$E\left[\frac{X_n+Y_m}{n+m}\right] = 1$ e $\text{Var}\left(\frac{X_n+Y_m}{n+m}\right) = \frac{1}{n+m} \to 0$.`,
                    r`Por Chebyshev, $\frac{X_n+Y_m}{n+m} \stackrel{P}{\to} 1$; pelo CMT, $\sqrt{\frac{n+m}{X_n+Y_m}} \stackrel{P}{\to} 1$.`
                  ],
                  pitfalls: r`Esquecer de justificar a convergência do denominador aleatório antes de concluir $N(0,1)$ deixa a demonstração incompleta.`,
                  shortcut: r`Use o pior caso conservador ($p=0{,}5$): $n = \left(\frac{z}{2E}\right)^2$, muito rápido com $z \approx 2 \implies n \approx 1/E^2$!`
                }
              },
              {
                id: 'i1_cx2_s3',
                title: 'Etapa 3: Conclusão por Slutsky',
                prompt: r`Juntando $W \stackrel{D}{\to} N(0,1)$ e $\sqrt{\frac{n+m}{X_n+Y_m}} \stackrel{P}{\to} 1$, o que concluímos sobre $R$?`,
                hints: [
                  r`Aplique o Teorema de Slutsky ao produto de uma sequência que vai em $D$ por outra que vai em $P$ para $1$.`,
                  r`Como $E$ é proporcional a $z_{\alpha/2}$, $n$ cresce com o quadrado da razão $(2{,}576/1{,}96)^2$.`],
                options: [
                  r`Por Slutsky, $R \stackrel{P}{\to} 1$`,
                  r`Só vale se $n = m$`,
                  r`A variância final fica $2$`,
                  r`Por Slutsky, $R \stackrel{D}{\to} N(0,1) \cdot 1 = N(0,1)$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`O Teorema de Slutsky permite multiplicar uma variável assintoticamente Normal por um termo que converge em probabilidade para constante.`,
                  steps: [
                    r`<strong>Passo 1 (Fatorar a troca de $1{,}96$ para $2{,}576$):</strong> $n_{99\%} = \left(\frac{2{,}576}{1{,}96}\right)^2 n_{95\%}$.`,
                    r`<strong>Passo 2 (Conta aproximada):</strong> $\frac{2{,}576}{1{,}96} \approx 1{,}314 \implies (1{,}314)^2 \approx 1{,}73$ ($73\%$ a mais de amostra!).`
                  ],
                  pitfalls: r`Note que $R$ não converge em probabilidade para $1$ — o produto converge em <em>distribuição</em> para $N(0,1)$.`,
                  shortcut: r`Passar de $95\%$ para $99\%$ de confiança aumenta $n$ em cerca de $73\%$ ($\approx (2{,}58/1{,}96)^2$).`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // I2 — DISTRIBUIÇÕES AMOSTRAIS (Z, t, χ², F)
      // =========================================================================
      {
        id: 'i2',
        title: 'Distribuições Amostrais (Z, t, χ², F)',
        listRef: 'Distribuições Amostrais',
        description: 'Domine os 5 pilares da inferência, o efeito do tamanho amostral no erro padrão e as 4 pivotais clássicas da Normal.',
        steps: [
          {
            id: 'i2_d1',
            shortTitle: '5 Pilares',
            title: 'Degrau 1 · População, Parâmetro, Estimador, Estimativa e Dist. Amostral',
            concept: {
              body: r`<ul>
                <li><strong>População</strong>: conjunto total de interesse; <strong>Parâmetro</strong>: número fixo e desconhecido da população ($\mu, p, \sigma^2$).</li>
                <li><strong>Estimador</strong>: variável aleatória definida antes da coleta ($\bar{Y}, \hat{p}, S^2$); <strong>Estimativa</strong>: valor numérico obtido numa amostra específica.</li>
                <li><strong>Distribuição Amostral</strong>: distribuição de probabilidade do estimador ao variar todas as amostras possíveis.</li>
              </ul>`,
              intuition: r`Quando listamos todas as amostras possíveis com reposição de uma população pequena e calculamos $\bar{Y}$ em cada uma, a média de todas as médias amostrais $E[\bar{Y}]$ é sempre igual à média populacional $\mu$!`,
              shortcut: r`<strong>Diferenciação instantânea:</strong> apareceu símbolo de variável aleatória ($\bar{Y}, \hat{p}, S^2$)? É <strong>Estimador</strong>. Apareceu número calculado ($0{,}72$; $24{,}5$)? É <strong>Estimativa</strong>.`
            },
            example: {
              title: 'Exemplo Guiado · Identificando os 5 elementos',
              body: r`<p>Numa pesquisa eleitoral com $n=1000$ eleitores, obteve-se $54\%$ de aprovação.</p>
              <p><strong>População:</strong> todos os eleitores; <strong>Parâmetro:</strong> $p$ (real); <strong>Estimador:</strong> $\hat{p} = X/1000$; <strong>Estimativa:</strong> $0{,}54$; <strong>Dist. Amostral:</strong> $\hat{p} \approx N(p, \frac{p(1-p)}{1000})$.</p>`
            },
            fixations: [
              {
                id: 'i2_d1_f1',
                level: 1,
                source: 'Aquecimento · Amostragem com Reposição',
                prompt: r`Ao listar todas as $16$ amostras possíveis de tamanho $n=2$ com reposição de uma população de $4$ elementos com média $\mu$, a média das $16$ médias amostrais $E[\bar{Y}]$ é:`,
                hints: [
                  r`Lembre se a média amostral $\bar{Y}$ é um estimador viciado ou não-viciado de $\mu$.`
                ],
                options: [
                  r`Exatamente igual à média populacional $\mu$`,
                  r`Sempre menor que $\mu$ porque $n=2$ é pequeno`,
                  r`Igual à mediana populacional`,
                  r`Igual a $\mu/2$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A propriedade de não-viesamento da média amostral vale para qualquer tamanho de amostra $n \ge 1$.`,
                  steps: [
                    r`$E[\bar{Y}] = E\left[\frac{Y_1+Y_2}{2}\right] = \frac{1}{2}(E[Y_1]+E[Y_2]) = \frac{1}{2}(\mu+\mu) = \mu$.`
                  ],
                  pitfalls: r`Já para a <em>mediana</em> amostral, a média da distribuição amostral não coincide necessariamente com a mediana populacional.`,
                  shortcut: r`Estimador = fórmula aleatória antes dos dados ($\bar{Y}$); Estimativa = número concreto depois dos dados ($12{,}4$).`
                }
              },
              {
                id: 'i2_d1_f2',
                level: 2,
                source: 'Aplicação · Estudo da Vacina',
                prompt: r`Um fabricante afirma que sua vacina imuniza em $80\%$ dos casos. Sorteamos $25$ indivíduos vacinados e testamos cada um. O que são respectivamente o <strong>parâmetro</strong> e o <strong>estimador</strong>?`,
                hints: [
                  r`Parâmetro é desconhecido na população; estimador é a regra aplicada à amostra antes de observar os dados.`
                ],
                options: [
                  r`Parâmetro: $0{,}80$; Estimador: $25$`,
                  r`Parâmetro: $p$ (proporção real de imunizados na população); Estimador: $\hat{p} = X/25$ (proporção amostral)`,
                  r`Parâmetro: $\hat{p}$; Estimador: $p$`,
                  r`Parâmetro: a amostra de $25$ pessoas; Estimador: o resultado numérico observado`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Separamos o valor populacional desconhecido ($p$) da variável aleatória calculada na amostra ($\hat{p}$).`,
                  steps: [
                    r`<strong>Parâmetro:</strong> $p$ (o valor $0{,}80$ é apenas a afirmação/hipótese do fabricante, que queremos testar).`,
                    r`<strong>Estimador:</strong> $\hat{p} = X/25$ (onde $X \sim \text{Bin}(25, p)$ sob a hipótese do fabricante).`
                  ],
                  pitfalls: r`Confundir $0{,}80$ com o parâmetro (em vez de hipótese sobre $p$) ou confundir estimador com estimativa (o número final).`,
                  shortcut: r`Antes da coleta ($S^2$), é variável aleatória (Estimador); depois da coleta ($s^2=8{,}4$), é um número fixo (Estimativa).`
                }
              }
            ]
          },
          {
            id: 'i2_d2',
            shortTitle: 'Erro Padrão de Ȳ',
            title: 'Degrau 2 · Distribuição da Média Amostral e Erro Padrão',
            concept: {
              body: r`<p>Se $Y \sim N(\mu, \sigma^2)$, então a média de uma amostra aleatória de tamanho $n$ segue exatamente:</p>
              $$\bar{Y} \sim N\left(\mu,\; \frac{\sigma^2}{n}\right), \quad \text{com Erro Padrão } EP(\bar{Y}) = \frac{\sigma}{\sqrt{n}}.$$`,
              intuition: r`$\sigma$ mede o espalhamento de <strong>um indivíduo</strong>; $\sigma/\sqrt{n}$ mede o espalhamento da <strong>média de $n$ indivíduos</strong>. Quanto maior $n$ (ou menor $\sigma$), mais concentrada fica $\bar{Y}$ em torno de $\mu$!`,
              shortcut: r`<strong>Regra do $EP = \sigma/\sqrt{n}$:</strong> ao passar de 1 indivíduo para a média de $n$ indivíduos, o escore $z$ multiplica por $\sqrt{n}$!`
            },
            example: {
              title: 'Exemplo Guiado · Padronizando Ȳₙ Passo a Passo',
              body: r`<p>Numa população com $\mu = 100$ e $\sigma = 20$, sorteamos $n = 25$ indivíduos.</p>
              <p><strong>Passo 1 (Erro padrão da média):</strong> $EP(\bar{Y}) = \frac{\sigma}{\sqrt{n}} = \frac{20}{\sqrt{25}} = \frac{20}{5} = 4$.</p>
              <p><strong>Passo 2 (Escore $z$ para $\bar{Y} = 108$):</strong> $z = \frac{108 - 100}{4} = \frac{8}{4} = 2{,}0$.</p>
              <p><strong>Passo 3 (Comparação com 1 indivíduo):</strong> Para 1 indivíduo ($n=1$), $108$ seria $z = \frac{108-100}{20} = 0{,}4$ (super comum); para $n=25$, $z = 2{,}0$ (cauda de $2{,}28\%$!).</p>`
            },
            fixations: [
              {
                id: 'i2_d2_f1',
                level: 1,
                source: 'Aquecimento · Efeito de n na Concentração',
                prompt: r`Uma variável $Y$ tem $N(100, 10^2)$. Comparando $P(90 < Y < 110)$ (1 indivíduo) com $P(90 < \bar{Y} < 110)$ (média de $n=16$ indivíduos), qual é maior?`,
                hints: [
                  r`Calcule o desvio padrão de $\bar{Y}$: $10/\sqrt{16} = 2{,}5$.`
                ],
                options: [
                  r`São iguais, pois a média continua sendo $100$.`,
                  r`$P(90 < Y < 110)$ é maior.`,
                  r`$P(90 < \bar{Y} < 110)$ é muito maior ($\approx 0{,}9999$ vs $0{,}6827$), pois o erro padrão cai para $2{,}5$.`,
                  r`Não é possível comparar sem saber o tamanho da população.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A média amostral tem variância $n$ vezes menor que a de uma observação individual, concentrando muito mais probabilidade em torno de $100$.`,
                  steps: [
                    r`Para $Y$: $110 - 100 = 10 = 1\sigma \implies P(|Z| < 1) \approx 68{,}27\%$.`,
                    r`Para $\bar{Y}$ ($n=16$): $EP = 10/4 = 2{,}5$, logo $10$ unidades valem $z = 10/2{,}5 = 4$ erros padrões ($P(|Z|<4) \approx 99{,}99\%$).`
                  ],
                  pitfalls: r`Esquecer de dividir $\sigma$ por $\sqrt{n}$ faz parecer que as duas probabilidades são iguais.`,
                  shortcut: r`Erro padrão de $\bar{Y}$ é sempre $\sigma/\sqrt{n}$ (divide por $\sqrt{n}$, não por $n$!).`
                }
              },
              {
                id: 'i2_d2_f2',
                level: 2,
                source: 'Aplicação · Média Improvável no GRE',
                prompt: r`No exame GRE, a pontuação total tem $\mu = 1050$ e $\sigma = 200$. Um grupo de $25$ alunos obteve média $\bar{Y} = 1200$. Por que isso seria um resultado muito incomum se fossem uma amostra aleatória?`,
                hints: [
                  r`Calcule o erro padrão $EP = 200/\sqrt{25}$.`,
                  r`Quantos erros padrões $1200$ está acima de $1050$?`
                ],
                options: [
                  r`Porque $1200$ está acima da pontuação máxima do exame.`,
                  r`Porque para $n=25$ a média amostral deve ser exatamente $1050$.`,
                  r`Porque o desvio padrão de $\bar{Y}$ é $200$.`,
                  r`Porque $EP = \frac{200}{\sqrt{25}} = 40$, logo $\bar{Y}=1200$ está a $z = \frac{1200-1050}{40} = 3{,}75$ desvios padrões acima da média ($p < 0{,}0001$).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Um desvio de $150$ pontos é comum para 1 aluno ($z=0{,}75$), mas extremamente raro para a média de $25$ alunos.`,
                  steps: [
                    r`Erro padrão da média de $25$ alunos: $EP = \frac{200}{\sqrt{25}} = \frac{200}{5} = 40$.`,
                    r`Escore padronizado: $z = \frac{1200 - 1050}{40} = 3{,}75$, cuja probabilidade na cauda é $\approx 0{,}00009$.`
                  ],
                  pitfalls: r`Concluir que $1200$ é normal porque $1200 - 1050 = 150 < 200$ confunde $\sigma$ individual com $EP = \sigma/\sqrt{n}$.`,
                  shortcut: r`Como $\sigma$ é conhecido, a média exata da Normal tem distribuição exata Normal; multiplique $z$ por $\sqrt{n}$ ao sair de $n=1$ para $n=16$!`
                }
              }
            ]
          },
          {
            id: 'i2_d3',
            shortTitle: 'Pivotais t, χ², F',
            title: 'Degrau 3 · Quantidades Pivotais da Normal (t, χ² e F)',
            concept: {
              body: r`<p>Se $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} N(\mu, \sigma^2)$:</p>
              <ul>
                <li><strong>$\sigma$ desconhecido</strong>: $T = \frac{\bar{Y} - \mu}{S / \sqrt{n}} \sim t_{n-1}$ (simétrica em torno de $0$, caudas mais pesadas que $N(0,1)$).</li>
                <li><strong>Variância amostral</strong>: $Q = \frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$ (assimétrica positiva, suporte $> 0$).</li>
                <li><strong>Razão de variâncias (2 amostras indep.)</strong>: $F = \frac{S_A^2/\sigma_A^2}{S_B^2/\sigma_B^2} \sim F_{(n_A-1,\; n_B-1)}$.</li>
              </ul>`,
              intuition: r`Explore o visualizador abaixo: note como a curva $t_\nu$ tem caudas mais altas que $N(0,1)$ quando $\nu$ é pequeno, enquanto $\chi^2$ e $F$ são sempre positivas e assimétricas à direita.`,
              shortcut: r`<strong>Atalho da tabela $t$ vs $Z$:</strong> $\sigma$ conhecido $\to Z$; $\sigma$ desconhecido (usa $S$) $\to t_{n-1}$. E o intervalo $t$ é sempre mais largo que o $Z$!`
            },
            visualizer: { type: 'samplingDist' },
            example: {
              title: 'Exemplo Guiado · IC para μ com σ Desconhecido',
              body: r`<p>Coletamos $n = 16$ observações Normais com $\bar{y} = 42$ e $s = 8$. Como montar o $\text{IC}[\mu; 0{,}95]$?</p>
              <p><strong>Passo 1 (Escolher o quantil):</strong> Como $\sigma$ é desconhecido, usamos $t_{n-1} = t_{15}$. Para $95\%$ ($\alpha=0{,}05$), $t_{15,\, 0{,}975} = 2{,}131$.</p>
              <p><strong>Passo 2 (Erro padrão estimado):</strong> $\frac{s}{\sqrt{n}} = \frac{8}{\sqrt{16}} = \frac{8}{4} = 2$.</p>
              <p><strong>Passo 3 (Margem e intervalo):</strong> $E = 2{,}131 \times 2 = 4{,}262 \implies \text{IC} = 42 \pm 4{,}262 = [37{,}74;\; 46{,}26]$.</p>`
            },
            fixations: [
              {
                id: 'i2_d3_f1',
                level: 1,
                source: 'Aquecimento · Simetria da Distribuição t',
                prompt: r`Para $Y \sim t_{20}$, se $P(-2{,}85 \le Y \le 2{,}85) = 0{,}99$, quanto vale $P(Y > 2{,}85)$?`,
                hints: [
                  r`A distribuição $t$ é simétrica em torno de zero: as duas caudas têm áreas iguais.`
                ],
                options: [
                  r`$0{,}005$`,
                  r`$0{,}01$`,
                  r`$0{,}995$`,
                  r`Não é possível saber porque $t_{20}$ é assimétrica`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Pela simetria da $t_{20}$ em torno de $0$, a probabilidade fora de $[-2{,}85, 2{,}85]$ divide-se ao meio entre as duas caudas.`,
                  steps: [
                    r`<strong>Passo 1 (Identificar os graus de liberdade):</strong> Com $n = 10$ observações, $\nu = n - 1 = 9$.`,
                    r`<strong>Passo 2 (Comparar $t_9$ com $N(0,1)$):</strong> Como a distribuição $t$ tem caudas mais pesadas que a Normal Padrão ($t_9$ tem variância $9/7 > 1$), o quantil $t_{9,\, 0{,}975} \approx 2{,}262$ é maior que $z_{0{,}975} = 1{,}96$.`
                  ],
                  pitfalls: r`Marcar $0{,}01$ esquece de dividir por $2$ (isso só valeria para uma distribuição unilateral ou se o intervalo fosse $(-\infty, 2{,}85]$).`,
                  shortcut: r`Regra visual: $t_\nu$ sempre tem caudas mais gordas que $Z$, logo $t_{\nu,\, 1-\alpha/2} > z_{1-\alpha/2}$ para todo $\nu < \infty$!`
                }
              },
              {
                id: 'i2_d3_f2',
                level: 2,
                source: 'Aplicação · Quantis da Qui-Quadrado e F',
                prompt: r`Sobre as distribuições $\chi^2_{16}$ e $F_{(10,7)}$, qual afirmação está CORRETA?`,
                hints: [
                  r`Verifique o suporte e a simetria de $\chi^2$ e $F$ no visualizador acima.`
                ],
                options: [
                  r`Ambas são simétricas em torno de $1$, logo $P(Y > 1) = 0{,}5$.`,
                  r`Ambas têm suporte $(0, \infty)$ e são assimétricas positivas; portanto, se $P(Y < y_1) = 0{,}025$ e $P(Y > y_2) = 0{,}025$, então $y_1 \neq -y_2$ e os quantis são positivos.`,
                  r`A $\chi^2_{16}$ pode assumir valores negativos quando $S^2 < \sigma^2$.`,
                  r`Na $F_{(10,7)}$, a ordem dos graus de liberdade não importa ($F_{(10,7)} \equiv F_{(7,10)}$).`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Tanto $\chi^2$ quanto $F$ vêm de somas de quadrados positivas, sendo assimétricas à direita.`,
                  steps: [
                    r`Suporte de $\chi^2$ e $F$: $(0, \infty)$ (nunca negativas).`,
                    r`Como não são simétricas, os dois quantis das caudas de $2{,}5\%$ precisam ser lidos separadamente (e na $F$, trocar $(d_1,d_2)$ por $(d_2,d_1)$ inverte a razão: $1/F_{d_1,d_2} \sim F_{d_2,d_1}$).`
                  ],
                  pitfalls: r`Tentar usar $y_1 = -y_2$ (regra da $Z$ e da $t$) em tabelas de $\chi^2$ ou $F$ é um erro clássico.`,
                  shortcut: r`Quando $\sigma$ é desconhecido, você NÃO pode usar $Z$ com $n$ pequeno — o pivotal exato é $\frac{\bar{Y}-\mu}{S/\sqrt{n}} \sim t_{n-1}$.`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'i2_cx1',
            title: 'Pivotal t₂₄ e Qui-quadrado χ²₁₅ com Interpretação',
            represents: 'Arquétipo: Pivotais de média (σ desc.) e variância amostral',
            statement: r`Parte 1 (Produtividade): $n=25$, média populacional $\mu = 10\%$, $\sigma$ desconhecido, desvio padrão amostral $s = 6\%$. Qual a probabilidade de $\bar{Y}$ não diferir de $\mu$ por mais que $5\%$?
            Parte 2 (Gastos): Normal com $\mu = 1000, \sigma = 600$, amostra $n=16$. Qual a probabilidade de $S^2 > 700$?`,
            checkpoints: [
              {
                id: 'i2_cx1_s1',
                title: 'Etapa 1: Parte 1 — Padronizar com t₂₄',
                prompt: r`Na Parte 1, como $\sigma$ é desconhecido e $n=25$ ($gl = 24$), escrevemos $P(|\bar{Y}-\mu| \le 5)$ em termos da estatística $t_{24}$. Qual é a expressão?`,
                hints: [
                  r`Calcule o erro padrão estimado $s/\sqrt{n} = 6/\sqrt{25} = 1{,}2$.`,
                  r`Divida a margem $5$ por $1{,}2$.`,
                  r`Use $gl = n - 1 = 24$.`
                ],
                options: [
                  r`$P(|Z| \le 5/6) \approx 0{,}595$`,
                  r`$P(|t_{25}| \le 5/1{,}2)$`,
                  r`$P\left(|t_{24}| \le \frac{5}{6/\sqrt{25}}\right) = P(|t_{24}| \le 4{,}17) \approx 0{,}9997$`,
                  r`$P(|t_{24}| \le 5/6)$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Com população Normal e $\sigma$ desconhecido, a estatística padronizada usando $s$ segue distribuição $t_{n-1}$.`,
                  steps: [
                    r`Erro padrão estimado: $s/\sqrt{n} = 6/5 = 1{,}2$.`,
                    r`$\left|\frac{\bar{Y}-\mu}{s/\sqrt{n}}\right| \le \frac{5}{1{,}2} \approx 4{,}17$ numa $t_{24}$, dando área $\approx 0{,}9997$.`
                  ],
                  pitfalls: r`Esquecer de dividir $s=6$ por $\sqrt{25}=5$ ou usar $gl=25$ em vez de $24$.`,
                  shortcut: r`Proporção amostral: $\hat{p} = X/n$ (variável aleatória) é o estimador; $x/n$ observado é a estimativa.`
                }
              },
              {
                id: 'i2_cx1_s2',
                title: 'Etapa 2: Parte 2 — Transformar S² > 700 em Qui-quadrado',
                prompt: r`Na Parte 2, $\sigma = 600 \implies \sigma^2 = 360.000$ e $n = 16$ ($gl = 15$). Qual é o corte na $\chi^2_{15}$ para $P(S^2 > 700)$?`,
                hints: [
                  r`Use a pivotal $Q = \frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{15}$.`,
                  r`Substitua $n-1=15$, $S^2=700$ e $\sigma^2 = 600^2 = 360.000$.`
                ],
                options: [
                  r`$P(\chi^2_{15} > 700/600) \approx 0{,}85$`,
                  r`$P(\chi^2_{16} > 0{,}0292)$`,
                  r`$P(\chi^2_{15} > 17{,}5)$`,
                  r`$P\left(\chi^2_{15} > \frac{15 \times 700}{600^2}\right) = P(\chi^2_{15} > 0{,}0292) \approx 1$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Convertemos a desigualdade sobre $S^2$ na quantidade pivotal $(n-1)S^2/\sigma^2 \sim \chi^2_{n-1}$.`,
                  steps: [
                    r`$\sigma^2 = 600^2 = 360.000$.`,
                    r`$\frac{15 \cdot 700}{360000} = \frac{10500}{360000} \approx 0{,}0292$.`,
                    r`Como $0{,}0292$ está muito próximo de zero na $\chi^2_{15}$ (cuja média é $15$), a probabilidade de superar é praticamente $100\%$.`
                  ],
                  pitfalls: r`Usar $\sigma=600$ no lugar de $\sigma^2 = 360.000$ é o erro mais comum nessa questão.`,
                  shortcut: r`No caso Bernoulli, $\sigma^2 = p(1-p)$, logo $EP(\hat{p}) = \sqrt{p(1-p)/n}$!`
                }
              },
              {
                id: 'i2_cx1_s3',
                title: 'Etapa 3: Interpretação correta dos resultados',
                prompt: r`Qual é a interpretação correta para as duas partes?`,
                hints: [
                  r`Lembre que as probabilidades são calculadas assumindo os parâmetros fixos ($\mu=10\%$ na Parte 1; $\sigma^2=360.000$ na Parte 2).`,
                  r`Calcule o escore $z = (\hat{p} - 0{,}80) / EP_0$ para medir quantos erros padrão a amostra ficou longe de $0{,}80$.`],
                options: [
                  r`Na Parte 1, se $\mu=10\%$, é quase certo ($99{,}97\%$) que $\bar{Y}$ fique a no máximo $5\%$ de $\mu$; na Parte 2, como $\sigma^2 = 360.000$, obter $S^2 > 700$ é praticamente garantido.`,
                  r`Na Parte 1, há $99{,}97\%$ de chance de o treinamento funcionar; na Parte 2, a variância é $700$.`,
                  r`Na Parte 1, $\mu$ varia entre $10\%$ e $15\%$.`,
                  r`Na Parte 2, $P(S^2 > 700)$ é baixa porque $16$ é pequeno.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Interpretações frequentistas descrevem o comportamento esperado da amostra condicional ao valor hipotético do parâmetro.`,
                  steps: [
                    r`Na Parte 1, se o aumento real fosse apenas $10\%$, observar $\bar{Y}=15\%$ (desvio de $5\%$) seria raríssimo ($< 0{,}03\%$), sugerindo ganho real.`,
                    r`Na Parte 2, como a variância populacional é $360.000$, uma variância amostral maior que $700$ ocorre praticamente sempre.`
                  ],
                  pitfalls: r`Nunca atribua a probabilidade à hipótese (ex: "99,97% de chance de o treinamento funcionar").`,
                  shortcut: r`Sempre compare $z = (\hat{p}-p_0)/EP_0$: se $|z| > 2$ ou $3$, é altamente improvável sob $p_0$!`
                }
              }
            ]
          },
          {
            id: 'i2_cx2',
            title: 'Diferença de Médias e Razão de Variâncias F',
            represents: 'Arquétipo: Comparação de médias e variâncias em 2 grupos',
            statement: r`Parte 1 (GRE): Grupo A ($\mu_A=580, \sigma_A=90, n_A=36$) e Grupo B ($\mu_B=550, \sigma_B=100, n_B=49$). Qual $P(\bar{Y}_A - \bar{Y}_B > 50)$?
            Parte 2 (Notas): $n_A=15, n_B=20$. Sob $H_0: \sigma_A^2 = \sigma_B^2$, qual $P(S_A^2/S_B^2 \ge 2{,}5)$?`,
            checkpoints: [
              {
                id: 'i2_cx2_s1',
                title: 'Etapa 1: Parte 1 — Média e Erro Padrão de (Ȳ_A - Ȳ_B)',
                prompt: r`Para a diferença $\bar{Y}_A - \bar{Y}_B$ (amostras independentes), quais são a média e o erro padrão?`,
                hints: [
                  r`Médias subtraem: $\mu_A - \mu_B = 580 - 550$.`,
                  r`Variâncias SOMAM mesmo na diferença: $\frac{\sigma_A^2}{n_A} + \frac{\sigma_B^2}{n_B}$.`
                ],
                options: [
                  r`Média $= 30$ e Erro Padrão $= \sqrt{225 - 204{,}08} \approx 4{,}57$`,
                  r`Média $= 30$ e Erro Padrão $= \sqrt{225 + 204{,}08} = \sqrt{429{,}08} \approx 20{,}71$`,
                  r`Média $= 30$ e Erro Padrão $= \frac{90}{36} + \frac{100}{49}$`,
                  r`Média $= 50$ e Erro Padrão $= 20{,}71$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Para variáveis independentes, $\text{Var}(\bar{Y}_A - \bar{Y}_B) = \text{Var}(\bar{Y}_A) + \text{Var}(\bar{Y}_B)$.`,
                  steps: [
                    r`Média: $580 - 550 = 30$.`,
                    r`Variância: $\frac{90^2}{36} + \frac{100^2}{49} = 225 + 204{,}08 = 429{,}08 \implies EP = \sqrt{429{,}08} \approx 20{,}71$.`,
                    r`Logo $Z = \frac{50-30}{20{,}71} \approx 0{,}97 \implies P(Z > 0{,}97) \approx 16{,}6\%$.`
                  ],
                  pitfalls: r`Subtrair as variâncias ou esquecer a raiz quadrada altera totalmente o escore $Z$.`,
                  shortcut: r`Pense na média: $n=25$ aperta a curva em torno de $1050$ ($\sigma/\sqrt{25} = 40$), enquanto $n=1$ tem $\sigma = 200$!`
                }
              },
              {
                id: 'i2_cx2_s2',
                title: 'Etapa 2: Parte 2 — Graus de liberdade da distribuição F',
                prompt: r`Na Parte 2, sob $\sigma_A^2 = \sigma_B^2$, qual distribuição segue a razão $S_A^2 / S_B^2$?`,
                hints: [
                  r`Numerador tem $n_A - 1$ graus de liberdade e denominador tem $n_B - 1$.`,
                  r`Compare $EP$ para $n=1$ ($\sigma=200$) com $EP$ para $n=25$ ($\sigma/\sqrt{25}=40$).`],
                options: [
                  r`$F_{(15,\; 20)}$`,
                  r`$F_{(19,\; 14)}$`,
                  r`$F_{(14,\; 19)}$, e $P(F_{14,19} \ge 2{,}5) \approx 0{,}032$ ($3{,}2\%$)`,
                  r`$\chi^2_{33}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Sob $\sigma_A^2 = \sigma_B^2$, as variâncias populacionais cancelam na razão $F = \frac{S_A^2/\sigma_A^2}{S_B^2/\sigma_B^2}$.`,
                  steps: [
                    r`Graus de liberdade do numerador: $n_A - 1 = 15 - 1 = 14$.`,
                    r`Graus de liberdade do denominador: $n_B - 1 = 20 - 1 = 19$.`,
                    r`Logo $S_A^2/S_B^2 \sim F_{14,19}$, e $P(F_{14,19} \ge 2{,}5) \approx 0{,}032$.`
                  ],
                  pitfalls: r`Inverter os graus de liberdade ($F_{19,14}$) muda os quantis da tabela porque $F$ não é simétrica na ordem dos gl.`,
                  shortcut: r`Média amostral $\bar{Y}$ é $5\times$ mais concentrada para $n=25$ ($\sqrt{25}=5$) do que para $n=1$.`
                }
              },
              {
                id: 'i2_cx2_s3',
                title: 'Etapa 3: Interpretar os dois resultados',
                prompt: r`Comparando a Parte 1 ($p \approx 16{,}6\%$) e a Parte 2 ($p \approx 3{,}2\%$), qual interpretação está correta?`,
                hints: [
                  r`Probabilidades pequenas (como $3{,}2\%$) indicam que o dado observado é raro caso a hipótese assumida seja verdadeira.`,
                  r`Para $n=25$, estar a $\le 10$ pontos da média equivale a $|Z| \le 10/40 = 0{,}25$.`],
                options: [
                  r`Na Parte 1 prova-se que o curso não funciona; na Parte 2 prova-se que $\sigma_A^2 = \sigma_B^2$.`,
                  r`Na Parte 2, $3{,}2\%$ é a probabilidade de $\sigma_A^2 = \sigma_B^2$ ser verdadeira.`,
                  r`Na Parte 1, a diferença é impossível.`,
                  r`Na Parte 1, $16{,}6\%$ é comum (pode ocorrer por acaso amostral). Na Parte 2, $3{,}2\%$ é baixo, dando evidência contra $\sigma_A^2 = \sigma_B^2$.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`O valor-$p$ mede a surpresa dos dados supondo a hipótese verdadeira, nunca a probabilidade de a hipótese ser verdadeira.`,
                  steps: [
                    r`Em 16,6% das amostras, diferenças $> 50$ ocorrem naturalmente mesmo com $\mu_A-\mu_B = 30$.`,
                    r`Já uma razão $S_A^2/S_B^2 \ge 2{,}5$ ocorreria só em $3{,}2\%$ dos casos se $\sigma_A^2 = \sigma_B^2$, apontando variabilidades diferentes.`
                  ],
                  pitfalls: r`Nunca diga "$3{,}2\%$ é a probabilidade de $H_0$ ser verdadeira".`,
                  shortcut: r`Mesmo raciocínio da média: quanto maior $n$, menor a probabilidade de $\bar{Y}$ cair longe de $\mu$!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // I3 — INTERVALOS DE CONFIANÇA E TAMANHO AMOSTRAL
      // =========================================================================
      {
        id: 'i3',
        title: 'Intervalos de Confiança e Tamanho Amostral',
        listRef: 'Intervalos de Confiança',
        description: 'Construa e interprete ICs para média, proporção e variância, e dimensione amostras n para uma margem de erro desejada.',
        steps: [
          {
            id: 'i3_d1',
            shortTitle: 'Estrutura e Interpretação',
            title: 'Degrau 1 · Estrutura do IC e Interpretação Frequentista Correta',
            concept: {
              body: r`<p>Um Intervalo de Confiança bilateral para a média tem a forma $\text{Estimativa Pontual} \pm \text{Margem de Erro}$:</p>
              $$\bar{Y} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}} \quad (\sigma \text{ conhecido}) \qquad \text{ou} \qquad \bar{Y} \pm t_{n-1,\, 1-\alpha/2}\frac{S}{\sqrt{n}} \quad (\sigma \text{ desconhecido}).$$`,
              warning: r`O parâmetro $\mu$ é <strong>fixo</strong> (não tem probabilidade!). A confiança de $95\%$ refere-se à frequência com que o <em>método</em> gera intervalos que capturam $\mu$ em amostras repetidas.`,
              shortcut: r`<strong>Normalidade + $\sigma$ desconhecido:</strong> para média, $t_{n-1}$; para variância de 1 grupo, $\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$ (nunca $Z$ nem $t$!).`
            },
            example: {
              title: 'Exemplo Guiado · IC para σ² com χ²_{n-1}',
              body: r`<p>Numa amostra Normal de $n = 11$ peças com variância amostral $s^2 = 9$, queremos o $\text{IC}[\sigma^2; 0{,}95]$.</p>
              <p><strong>Passo 1 (Graus de liberdade e numerador):</strong> $\nu = n - 1 = 10$ e $(n-1)s^2 = 10 \times 9 = 90$.</p>
              <p><strong>Passo 2 (Quantis assimétricos da $\chi^2_{10}$):</strong> $\chi^2_{10,\, 0{,}025} = 3{,}247$ e $\chi^2_{10,\, 0{,}975} = 20{,}483$.</p>
              <p><strong>Passo 3 (Inverter a fração — atenção à troca dos lados!):</strong> $\text{IC}[\sigma^2; 0{,}95] = \left[\frac{90}{20{,}483};\; \frac{90}{3{,}247}\right] = [4{,}39;\; 27{,}72]$.</p>`
            },
            fixations: [
              {
                id: 'i3_d1_f1',
                level: 1,
                source: 'Aquecimento · Margem de Erro',
                prompt: r`Para $\bar{x} = 50$, $\sigma = 12$, $n = 36$ e confiança $95\%$ ($z = 1{,}96$), qual é o valor da margem de erro $E$?`,
                hints: [
                  r`Calcule $E = z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$.`
                ],
                options: [
                  r`$E = 3{,}92$`,
                  r`$E = 23{,}52$`,
                  r`$E = 0{,}65$`,
                  r`$E = 1{,}96$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A margem de erro é o produto do quantil crítico pelo erro padrão $\sigma/\sqrt{n}$.`,
                  steps: [
                    r`Erro padrão: $\frac{12}{\sqrt{36}} = \frac{12}{6} = 2$.`,
                    r`$E = 1{,}96 \times 2 = 3{,}92$.`
                  ],
                  pitfalls: r`Esquecer de tirar a raiz quadrada de $n$ (dividir por $36$ em vez de $6$) daria $0{,}65$.`,
                  shortcut: r`Para $\sigma^2$ de população Normal, o pivotal é sempre $\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$ (nunca $n S^2$ quando $S^2$ usa $n-1$!).`
                }
              },
              {
                id: 'i3_d1_f2',
                level: 2,
                source: 'Aplicação · Interpretação de IC',
                prompt: r`Como devemos interpretar corretamente a expressão $\text{IC}[\mu; 0{,}95] = [21{,}5;\; 32{,}5]$?`,
                hints: [
                  r`Lembre quem é aleatório no método de intervalos de confiança: $\mu$ ou os limites do intervalo?`
                ],
                options: [
                  r`A probabilidade de $\mu$ variar entre $21{,}5$ e $32{,}5$ é de $95\%$.`,
                  r`Temos $95\%$ de confiança de que o intervalo $[21{,}5;\; 32{,}5]$ contenha a verdadeira média populacional $\mu$ (o método acerta em $95\%$ das amostras).`,
                  r`$95\%$ dos indivíduos da população têm valores entre $21{,}5$ e $32{,}5$.`,
                  r`A média amostral $\bar{Y}$ tem $95\%$ de chance de cair nesse intervalo.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Na estatística clássica (frequentista), $\mu$ é uma constante fixa; a aleatoriedade está no processo de amostragem que gera o intervalo.`,
                  steps: [
                    r`Antes de coletar a amostra, $P(\bar{Y}-E \le \mu \le \bar{Y}+E) = 0{,}95$.`,
                    r`Depois de substituir os números ($[21{,}5; 32{,}5]$), $\mu$ ou está dentro ou fora — dizemos que há $95\%$ de confiança no procedimento.`
                  ],
                  pitfalls: r`Dizer que "$95\%$ dos indivíduos estão no intervalo" confunde intervalo de confiança para a média com intervalo de predição/percentis da população.`,
                  shortcut: r`No IC para $\sigma^2$, os limites usam $\chi^2_{n-1,\, 1-\alpha/2}$ embaixo do limite INFERIOR e $\chi^2_{n-1,\, \alpha/2}$ embaixo do limite SUPERIOR!`
                }
              }
            ]
          },
          {
            id: 'i3_d2',
            shortTitle: 'Amplitude e n',
            title: 'Degrau 2 · Efeito de n e Confiança na Amplitude do IC',
            concept: {
              body: r`<p>A amplitude do IC é $2E = 2 z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$:</p>
              <ul>
                <li>Aumentar $n$ <strong>estreita</strong> o intervalo (mais precisão, na razão $1/\sqrt{n}$).</li>
                <li>Aumentar a confiança ($90\% \to 95\% \to 99\%$) aumenta $z_{\alpha/2}$ e <strong>alarga</strong> o intervalo.</li>
              </ul>
              <p>Para garantir margem máxima $E$: $n = \left\lceil \left(\frac{z_{\alpha/2}\sigma}{E}\right)^2 \right\rceil$.</p>`,
              intuition: r`Use o simulador abaixo para ver na prática como dobrar a precisão (cortar $E$ pela metade) exige quadruplicar o tamanho amostral $n$!`,
              shortcut: r`<strong>Normalidade + $\sigma$ desconhecido:</strong> para média, $t_{n-1}$; para variância de 1 grupo, $\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$ (nunca $Z$ nem $t$!).`
            },
            visualizer: { type: 'ci' },
            example: {
              title: 'Exemplo Guiado · Comparando Duas Variâncias via F',
              body: r`<p>Duas amostras Normais independentes têm $n_A = 15$ ($s_A^2 = 25$) e $n_B = 20$ ($s_B^2 = 10$).</p>
              <p><strong>Passo 1 (Graus de liberdade):</strong> $d_1 = n_A - 1 = 14$ (numerador) e $d_2 = n_B - 1 = 19$ (denominador).</p>
              <p><strong>Passo 2 (Estatística observada sob $\sigma_A^2 = \sigma_B^2$):</strong> $f_{\text{obs}} = \frac{s_A^2}{s_B^2} = \frac{25}{10} = 2{,}50$.</p>
              <p><strong>Passo 3 (Avaliar raridade):</strong> $P(F_{14, 19} \ge 2{,}50) \approx 0{,}032$ ($3{,}2\%$): resultado improvável sob $\sigma_A^2 = \sigma_B^2$!</p>`
            },
            fixations: [
              {
                id: 'i3_d2_f1',
                level: 1,
                source: 'Aquecimento · Regra da Raiz em n',
                prompt: r`Mantendo $\sigma$ e o nível de confiança constantes, se quisermos reduzir a amplitude do IC para $1/3$ da atual, o tamanho amostral $n$ deve ser multiplicado por:`,
                hints: [
                  r`Como $E \propto 1/\sqrt{n}$, para dividir $E$ por $3$, por quanto $\sqrt{n}$ precisa ser multiplicado?`
                ],
                options: [
                  r`$3$`,
                  r`$\sqrt{3}$`,
                  r`$9$`,
                  r`$6$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`O erro padrão cai com $\sqrt{n}$, logo $n$ cresce com o quadrado do ganho de precisão.`,
                  steps: [
                    r`<strong>Passo 1 (Identificar a razão):</strong> Sob a hipótese $H_0: \sigma_A^2 = \sigma_B^2$, as variâncias populacionais se cancelam em $\frac{S_A^2/\sigma_A^2}{S_B^2/\sigma_B^2} = \frac{S_A^2}{S_B^2}$.`,
                    r`<strong>Passo 2 (Graus de liberdade):</strong> O numerador tem $n_A - 1 = 14$ gl e o denominador tem $n_B - 1 = 19$ gl, logo $\frac{S_A^2}{S_B^2} \sim F_{(14,\; 19)}$.`
                  ],
                  pitfalls: r`Responder $3$ esquece que $n$ está dentro da raiz quadrada.`,
                  shortcut: r`Ordem dos graus de liberdade na $F$: $(\text{gl do numerador},\; \text{gl do denominador}) = (n_A-1,\; n_B-1)$!`
                }
              },
              {
                id: 'i3_d2_f2',
                level: 2,
                source: 'Aplicação · Comparando Amplitudes',
                prompt: r`Comparando três ICs para $\bar{x}=170, \sigma=15$: (a) $95\%, n=10$; (b) $95\%, n=50$; (c) $90\%, n=100$. Qual tem a MENOR amplitude e por quê?`,
                hints: [
                  r`Compare $z/\sqrt{n}$ nos três cenários: menor $z$ e maior $n$ dão o intervalo mais estreito.`
                ],
                options: [
                  r`O caso (a), porque $n$ é menor.`,
                  r`O caso (b), porque $95\%$ é mais preciso que $90\%$.`,
                  r`Todos têm a mesma amplitude porque $\bar{x}=170$ e $\sigma=15$ não mudam.`,
                  r`O caso (c) ($90\%, n=100$), pois combina o maior $n$ com o menor valor crítico ($z = 1{,}645$).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`A amplitude depende diretamente de $z_{\alpha/2}/\sqrt{n}$.`,
                  steps: [
                    r`(a) $1{,}96 \cdot 15/\sqrt{10} \approx 9{,}30$; (b) $1{,}96 \cdot 15/\sqrt{50} \approx 4{,}16$; (c) $1{,}645 \cdot 15/10 \approx 2{,}47$.`,
                    r`Portanto o caso (c) produz o intervalo mais estreito: $170 \pm 2{,}47$.`
                  ],
                  pitfalls: r`Confundir "maior confiança ($95\%$)" com "menor amplitude (mais estreito)": aumentar confiança na verdade alarga o IC!`,
                  shortcut: r`Em $\chi^2$ e $F$, um quantil pequeno demais ou grande demais na cauda indica incompatibilidade dos dados com $\sigma_A^2 = \sigma_B^2$ — nunca probabilidade da hipótese!`
                }
              }
            ]
          },
          {
            id: 'i3_d3',
            shortTitle: 'Proporção e Variância',
            title: 'Degrau 3 · IC para Proporção e IC para Variância (χ²)',
            concept: {
              body: r`<ul>
                <li><strong>Proporção $p$ ($n$ grande)</strong>: $\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$ (abordagem <em>otimista</em> usa $\hat{p}$; <em>conservadora</em> usa o máximo $\hat{p}(1-\hat{p}) \le 1/4$).</li>
                <li><strong>Variância $\sigma^2$ (Normal)</strong>:
                  $$\text{IC}(\sigma^2; 1-\alpha) = \left[\frac{(n-1)S^2}{\chi^2_{n-1,\, 1-\alpha/2}};\quad \frac{(n-1)S^2}{\chi^2_{n-1,\, \alpha/2}}\right].$$</li>
              </ul>`,
              warning: r`No IC para $\sigma^2$, os quantis da $\chi^2$ vão <strong>invertidos</strong>: o MAIOR quantil fica no denominador do limite INFERIOR!`,
              shortcut: r`<strong>Quando falta Normalidade mas $n$ é grande ($\ge 30$):</strong> TCL garante normalidade de $\bar{Y}$, e <strong>Slutsky</strong> autoriza trocar $\sigma$ por $S$ mantendo $Z \approx N(0,1)$!`
            },
            example: {
              title: 'Exemplo Guiado · Slutsky em Ação no IC Assintótico',
              body: r`<p>Numa pesquisa não-Normal com $n = 100$, observamos $\bar{y} = 18$ e $s = 5$.</p>
              <p><strong>Passo 1 (TCL):</strong> Como $n=100$ é grande, $\frac{\bar{Y} - \mu}{\sigma/\sqrt{100}} \stackrel{d}{\to} N(0,1)$.</p>
              <p><strong>Passo 2 (Slutsky):</strong> Como $S \stackrel{P}{\to} \sigma$, o Teorema de Slutsky permite trocar $\sigma$ por $S$ mantendo o limite $N(0,1)$: $\frac{\bar{Y}-\mu}{S/\sqrt{n}} \stackrel{d}{\to} N(0,1)$.</p>
              <p><strong>Passo 3 (IC $95\%$):</strong> $18 \pm 1{,}96\cdot\frac{5}{10} = 18 \pm 0{,}98 = [17{,}02;\; 18{,}98]$.</p>`
            },
            fixations: [
              {
                id: 'i3_d3_f1',
                level: 1,
                source: 'Aquecimento · Posição dos Quantis na χ²',
                prompt: r`Ao construir o IC $95\%$ para $\sigma^2$ usando $(n-1)s^2 = 100$ e os quantis $\chi^2_{10, 0{,}025} = 3{,}247$ e $\chi^2_{10, 0{,}975} = 20{,}483$, qual é o limite INFERIOR do intervalo?`,
                hints: [
                  r`Para o menor quociente $100/\chi^2$, devemos dividir pelo MAIOR quantil ou pelo MENOR quantil?`
                ],
                options: [
                  r`$100 / 20{,}483 \approx 4{,}88$`,
                  r`$100 / 3{,}247 \approx 30{,}80$`,
                  r`$100 \times 3{,}247$`,
                  r`$100 - 20{,}483$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Como $\chi^2$ está no denominador, dividir pelo maior número gera o menor resultado (limite inferior).`,
                  steps: [
                    r`Partindo de $P\left(\chi^2_{0{,}025} \le \frac{(n-1)S^2}{\sigma^2} \le \chi^2_{0{,}975}\right) = 0{,}95$, ao inverter todas as frações, as desigualdades invertem de sentido:`,
                    r`$\frac{100}{20{,}483} \le \sigma^2 \le \frac{100}{3{,}247} \implies [4{,}88;\; 30{,}80]$.`
                  ],
                  pitfalls: r`Colocar $3{,}247$ no limite inferior daria um intervalo impossível $[30{,}80;\; 4{,}88]$.`,
                  shortcut: r`TCL garante convergência de $\frac{\bar{Y}-\mu}{\sigma/\sqrt{n}}$; <strong>Slutsky</strong> garante que trocar $\sigma$ por $S \stackrel{P}{\to} \sigma$ preserva o limite $N(0,1)$!`
                }
              },
              {
                id: 'i3_d3_f2',
                level: 2,
                source: 'Aplicação · IC Otimista para Proporção',
                prompt: r`Uma amostra aleatória de $625$ pessoas revela que $70\%$ delas preferem a marca A. Qual é o IC otimista de $90\%$ ($z = 1{,}645$) para a proporção populacional $p$?`,
                hints: [
                  r`Use $\hat{p} = 0{,}70$ e $1-\hat{p} = 0{,}30$ no erro padrão.`,
                  r`Note que $\sqrt{625} = 25$.`
                ],
                options: [
                  r`$0{,}70 \pm 1{,}645\sqrt{\frac{0{,}5 \cdot 0{,}5}{625}} \approx [0{,}667;\; 0{,}733]$`,
                  r`$0{,}70 \pm 1{,}645\sqrt{\frac{0{,}70 \cdot 0{,}30}{625}} \approx [0{,}670;\; 0{,}730]$`,
                  r`$0{,}70 \pm 1{,}96\sqrt{\frac{0{,}21}{625}} \approx [0{,}664;\; 0{,}736]$`,
                  r`$0{,}70 \pm 1{,}645\cdot \frac{0{,}21}{625}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`O método otimista substitui $p(1-p)$ por $\hat{p}(1-\hat{p})$ no erro padrão assintótico.`,
                  steps: [
                    r`$\hat{p}(1-\hat{p}) = 0{,}70 \times 0{,}30 = 0{,}21$.`,
                    r`$EP = \frac{\sqrt{0{,}21}}{25} \approx 0{,}01833$.`,
                    r`Margem $E = 1{,}645 \times 0{,}01833 \approx 0{,}030 \implies [0{,}670;\; 0{,}730]$.`
                  ],
                  pitfalls: r`Usar $0{,}5\cdot 0{,}5$ é o método <em>conservador</em>; usar $z=1{,}96$ seria para $95\%$ em vez de $90\%$.`,
                  shortcut: r`Sem Normalidade e com $n$ pequeno ($n < 30$), nem $t_{n-1}$ nem $N(0,1)$ são exatos (só assintóticos para $n$ grande!).`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'i3_cx1',
            title: 'IC 99%, Cálculo de n e IC para Variância',
            represents: 'Arquétipo: Construção de ICs e dimensionamento amostral',
            statement: r`Parte 1 (Válvulas): De $50.000$ válvulas, tira-se $n=400$, com $\bar{x}=800$ h e $s=100$ h. Calcule o IC $99\%$ ($z=2{,}576$) e o $n$ para $95\%$ ($z=1{,}96$) com margem $E = 7{,}84$.
            Parte 2 (Alimentação): Amostra de $n=25$ famílias com $s^2 = 16.000$. Calcule o IC $95\%$ para $\sigma^2$ ($\chi^2_{24, 0{,}025} = 12{,}401$ e $\chi^2_{24, 0{,}975} = 39{,}364$).`,
            checkpoints: [
              {
                id: 'i3_cx1_s1',
                title: 'Etapa 1: Parte 1 — IC 99% para vida média',
                prompt: r`Com $n=400$, $\bar{x}=800$, $s=100$ e $z_{0{,}005}=2{,}576$, qual é o IC $99\%$?`,
                hints: [
                  r`Calcule $EP = 100/\sqrt{400} = 5$.`,
                  r`Multiplique $5$ por $2{,}576$.`
                ],
                options: [
                  r`$800 \pm 1{,}96 \cdot 5 = [790{,}20;\; 809{,}80]$`,
                  r`$800 \pm 2{,}576 \cdot 100 = [542{,}4;\; 1057{,}6]$`,
                  r`$800 \pm 2{,}576 \cdot 5 = [787{,}12;\; 812{,}88]$`,
                  r`$800 \pm 2{,}576 / 20$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Como $n=400$ é grande (e $n/N = 400/50000 = 0{,}008 < 0{,}05$), usamos a aproximação Normal sem correção finita.`,
                  steps: [
                    r`<strong>Passo 1 (Calcular $\bar{y}$):</strong> $\sum y_i = 10 + 12 + 14 + 16 + 18 = 70 \implies \bar{y} = \frac{70}{5} = 14$.`,
                    r`<strong>Passo 2 (Desvios ao quadrado):</strong> $(10-14)^2 + (12-14)^2 + (14-14)^2 + (16-14)^2 + (18-14)^2 = 16 + 4 + 0 + 4 + 16 = 40$.`,
                    r`<strong>Passo 3 (Dividir por $n-1 = 4$):</strong> $s^2 = \frac{40}{5-1} = \frac{40}{4} = 10$.`
                  ],
                  pitfalls: r`Esquecer de dividir $s=100$ por $\sqrt{400}=20$ alargaria o intervalo em 20 vezes.`,
                  shortcut: r`Sequência em PA com passo $d=2$ e $n=5$ ($10,12,14,16,18$): desvios são $\pm 4, \pm 2, 0 \implies$ soma dos quadrados $= 2(16+4) = 40$, dividido por $4$ dá $10$!`
                }
              },
              {
                id: 'i3_cx1_s2',
                title: 'Etapa 2: Parte 1 — Tamanho amostral n',
                prompt: r`Para ter confiança $95\%$ ($z=1{,}96$) na estimativa $800 \pm 7{,}84$ (com $\sigma \approx 100$), qual deve ser $n$?`,
                hints: [
                  r`Iguale $1{,}96 \cdot \frac{100}{\sqrt{n}} = 7{,}84$.`,
                  r`Note que $196 / 7{,}84 = 25$.`,
                  r`Eleve $25$ ao quadrado.`
                ],
                options: [
                  r`$n = 400$ válvulas`,
                  r`$n = 100$ válvulas`,
                  r`$n = 25$ válvulas`,
                  r`$n = 25^2 = 625$ válvulas`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Isolamos $n$ na fórmula da margem de erro $E = z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$.`,
                  steps: [
                    r`<strong>Passo 1 (Numerador $(n-1)s^2$):</strong> $(5 - 1) \times 10 = 40$.`,
                    r`<strong>Passo 2 (Inverter na $\chi^2_4$):</strong> Limite inferior = $\frac{40}{\chi^2_{4,\, 0{,}975}} = \frac{40}{11{,}14} \approx 3{,}59$; Limite superior = $\frac{40}{\chi^2_{4,\, 0{,}025}} = \frac{40}{0{,}484} \approx 82{,}64$.`
                  ],
                  pitfalls: r`Parar em $\sqrt{n} = 25$ sem elevar ao quadrado é o erro mais comum.`,
                  shortcut: r`O quantil MAIOR ($11{,}14$) vai sempre no denominador da ESQUERDA (dá o menor número!), e o quantil MENOR ($0{,}484$) vai na DIREITA!`
                }
              },
              {
                id: 'i3_cx1_s3',
                title: 'Etapa 3: Parte 2 — IC 95% para variância populacional σ²',
                prompt: r`Com $n=25$ ($n-1=24$), $s^2=16.000$, $\chi^2_{24, 0{,}025}=12{,}401$ e $\chi^2_{24, 0{,}975}=39{,}364$, qual é o IC $95\%$ para $\sigma^2$?`,
                hints: [
                  r`Calcule o numerador $(n-1)s^2 = 24 \times 16.000 = 384.000$.`,
                  r`Divida $384.000$ pelo quantil MAIOR ($39{,}364$) para o limite inferior e pelo MENOR ($12{,}401$) para o superior.`
                ],
                options: [
                  r`$[9.755{,}1;\; 30.965{,}2]$ (assimétrico em torno de $16.000$)`,
                  r`$[12.401;\; 39.364]$`,
                  r`$[16.000 \pm 1{,}96 \cdot 24]$`,
                  r`$[30.965{,}2;\; 9.755{,}1]$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A pivotal $(n-1)S^2/\sigma^2 \sim \chi^2_{n-1}$ gera um intervalo assimétrico por causa da assimetria da Qui-quadrado.`,
                  steps: [
                    r`<strong>Passo 1 (IC para $\sigma$):</strong> Como $x \mapsto \sqrt{x}$ é estritamente crescente para $x > 0$, aplicamos raiz quadrada nos dois extremos do IC de $\sigma^2$.`,
                    r`<strong>Passo 2 (Contas):</strong> $\sqrt{3{,}59} \approx 1{,}89$ e $\sqrt{82{,}64} \approx 9{,}09$.`,
                    r`<strong>Passo 3 (Simetria):</strong> Note que $\hat{\sigma} = \sqrt{10} \approx 3{,}16$ NÃO é o ponto médio de $[1{,}89;\; 9{,}09]$, pois a $\chi^2_4$ é assimétrica à direita.`
                  ],
                  pitfalls: r`Não usar $n=25$ no numerador em vez de $n-1=24$, nem trocar a ordem dos quantis.`,
                  shortcut: r`IC para desvio padrão $\sigma$ = raiz quadrada direta dos extremos do IC de $\sigma^2$ (nunca some $\pm$ simétrico!).`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // I4 — PROPRIEDADES DE ESTIMADORES E MÉTODO DOS MOMENTOS
      // =========================================================================
      {
        id: 'i4',
        title: 'Propriedades de Estimadores e Método dos Momentos',
        listRef: 'Estimadores e Momentos',
        description: 'Avalie Viés, Variância, EQM, consistência e derive estimadores pelo Método dos Momentos (1º e 2º momentos).',
        steps: [
          {
            id: 'i4_d1',
            shortTitle: 'Viés e EQM',
            title: 'Degrau 1 · Viés, Variância e Erro Quadrático Médio (EQM)',
            concept: {
              body: r`<ul>
                <li><strong>Viés</strong>: $B(\hat{\theta}) = E[\hat{\theta}] - \theta$. Se $B(\hat{\theta}) = 0$, $\hat{\theta}$ é <strong>não-viciado</strong>.</li>
                <li><strong>Erro Quadrático Médio (EQM)</strong>: mede o erro total médio quadrático e se decompõe em:
                  $$\text{EQM}(\hat{\theta}) = E\big[(\hat{\theta} - \theta)^2\big] = \text{Var}(\hat{\theta}) + [B(\hat{\theta})]^2.$$</li>
              </ul>`,
              intuition: r`Um estimador com um pequeno viés pode ter variância tão menor que acaba tendo <strong>menor EQM</strong> que um estimador não-viciado!`,
              shortcut: r`<strong>Quando falta Normalidade mas $n$ é grande ($\ge 30$):</strong> TCL garante normalidade de $\bar{Y}$, e <strong>Slutsky</strong> autoriza trocar $\sigma$ por $S$ mantendo $Z \approx N(0,1)$!`
            },
            example: {
              title: 'Exemplo Guiado · Condição de não-viesamento em soma ponderada',
              body: r`<p>Para $\hat{\mu} = \sum_{i=1}^n a_i Y_i$ (onde $E[Y_i] = \mu$), temos $E[\hat{\mu}] = \left(\sum_{i=1}^n a_i\right)\mu$.</p>
              <p>Logo $\hat{\mu}$ é não-viciado para $\mu$ para todo $\mu$ se e somente se $\sum_{i=1}^n a_i = 1$.</p>`
            },
            fixations: [
              {
                id: 'i4_d1_f1',
                level: 1,
                source: 'Aquecimento · Viés e Soma dos Pesos',
                prompt: r`Para $Y_1, \dots, Y_n$ com mesma média $\mu$, qual condição sobre os pesos $a_1, \dots, a_n$ garante que $T = \sum_{i=1}^n a_i Y_i$ seja não-viciado para $\mu$?`,
                hints: [
                  r`Calcule $E[T]$ pela linearidade e iguale a $\mu$.`
                ],
                options: [
                  r`$\sum_{i=1}^n a_i^2 = 1$`,
                  r`$\sum_{i=1}^n a_i = 1$`,
                  r`$a_i = 1/n$ para todo $i$ obrigatoriamente`,
                  r`$\sum_{i=1}^n a_i = 0$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Pela linearidade da esperança, basta exigir $E[T] = \mu$ identicamente em $\mu$.`,
                  steps: [
                    r`$E[T] = \sum_{i=1}^n a_i E[Y_i] = \mu \sum_{i=1}^n a_i$.`,
                    r`Igualando a $\mu$, obtemos $\sum_{i=1}^n a_i = 1$ (note que $a_i = 1/n$ é apenas o caso particular de variância mínima!).`
                  ],
                  pitfalls: r`Achar que só a média aritmética ($a_i = 1/n$) é não-viciada: qualquer combinação convexa/afim com soma $1$ é não-viciada.`,
                  shortcut: r`Verifique $E[\hat{\theta}] = \theta$: na combinação $\sum c_i Y_i$ para média $\mu$, basta checar se $\sum c_i = 1$!`
                }
              },
              {
                id: 'i4_d1_f2',
                level: 2,
                source: 'Aplicação · Trade-off no EQM',
                prompt: r`Para $Y \sim \text{Bin}(n, p)$, comparamos $T_1 = Y/n$ e $T_2 = (Y+1)/(n+2)$. Qual tem menor EQM perto de $p = 1/2$?`,
                hints: [
                  r`$\text{EQM}(T_1) = \frac{p(1-p)}{n}$.`,
                  r`Avalie ambos em $p = 1/2$: $\text{EQM}(T_1) = \frac{1}{4n}$ vs $\text{EQM}(T_2) = \frac{n}{4(n+2)^2}$.`
                ],
                options: [
                  r`$T_1$ é sempre melhor para todo $p \in (0,1)$ porque é não-viciado`,
                  r`$T_2$ é sempre melhor para todo $p \in (0,1)$`,
                  r`$T_2$ tem menor EQM perto de $p = 1/2$, embora seja viciado (nenhum domina em todo $[0,1]$)`,
                  r`Ambos têm exatamente o mesmo EQM`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Um estimador viciado como $T_2$ (que encolhe para $1/2$) pode bater o não-viciado $T_1$ no EQM onde o viés é pequeno.`,
                  steps: [
                    r`Em $p=1/2$, $E[T_2] = \frac{n/2 + 1}{n+2} = \frac{1}{2}$ (viés nulo exatamente em $1/2$!) e $\text{Var}(T_2) = \frac{n/4}{(n+2)^2} < \frac{1}{4n}$.`,
                    r`Perto de $p=0$ ou $p=1$, o viés de $T_2$ cresce e $T_1$ passa a ter menor EQM.`
                  ],
                  pitfalls: r`Acreditar no mito de que "estimador não-viciado sempre tem menor EQM".`,
                  shortcut: r`Decomposição fundamental: $\text{EQM}(\hat{\theta}) = \text{Var}(\hat{\theta}) + \big[\text{Viés}(\hat{\theta})\big]^2$!`
                }
              }
            ]
          },
          {
            id: 'i4_d2',
            shortTitle: 'Consistência',
            title: 'Degrau 2 · Consistência em Média Quadrática e em Probabilidade',
            concept: {
              body: r`<p>Um estimador $\hat{\theta}_n$ é <strong>consistente em média quadrática (MQ)</strong> se $\lim_{n\to\infty}\text{EQM}(\hat{\theta}_n) = 0$ (ou seja, $\text{Var}(\hat{\theta}_n) \to 0$ e $B(\hat{\theta}_n) \to 0$).</p>
              <p>Pela desigualdade de Markov aplicada a $(\hat{\theta}_n - \theta)^2$, <strong>Consistência MQ $\implies$ Consistência em Probabilidade ($\hat{\theta}_n \stackrel{P}{\to} \theta$)</strong>!</p>`,
              warning: r`Não-viesamento (propriedade para $n$ fixo) e consistência (propriedade quando $n \to \infty$) são conceitos independentes: um estimador pode ser não-viciado e NÃO consistente!`,
              shortcut: r`<strong>Consistência em Média Quadrática em 1 olho:</strong> cheque duas coisas quando $n \to \infty$: (1) $\text{Viés} \to 0$ e (2) $\text{Var} \to 0$. Se uma delas falhar (ex: $(Y_1+Y_2)/2$), NÃO é consistente!`
            },
            example: {
              title: 'Exemplo Guiado · p̂ na Bernoulli',
              body: r`<p>Para $Y_i \stackrel{\text{iid}}{\sim} \text{Ber}(p)$, $\hat{p} = \bar{Y}$ tem $E[\hat{p}] = p$ (viés $0$) e $\text{EQM}(\hat{p}) = \text{Var}(\hat{p}) = \frac{p(1-p)}{n} \to 0$.</p>
              <p>Logo $\hat{p}$ é consistente em MQ e consistente em probabilidade.</p>`
            },
            fixations: [
              {
                id: 'i4_d2_f1',
                level: 1,
                source: 'Aquecimento · Condição de Consistência MQ',
                prompt: r`Para que uma sequência de estimadores $\hat{\theta}_n$ seja consistente em média quadrática, o que deve acontecer quando $n \to \infty$?`,
                hints: [
                  r`Olhe para a decomposição $\text{EQM}(\hat{\theta}_n) = \text{Var}(\hat{\theta}_n) + [B(\hat{\theta}_n)]^2$.`
                ],
                options: [
                  r`Apenas $B(\hat{\theta}_n) = 0$ para todo $n$.`,
                  r`$\text{Var}(\hat{\theta}_n)$ deve permanecer constante.`,
                  r`Apenas $E[\hat{\theta}_n] = \theta$ para $n=1$.`,
                  r`Tanto $\text{Var}(\hat{\theta}_n) \to 0$ quanto $B(\hat{\theta}_n) \to 0$.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como $\text{EQM} = \text{Var} + \text{Viés}^2$ é soma de dois termos não-negativos, ela vai a zero sse ambos vão a zero.`,
                  steps: [
                    r`<strong>Passo 1 (Viés):</strong> $E[(Y_1+Y_2)/2] = \frac{\mu + \mu}{2} = \mu \implies \text{Viés} = 0$ (é não-viciado!).`,
                    r`<strong>Passo 2 (Variância):</strong> $\text{Var}\left(\frac{Y_1+Y_2}{2}\right) = \frac{1}{4}(\sigma^2 + \sigma^2) = \frac{\sigma^2}{2}$.`,
                    r`<strong>Passo 3 (Limite $n \to \infty$):</strong> Como $\frac{\sigma^2}{2}$ não depende de $n$, $\lim_{n\to\infty}\text{EQM} = \frac{\sigma^2}{2} \neq 0 \implies$ NÃO é consistente!`
                  ],
                  pitfalls: r`Exigir viés zero para todo $n$ finito é desnecessário — basta que o viés tenda a zero assintoticamente.`,
                  shortcut: r`Estimador que ignora o resto da amostra (usa só $Y_1, Y_2$) tem variância constante $\neq 0$, logo NUNCA é consistente!`
                }
              },
              {
                id: 'i4_d2_f2',
                level: 2,
                source: 'Aplicação · Não-viciado mas Inconsistente',
                prompt: r`Considere $\tilde{\mu}_n = \frac{Y_1 + Y_2}{2}$ (média apenas das duas primeiras observações de uma amostra de tamanho $n$). Por que ele é não-viciado, mas NÃO é consistente?`,
                hints: [
                  r`Calcule $E[\tilde{\mu}_n]$ e $\text{Var}(\tilde{\mu}_n)$ quando $n \to \infty$.`
                ],
                options: [
                  r`$E[\tilde{\mu}_n] = \mu$ (não-viciado), mas $\text{Var}(\tilde{\mu}_n) = \sigma^2/2$ não vai a zero quando $n \to \infty$`,
                  r`Porque $E[\tilde{\mu}_n] = 2\mu$`,
                  r`Porque $\tilde{\mu}_n$ depende de $n$`,
                  r`Na verdade ele é consistente pela Lei dos Grandes Números`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Um estimador que descarta as novas observações quando $n$ cresce nunca reduz sua incerteza.`,
                  steps: [
                    r`$E[\tilde{\mu}_n] = \frac{\mu + \mu}{2} = \mu$ (não-viciado).`,
                    r`$\text{Var}(\tilde{\mu}_n) = \frac{\sigma^2 + \sigma^2}{4} = \frac{\sigma^2}{2}$, que é constante e não tende a $0$ quando $n \to \infty$.`
                  ],
                  pitfalls: r`Achar que "não-viciado implica consistente" falha justamente porque o viés pode ser zero enquanto a variância não cai com $n$.`,
                  shortcut: r`Cheque ambos: se $\text{Viés} \to 0$ e $\text{Var} \to 0$ (ex: $\hat{\sigma}_1^2$ com divisor $n$), é consistente mesmo sendo viciado em amostra finita!`
                }
              }
            ]
          },
          {
            id: 'i4_d3',
            shortTitle: 'Método dos Momentos',
            title: 'Degrau 3 · Método dos Momentos (1º e 2º Momentos)',
            concept: {
              body: r`<p>No <strong>Método dos Momentos (MM)</strong>, igualamos os momentos teóricos $\mu_k(\theta) = E[Y^k]$ aos momentos amostrais $m_k = \frac{1}{n}\sum_{i=1}^n Y_i^k$ e isolamos $\theta$.</p>
              <p>Se $E[Y] = 0$ (como na $U(-\theta,\theta)$), o 1º momento não contém $\theta$: passamos imediatamente para o <strong>2º momento</strong> $E[Y^2] = \frac{1}{n}\sum_{i=1}^n Y_i^2$!</p>`,
              intuition: r`O número de equações de momentos que montamos é igual ao número de parâmetros desconhecidos que queremos estimar.`,
              shortcut: r`<strong>Consistência em Média Quadrática em 1 olho:</strong> cheque duas coisas quando $n \to \infty$: (1) $\text{Viés} \to 0$ e (2) $\text{Var} \to 0$. Se uma delas falhar (ex: $(Y_1+Y_2)/2$), NÃO é consistente!`
            },
            example: {
              title: 'Exemplo Guiado · U(-θ, θ) pelo 2º momento',
              body: r`<p>Para $Y \sim U(-\theta, \theta)$, $E[Y] = 0$ e $E[Y^2] = \text{Var}(Y) = \frac{(2\theta)^2}{12} = \frac{\theta^2}{3}$.</p>
              <p>Igualando $\frac{\theta^2}{3} = \frac{1}{n}\sum Y_i^2 \implies \hat{\theta}_{MM} = \sqrt{\frac{3}{n}\sum_{i=1}^n Y_i^2}$.</p>`
            },
            fixations: [
              {
                id: 'i4_d3_f1',
                level: 1,
                source: 'Aquecimento · 1º Momento na Exponencial',
                prompt: r`Se $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} \text{Exp}(\theta)$ (com $E[Y] = 1/\theta$), qual é o estimador pelo Método dos Momentos $\hat{\theta}_{MM}$?`,
                hints: [
                  r`Iguale $E[Y] = \bar{Y}$ e isole $\theta$.`
                ],
                options: [
                  r`$\hat{\theta}_{MM} = \bar{Y}$`,
                  r`$\hat{\theta}_{MM} = \frac{1}{\bar{Y}}$`,
                  r`$\hat{\theta}_{MM} = \frac{2}{\bar{Y}}$`,
                  r`$\hat{\theta}_{MM} = \sqrt{\bar{Y}}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como há apenas 1 parâmetro ($\theta$), igualamos o 1º momento populacional ao 1º momento amostral.`,
                  steps: [
                    r`<strong>Passo 1 (1º Momento populacional):</strong> Para $U(0, \theta)$, $E[Y] = \frac{0 + \theta}{2} = \frac{\theta}{2}$.`,
                    r`<strong>Passo 2 (Igualar ao 1º momento amostral):</strong> $\frac{\theta}{2} = \bar{Y} \implies \tilde{\theta}_{\text{MM}} = 2\bar{Y}$.`
                  ],
                  pitfalls: r`Cuidado para não escrever $\hat{\theta}_{MM} = \bar{Y}$, que seria o estimador da <em>média</em> $1/\theta$, não da taxa $\theta$.`,
                  shortcut: r`Na $U(0, \theta)$, a média populacional é metade de $\theta$, então o Método dos Momentos simplesmente dobra $\bar{Y}$!`
                }
              },
              {
                id: 'i4_d3_f2',
                level: 2,
                source: 'Aplicação · Gama(2, θ)',
                prompt: r`Para uma amostra iid de $f(y;\theta) = \theta^2 y e^{-\theta y}$ ($y > 0$, isto é, $\text{Gama}(2, \theta)$ com $E[Y] = 2/\theta$), qual é o estimador de momentos $\hat{\theta}_{MM}$?`,
                hints: [
                  r`Iguale $E[Y] = 2/\theta$ à média amostral $\bar{Y}$ e resolva para $\theta$.`
                ],
                options: [
                  r`$\hat{\theta}_{MM} = \frac{1}{\bar{Y}}$`,
                  r`$\hat{\theta}_{MM} = \frac{\bar{Y}}{2}$`,
                  r`$\hat{\theta}_{MM} = \frac{2}{\bar{Y}}$`,
                  r`$\hat{\theta}_{MM} = 2\bar{Y}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Usamos a esperança da $\text{Gama}(\alpha=2, \beta=\theta)$, que é $\alpha/\beta = 2/\theta$.`,
                  steps: [
                    r`$E[Y] = \int_0^\infty y \cdot \theta^2 y e^{-\theta y}\,dy = \frac{2}{\theta}$.`,
                    r`Igualando $\frac{2}{\theta} = \bar{Y} \implies \hat{\theta}_{MM} = \frac{2}{\bar{Y}}$.`
                  ],
                  pitfalls: r`Confundir com $\text{Exp}(\theta)$ daria $1/\bar{Y}$ em vez de $2/\bar{Y}$.`,
                  shortcut: r`Na Exponencial $f(y)=\theta e^{-\theta y}$, $E[Y] = 1/\theta \implies$ Método dos Momentos dá $1/\bar{Y}$; se a parametrização fosse $\frac{1}{\beta}e^{-y/\beta}$, daria $\bar{Y}$!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'i4_cx1',
            title: 'Comparação de σ̂₁² (1/n) vs σ̂₂² (1/(n-1)) na Normal',
            represents: 'Arquétipo: Trade-off viés-variância no EQM',
            statement: r`Seja $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} N(\mu, \sigma^2)$. Considere $\hat{\sigma}_1^2 = \frac{1}{n}\sum (Y_i - \bar{Y})^2$ e $\hat{\sigma}_2^2 = \frac{1}{n-1}\sum (Y_i - \bar{Y})^2$.`,
            checkpoints: [
              {
                id: 'i4_cx1_s1',
                title: 'Etapa 1: Viés de σ̂₁² e σ̂₂²',
                prompt: r`Sabendo que $\frac{(n-1)\hat{\sigma}_2^2}{\sigma^2} \sim \chi^2_{n-1}$ (média $n-1$ e variância $2(n-1)$), quanto valem $E[\hat{\sigma}_1^2]$ e $E[\hat{\sigma}_2^2]$?`,
                hints: [
                  r`$E[\hat{\sigma}_2^2] = \frac{\sigma^2}{n-1} E[\chi^2_{n-1}] = \sigma^2$.`,
                  r`Escreva $\hat{\sigma}_1^2 = \frac{n-1}{n}\hat{\sigma}_2^2$.`,
                  r`Calcule $E[\hat{\sigma}_1^2] - \sigma^2$.`
                ],
                options: [
                  r`Ambos são não-viciados`,
                  r`$E[\hat{\sigma}_1^2] = \sigma^2$ e $E[\hat{\sigma}_2^2] = \frac{n}{n-1}\sigma^2$`,
                  r`$E[\hat{\sigma}_1^2] = \frac{n}{n-1}\sigma^2$`,
                  r`$E[\hat{\sigma}_1^2] = \frac{n-1}{n}\sigma^2$ (viés $-\sigma^2/n$) e $E[\hat{\sigma}_2^2] = \sigma^2$ (não-viciado)`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como $(n-1)\hat{\sigma}_2^2/\sigma^2 \sim \chi^2_{n-1}$, obtemos imediatamente as esperanças exatas dos dois estimadores.`,
                  steps: [
                    r`$E[\hat{\sigma}_2^2] = \frac{\sigma^2}{n-1}(n-1) = \sigma^2$ (não-viciado).`,
                    r`$E[\hat{\sigma}_1^2] = \frac{n-1}{n}\sigma^2 \implies B(\hat{\sigma}_1^2) = -\frac{\sigma^2}{n}$.`
                  ],
                  pitfalls: r`Apesar de $\hat{\sigma}_1^2$ ser viciado em amostras finitas, seu viés $-\sigma^2/n \to 0$, logo ele é assintoticamente não-viciado.`,
                  shortcut: r`Para combinações lineares $\sum a_i Y_i$, $\text{Var}$ soma os $a_i^2\sigma^2$; os pesos iguais minimizam a soma dos quadrados!`
                }
              },
              {
                id: 'i4_cx1_s2',
                title: 'Etapa 2: Variância e EQM',
                prompt: r`Sabendo que $\text{Var}(\hat{\sigma}_2^2) = \frac{2\sigma^4}{n-1}$ e $\text{Var}(\hat{\sigma}_1^2) = \frac{2(n-1)\sigma^4}{n^2}$, qual estimador tem MENOR EQM?`,
                hints: [
                  r`Lembre que para uma amostra iid, $\text{Var}(\bar{Y}) = \frac{\sigma^2}{n}$.`,
                  r`Como ambos são não-viciados, $\text{EQM} = \text{Var}$; compare $\frac{\sigma^2}{n}$ com $\frac{5\sigma^2}{9}$ (quando $n \ge 2$).`
                ],
                options: [
                  r`$\text{EQM}(\hat{\sigma}_1^2) = \frac{2n-1}{n^2}\sigma^4 < \frac{2}{n-1}\sigma^4 = \text{EQM}(\hat{\sigma}_2^2)$: $\hat{\sigma}_1^2$ tem menor EQM!`,
                  r`$\hat{\sigma}_2^2$ tem menor EQM porque não tem viés`,
                  r`Ambos têm o mesmo EQM`,
                  r`$\text{EQM}(\hat{\sigma}_1^2) = \frac{2}{n}\sigma^4$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Comparamos $\text{EQM} = \text{Var} + \text{Viés}^2$ para os dois estimadores.`,
                  steps: [
                    r`$\text{EQM}(\hat{\sigma}_1^2) = \frac{2(n-1)}{n^2}\sigma^4 + \frac{1}{n^2}\sigma^4 = \frac{2n-1}{n^2}\sigma^4$.`,
                    r`Como $(2n-1)(n-1) = 2n^2 - 3n + 1 < 2n^2$ para todo $n \ge 2$, temos $\text{EQM}(\hat{\sigma}_1^2) < \text{EQM}(\hat{\sigma}_2^2)$.`
                  ],
                  pitfalls: r`O divisor $n-1$ remove o viés, mas não minimiza o EQM — na verdade, o divisor $n+1$ minimizaria ainda mais o EQM na Normal!`,
                  shortcut: r`A média amostral $\bar{Y}$ é o Estimador Linear Não-Viciado de Variância Mínima (BLUE) para $\mu$!`
                }
              },
              {
                id: 'i4_cx1_s3',
                title: 'Etapa 3: Consistência',
                prompt: r`Quando $n \to \infty$, o que acontece com o EQM de ambos?`,
                hints: [
                  r`Avalie o limite de $\frac{2n-1}{n^2}$ e $\frac{2}{n-1}$ quando $n \to \infty$.`,
                  r`A variância de $\frac{Y_1 + Y_n}{2}$ é $\frac{\sigma^2}{2}$, que nunca vai a zero quando $n \to \infty$.`],
                options: [
                  r`Apenas $\hat{\sigma}_2^2$ é consistente`,
                  r`Ambos são consistentes em média quadrática ($\text{EQM} \to 0$) e portanto consistentes em probabilidade`,
                  r`Apenas $\hat{\sigma}_1^2$ é consistente`,
                  r`Nenhum é consistente em média quadrática`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Ambos os EQMs decaem na ordem $O(1/n)$, tendendo a zero quando $n \to \infty$.`,
                  steps: [
                    r`$\lim_{n\to\infty}\frac{2n-1}{n^2}\sigma^4 = 0$ e $\lim_{n\to\infty}\frac{2}{n-1}\sigma^4 = 0$.`,
                    r`Logo ambos são consistentes em MQ e, por consequência, consistentes em probabilidade.`
                  ],
                  pitfalls: r`Não existe diferença assintótica de consistência entre $1/n$ e $1/(n-1)$ porque $n/(n-1) \to 1$.`,
                  shortcut: r`Consistência exige $\text{EQM} \to 0$: qualquer combinação que não divida tudo por $n$ (deixando variância constante) falha!`
                }
              }
            ]
          },
          {
            id: 'i4_cx2',
            title: 'U(0, θ): Máximo Y₍ₙ₎ vs. Momentos 2Ȳ',
            represents: 'Arquétipo: Estimação em suporte limitado',
            statement: r`Seja $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} U(0, \theta)$. Compare $\hat{\theta}_A = Y_{(n)} = \max(Y_1, \dots, Y_n)$ com o estimador dos momentos $\hat{\theta}_B$.`,
            checkpoints: [
              {
                id: 'i4_cx2_s1',
                title: 'Etapa 1: Consistência de Y₍ₙ₎',
                prompt: r`Para $0 < \varepsilon < \theta$, quanto vale $P(|\theta - Y_{(n)}| > \varepsilon) = P(Y_{(n)} < \theta - \varepsilon)$?`,
                hints: [
                  r`Como $Y_{(n)} \le \theta$ sempre, $\{|Y_{(n)} - \theta| > \varepsilon\}$ é simplesmente $\{Y_{(n)} < \theta - \varepsilon\}$.`,
                  r`O máximo é menor que $t$ sse TODAS as $n$ observações são menores que $t$.`
                ],
                options: [
                  r`$1 - \left(\frac{\varepsilon}{\theta}\right)^n \to 1$, logo não é consistente`,
                  r`$\left(\frac{\varepsilon}{\theta}\right)^n \to 0$`,
                  r`$\left(1 - \frac{\varepsilon}{\theta}\right)^n \to 0$ quando $n \to \infty$, logo $Y_{(n)} \stackrel{P}{\to} \theta$ (consistente)`,
                  r`Não converge porque $E[Y_{(n)}] \neq \theta$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Calculamos diretamente a probabilidade de desvio usando a FDC do máximo $F_{Y_{(n)}}(t) = (t/\theta)^n$.`,
                  steps: [
                    r`$P(Y_{(n)} < \theta - \varepsilon) = \left(\frac{\theta - \varepsilon}{\theta}\right)^n = \left(1 - \frac{\varepsilon}{\theta}\right)^n$.`,
                    r`Como $0 < 1 - \varepsilon/\theta < 1$, essa potência vai exponencialmente para $0$ quando $n \to \infty$.`
                  ],
                  pitfalls: r`Achar que $E[Y_{(n)}] = \frac{n}{n+1}\theta \neq \theta$ impede consistência é falso, pois o viés $-\frac{\theta}{n+1} \to 0$.`,
                  shortcut: r`Para $U(0, \theta)$, $Y_{(n)} \le \theta$ sempre — logo $\theta$ precisa ser maior ou igual ao máximo observado!`
                }
              },
              {
                id: 'i4_cx2_s2',
                title: 'Etapa 2: Estimador dos Momentos',
                prompt: r`Qual é o estimador dos momentos $\hat{\theta}_B$ e seu EQM?`,
                hints: [
                  r`Como $\text{Viés}(2\bar{Y}) = 0$, temos $\text{EQM}(2\bar{Y}) = \text{Var}(2\bar{Y}) = 4\text{Var}(\bar{Y})$.`,
                  r`Use $\text{Var}(Y_i) = \frac{\theta^2}{12}$ na Uniforme $U(0,\theta)$ e $\text{Var}(\bar{Y}) = \frac{\theta^2}{12n}$.`
                ],
                options: [
                  r`$\hat{\theta}_B = \bar{Y}/2$, com $\text{EQM} = \frac{\theta^2}{12n}$`,
                  r`$\hat{\theta}_B = Y_{(n)}$`,
                  r`$\hat{\theta}_B = 2\bar{Y}$, com $\text{EQM} = \frac{\theta^2}{n^2}$`,
                  r`$\hat{\theta}_B = 2\bar{Y}$, não-viciado, com $\text{EQM}(2\bar{Y}) = \frac{\theta^2}{3n}$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Como $\hat{\theta}_B = 2\bar{Y}$ é não-viciado, seu EQM coincide com sua variância.`,
                  steps: [
                    r`<strong>Passo 1 (Variância de 1 observação $U(0,\theta)$):</strong> $\text{Var}(Y_i) = \frac{(\theta - 0)^2}{12} = \frac{\theta^2}{12}$.`,
                    r`<strong>Passo 2 (Variância de $\bar{Y}$):</strong> $\text{Var}(\bar{Y}) = \frac{\text{Var}(Y_i)}{n} = \frac{\theta^2}{12n}$.`,
                    r`<strong>Passo 3 (EQM de $2\bar{Y}$):</strong> Como $E[2\bar{Y}] = \theta$ (não-viciado), $\text{EQM}(2\bar{Y}) = \text{Var}(2\bar{Y}) = 2^2\cdot\frac{\theta^2}{12n} = \frac{4\theta^2}{12n} = \frac{\theta^2}{3n}$.`
                  ],
                  pitfalls: r`Esquecer que o $2$ sai ao quadrado na variância ($2^2 = 4$) daria $\theta^2/(12n)$ em vez de $\theta^2/(3n)$.`,
                  shortcut: r`Fator $2$ fora da variância vira $4$: $\frac{4}{12n} = \frac{1}{3n}$!`
                }
              },
              {
                id: 'i4_cx2_s3',
                title: 'Etapa 3: Comparação dos dois estimadores',
                prompt: r`Sabendo que $E[Y_{(n)}] = \frac{n}{n+1}\theta$ e $\text{EQM}(Y_{(n)}) = \frac{2\theta^2}{(n+1)(n+2)}$, qual conclusão está correta?`,
                hints: [
                  r`Compare a ordem de convergência: $O(1/n^2)$ vs $O(1/n)$.`,
                  r`Pense também na coerência prática de $2\bar{Y}$ frente ao maior valor observado $Y_{(n)}$.`
                ],
                options: [
                  r`$Y_{(n)}$ é viciado, mas tem $\text{EQM} = O(1/n^2)$, muito menor que $2\bar{Y}$ ($O(1/n)$) — e $2\bar{Y}$ pode até gerar estimativas impossíveis ($< Y_{(n)}$)!`,
                  r`$2\bar{Y}$ é sempre melhor por ser não-viciado`,
                  r`Ambos têm o mesmo EQM`,
                  r`$Y_{(n)}$ é não-viciado`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Em suportes limitados, o máximo amostral converge muito mais rápido ($1/n^2$) que a média amostral ($1/n$).`,
                  steps: [
                    r`Para $n=10$: $\text{EQM}(Y_{(n)}) = \frac{2\theta^2}{132} \approx 0{,}015\theta^2$, enquanto $\text{EQM}(2\bar{Y}) = \frac{\theta^2}{30} \approx 0{,}033\theta^2$.`,
                    r`Além disso, se a amostra for $\{0{,}1,\; 0{,}1,\; 0{,}9\}$, $2\bar{Y} = 0{,}73 < 0{,}9$, uma estimativa absurda para $\theta$!`
                  ],
                  pitfalls: r`Preferir $2\bar{Y}$ apenas porque "não tem viés" ignora tanto o EQM muito pior quanto a incoerência amostral.`,
                  shortcut: r`Em suportes dependentes de $\theta$ (como $[0,\theta]$), estatísticas de ordem ($Y_{(n)}$) convergem na taxa $O(1/n^2)$, humilhando a média $O(1/n)$!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // I5 — ESTIMAÇÃO POR MÁXIMA VEROSSIMILHANÇA (EMV) E SUFICIÊNCIA
      // =========================================================================
      {
        id: 'i5',
        title: 'Máxima Verossimilhança (EMV) e Suficiência',
        listRef: 'Máxima Verossimilhança',
        description: 'Domine a receita dos 4 passos do EMV, o Critério da Fatoração de Neyman, casos sem forma fechada e suportes dependentes de θ.',
        steps: [
          {
            id: 'i5_d1',
            shortTitle: 'Receita do EMV',
            title: 'Degrau 1 · Função de Verossimilhança, Log-Verossimilhança e Escore',
            concept: {
              body: r`<p>Para uma amostra iid $Y_1, \dots, Y_n \sim f(y;\theta)$ (caso regular):</p>
              <ol>
                <li>Monte $L(\theta) = \prod_{i=1}^n f(y_i; \theta)$.</li>
                <li>Aplique $\ln$: $\ell(\theta) = \sum_{i=1}^n \ln f(y_i; \theta)$.</li>
                <li>Resolva a <strong>equação escore</strong> $\ell'(\theta) = 0$.</li>
                <li>Verifique que $\ell''(\hat{\theta}) < 0$ (ponto de máximo).</li>
              </ol>`,
              intuition: r`Transformar o produto $\prod$ em soma $\sum$ com o logaritmo não muda onde está o máximo (porque $\ln$ é estritamente crescente) e torna a derivada trivial!`,
              shortcut: r`<strong>Atalho da log-verossimilhança:</strong> em $L(\theta) = \prod f(y_i;\theta)$, toda constante multiplicativa que não contém $\theta$ (como $\prod \frac{1}{y_i!}$) vira constante aditiva em $\ell(\theta)$ e some na derivada!`
            },
            example: {
              title: 'Exemplo Guiado · EMV da Poisson(λ)',
              body: r`<p>$L(\lambda) = \prod \frac{e^{-\lambda}\lambda^{y_i}}{y_i!} \implies \ell(\lambda) = -n\lambda + (\sum y_i)\ln\lambda - \sum \ln(y_i!)$.</p>
              <p>Derivando: $\ell'(\lambda) = -n + \frac{\sum y_i}{\lambda} = 0 \implies \hat{\lambda} = \bar{Y}$ (e $\ell''(\lambda) = -\frac{\sum y_i}{\lambda^2} < 0$).</p>`
            },
            fixations: [
              {
                id: 'i5_d1_f1',
                level: 1,
                source: 'Aquecimento · Log-verossimilhança da Exponencial',
                prompt: r`Para $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} \text{Exp}(\theta)$ com $f(y;\theta) = \theta e^{-\theta y}$ ($y \ge 0$), qual é a log-verossimilhança $\ell(\theta)$?`,
                hints: [
                  r`Multiplique $f(y_i;\theta)$ para $i=1,\dots,n$ e aplique $\ln(a \cdot b) = \ln a + \ln b$.`
                ],
                options: [
                  r`$\ell(\theta) = \ln\theta - \theta \sum_{i=1}^n y_i$`,
                  r`$\ell(\theta) = n\ln\theta - \theta \sum_{i=1}^n y_i$`,
                  r`$\ell(\theta) = \theta^n e^{-\theta \sum y_i}$`,
                  r`$\ell(\theta) = n\theta - \ln\left(\sum y_i\right)$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`O produto de $n$ termos $\theta$ gera $\theta^n$, que sob $\ln$ vira $n\ln\theta$.`,
                  steps: [
                    r`$L(\theta) = \prod_{i=1}^n \theta e^{-\theta y_i} = \theta^n e^{-\theta \sum_{i=1}^n y_i}$.`,
                    r`$\ell(\theta) = \ln L(\theta) = n\ln\theta - \theta \sum_{i=1}^n y_i$.`
                  ],
                  pitfalls: r`Esquecer o fator $n$ na frente de $\ln\theta$ resultaria em $\hat{\theta} = 1/\sum y_i$ em vez de $1/\bar{Y}$.`,
                  shortcut: r`Produto de $n$ cópias de $\theta e^{-\theta y_i}$: $\theta$ vira $\theta^n \xrightarrow{\ln} n\ln\theta$, e $e^{-\theta y_i}$ vira $e^{-\theta \sum y_i} \xrightarrow{\ln} -\theta\sum y_i$!`
                }
              },
              {
                id: 'i5_d1_f2',
                level: 2,
                source: 'Aplicação · Viés do EMV na Exponencial',
                prompt: r`Na Exponencial $f(y;\theta) = \theta e^{-\theta y}$ ($y \ge 0$), resolvendo $\ell'(\theta)=0$ obtemos o EMV $\hat{\theta} = 1/\bar{Y}$. Ele é não-viciado para $\theta$?`,
                hints: [
                  r`Compare $E[1/\bar{Y}]$ com $1/E[\bar{Y}] = \theta$ usando a Desigualdade de Jensen ($g(x)=1/x$ é estritamente convexa em $x > 0$).`
                ],
                options: [
                  r`SIM, todo EMV é sempre não-viciado.`,
                  r`SIM, porque $\bar{Y}$ é não-viciado para $1/\theta$.`,
                  r`NÃO: por Jensen, $E[1/\bar{Y}] > 1/E[\bar{Y}] = \theta$ (superestima $\theta$, embora seja assintoticamente não-viciado).`,
                  r`NÃO, ele subestima $\theta$ ($E[\hat{\theta}] < \theta$).`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Embora o EMV seja invariante, o não-viesamento NÃO é preservado por funções não-lineares como $1/x$.`,
                  steps: [
                    r`Para $n > 1$, $\sum Y_i \sim \text{Gama}(n, \theta)$, e um cálculo direto mostra que $E[1/\bar{Y}] = \frac{n}{n-1}\theta > \theta$.`,
                    r`Isso concorda com a Desigualdade de Jensen: $E[g(X)] > g(E[X])$ para $g(x)=1/x$ estritamente convexa.`
                  ],
                  pitfalls: r`Achar que "EMV é sempre não-viciado" é falso (outro exemplo famoso é $\hat{\sigma}_1^2$ na Normal!).`,
                  shortcut: r`Por Jensen, para funções estritamente convexas ($1/x$ em $x>0$), $E[g(\bar{Y})] > g(E[\bar{Y}])$, logo $\hat{\theta}=1/\bar{Y}$ superestima $\theta$!`
                }
              }
            ]
          },
          {
            id: 'i5_d2',
            shortTitle: 'Famílias Clássicas',
            title: 'Degrau 2 · EMV em Log-Normal e Gama (Forma Fechada vs Numérica)',
            concept: {
              body: r`<p>Em famílias biparamétricas:</p>
              <ul>
                <li><strong>Log-Normal($\mu,\sigma^2$)</strong>: como $W_i = \ln Y_i \sim N(\mu,\sigma^2)$ e o Jacobiano $1/y_i$ não depende de $(\mu,\sigma^2)$, os EMVs são idênticos aos da Normal aplicados aos dados $\ln Y_i$.</li>
                <li><strong>Gama($\alpha,\beta$)</strong>: para $\beta$ (com $\alpha$ conhecido), sai fechado $\hat{\beta} = \alpha/\bar{Y}$; já para $\alpha$ (com $\beta$ conhecido), a derivada envolve a função digama $\psi(\alpha) = \Gamma'(\alpha)/\Gamma(\alpha)$, sem forma fechada!</li>
              </ul>`,
              intuition: r`Qualquer termo de $L(\theta)$ que dependa apenas dos dados $y_i$ (como $\prod 1/y_i$) vira uma constante aditiva em $\ell(\theta)$ e some na hora de derivar em $\theta$.`,
              shortcut: r`<strong>Invariância na Log-Normal:</strong> os EMVs da Log-Normal($\mu,\sigma^2$) são idênticos aos da Normal, trocando cada $Y_i$ por $\ln Y_i$ (e usando divisor $n$, não $n-1$!).`
            },
            example: {
              title: 'Exemplo Guiado · Normal N(μ, σ²): Por que o EMV divide por n?',
              body: r`<p><strong>Passo 1 (Log-verossimilhança):</strong> $\ell(\mu, \sigma^2) = -\frac{n}{2}\ln(2\pi) - \frac{n}{2}\ln(\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n (y_i - \mu)^2$.</p>
              <p><strong>Passo 2 (Maximizar em $\mu$):</strong> $\frac{\partial \ell}{\partial \mu} = \frac{1}{\sigma^2}\sum (y_i - \mu) = 0 \implies \hat{\mu} = \bar{Y}$ (para qualquer $\sigma^2 > 0$).</p>
              <p><strong>Passo 3 (Maximizar em $v = \sigma^2$):</strong> Substituindo $\mu = \bar{Y}$ e derivando em $v$: $-\frac{n}{2v} + \frac{1}{2v^2}\sum(y_i-\bar{Y})^2 = 0 \implies \hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (Y_i - \bar{Y})^2$ (com divisor $n$, não $n-1$!).</p>`
            },
            fixations: [
              {
                id: 'i5_d2_f1',
                level: 1,
                source: 'Aquecimento · Log-Normal',
                prompt: r`Para $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} \text{Log-Normal}(\mu, \sigma^2)$ (isto é, $\ln Y_i \sim N(\mu, \sigma^2)$), quais são os EMVs de $\mu$ e $\sigma^2$?`,
                hints: [
                  r`Substitua os dados $Y_i$ pelos logaritmos $\ln Y_i$ nos EMVs da Normal.`
                ],
                options: [
                  r`$\hat{\mu} = \bar{Y}$ e $\hat{\sigma}^2 = \frac{1}{n}\sum (Y_i - \bar{Y})^2$`,
                  r`$\hat{\mu} = \ln \bar{Y}$ e $\hat{\sigma}^2 = \frac{1}{n-1}\sum (\ln Y_i - \hat{\mu})^2$`,
                  r`Não existe forma fechada`,
                  r`$\hat{\mu} = \frac{1}{n}\sum_{i=1}^n \ln Y_i$ e $\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (\ln Y_i - \hat{\mu})^2$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Na log-verossimilhança da Log-Normal, o termo $-\sum \ln y_i$ não depende de $\mu$ nem de $\sigma^2$.`,
                  steps: [
                    r`$\ell(\mu,\sigma^2) = -\frac{n}{2}\ln(2\pi\sigma^2) - \sum \ln y_i - \frac{1}{2\sigma^2}\sum (\ln y_i - \mu)^2$.`,
                    r`Maximizando exatamente como na Normal com $w_i = \ln y_i$: $\hat{\mu} = \overline{\ln Y}$ e $\hat{\sigma}^2 = \frac{1}{n}\sum(\ln Y_i - \hat{\mu})^2$.`
                  ],
                  pitfalls: r`Trocar $\overline{\ln Y}$ por $\ln \bar{Y}$ (são diferentes pela Desigualdade de Jensen!) ou usar divisor $n-1$ em vez de $n$ no EMV.`,
                  shortcut: r`Log-Normal é literalmente a Normal aplicada aos logaritmos $\ln Y_i$: troque $Y_i$ por $\ln Y_i$ e divida por $n$!`
                }
              },
              {
                id: 'i5_d2_f2',
                level: 2,
                source: 'Aplicação · Gama(α, β)',
                prompt: r`Na $\text{Gama}(\alpha, \beta)$ ($f(y) = \frac{\beta^\alpha}{\Gamma(\alpha)}y^{\alpha-1}e^{-\beta y}$), o que ocorre ao buscar o EMV de $\beta$ ($\alpha$ conhecido) vs. $\alpha$ ($\beta$ conhecido)?`,
                hints: [
                  r`Escreva $\ell(\alpha,\beta) = n\alpha\ln\beta - n\ln\Gamma(\alpha) + (\alpha-1)\sum \ln y_i - \beta\sum y_i$ e derive em $\beta$ e em $\alpha$.`
                ],
                options: [
                  r`Para $\beta$ ($\alpha$ conhecido) há forma fechada $\hat{\beta} = \frac{\alpha}{\bar{Y}}$; já para $\alpha$ ($\beta$ conhecido), a equação envolve $\psi(\alpha) = \frac{\Gamma'(\alpha)}{\Gamma(\alpha)}$ e não tem forma fechada.`,
                  r`Ambos têm forma fechada simples.`,
                  r`Nenhum dos dois tem forma fechada.`,
                  r`Para $\alpha$ dá $\hat{\alpha} = \beta\bar{Y}$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A equação escore em $\beta$ é algébrica simples, mas a equação escore em $\alpha$ envolve a derivada de $\ln\Gamma(\alpha)$.`,
                  steps: [
                    r`$\frac{\partial \ell}{\partial \beta} = \frac{n\alpha}{\beta} - \sum y_i = 0 \implies \hat{\beta} = \frac{\alpha}{\bar{Y}}$.`,
                    r`$\frac{\partial \ell}{\partial \alpha} = n\ln\beta - n\psi(\alpha) + \sum \ln y_i = 0 \implies \psi(\alpha) = \ln\beta + \overline{\ln Y}$ (exige método numérico).`
                  ],
                  pitfalls: r`Assumir que $\hat{\alpha} = \beta\bar{Y}$ (que é o estimador pelo Método dos Momentos, não o EMV!).`,
                  shortcut: r`Na Gama($\alpha,\beta$), $\beta$ está em $n\alpha\ln\beta - \beta\sum y_i$ (fácil!), mas $\alpha$ está preso dentro de $\ln\Gamma(\alpha)$ (sem forma fechada!).`
                }
              }
            ]
          },
          {
            id: 'i5_d3',
            shortTitle: 'Suficiência e Suporte',
            title: 'Degrau 3 · Critério da Fatoração de Neyman e Casos Não-Regulares',
            concept: {
              body: r`<p><strong>Critério da Fatoração (Neyman)</strong>: $T(\mathbf{Y})$ é <strong>suficiente</strong> para $\theta$ se e somente se:</p>
              $$L(\theta; \mathbf{y}) = g\big(T(\mathbf{y}), \theta\big) \cdot h(\mathbf{y}),$$
              <p>onde $h(\mathbf{y})$ não depende de $\theta$.</p>`,
              warning: r`Quando o <strong>suporte de $X$ depende de $\theta$</strong> (casos não-regulares como $U(-\theta,\theta)$ ou $U(\theta-1,\theta+1)$), NÃO derive $\ell(\theta)$! Escreva $L(\theta)$ usando funções indicadoras e analise a monotonicidade nos extremos da amostra ($X_{(1)}, X_{(n)}$).`,
              shortcut: r`<strong>Detector de caso não-regular:</strong> $\theta$ aparece nos limites do suporte (ex: $0 \le x \le \theta$ ou $-\theta \le x \le \theta$)? <strong>PROIBIDO derivar $\ell(\theta)=0$!</strong> Escreva $L(\theta)$ com indicadora e ache o extremo por monotonicidade.`
            },
            example: {
              title: 'Exemplo Guiado · Suporte [0, θ] na U(0, θ)',
              body: r`<p>$L(\theta) = \frac{1}{\theta^n} \mathbb{I}(X_{(n)} \le \theta)$ para $\theta > 0$ (e $0$ se $\theta < X_{(n)}$).</p>
              <p>Como $1/\theta^n$ é decrescente em $\theta$, maximizamos escolhendo o menor $\theta$ permitido: $\hat{\theta} = X_{(n)}$!</p>`
            },
            fixations: [
              {
                id: 'i5_d3_f1',
                level: 1,
                source: 'Aquecimento · Fatoração na Bernoulli',
                prompt: r`Para $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} \text{Ber}(p)$, temos $L(p;\mathbf{y}) = p^{\sum y_i} (1-p)^{n - \sum y_i}$. Pelo Critério da Fatoração, qual estatística é suficiente para $p$?`,
                hints: [
                  r`Veja através de qual função dos dados $p$ interage com $\mathbf{y}$.`
                ],
                options: [
                  r`Apenas $Y_1$ (a primeira observação)`,
                  r`$T(\mathbf{Y}) = \sum_{i=1}^n Y_i$ (ou equivalentemente $\bar{Y}$)`,
                  r`$\prod_{i=1}^n Y_i$`,
                  r`Nenhuma estatística reduz os dados sem perda`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Toda a dependência conjunta entre $p$ e a amostra passa unicamente pela soma $T = \sum Y_i$.`,
                  steps: [
                    r`<strong>Passo 1 (Escrever $L(p;\mathbf{y})$):</strong> $L(p;\mathbf{y}) = \prod_{i=1}^n p^{y_i}(1-p)^{1-y_i} = p^{\sum y_i}(1-p)^{n - \sum y_i}$.`,
                    r`<strong>Passo 2 (Aplicar Neyman):</strong> Chamando $T(\mathbf{y}) = \sum_{i=1}^n y_i$, temos $L(p;\mathbf{y}) = \underbrace{p^{T(\mathbf{y})}(1-p)^{n-T(\mathbf{y})}}_{g(T(\mathbf{y}),\; p)} \cdot \underbrace{1}_{h(\mathbf{y})}$.`,
                    r`<strong>Passo 3:</strong> Como $h(\mathbf{y}) = 1$ não depende de $p$, $T(\mathbf{Y}) = \sum Y_i$ é suficiente para $p$.`
                  ],
                  pitfalls: r`Guardar o vetor inteiro $(Y_1,\dots,Y_n)$ também é suficiente, mas não traz redução alguma; a soma $T$ resume toda a informação.`,
                  shortcut: r`Na família exponencial, o que multiplica a função de $\theta$ no expoente (ou base $p^{\sum y_i}$) é sempre a estatística suficiente!`
                }
              },
              {
                id: 'i5_d3_f2',
                level: 2,
                source: 'Aplicação · Casos Não-Regulares',
                prompt: r`Para três modelos em suportes limitados: (1) $(\theta+1)x^\theta$ em $[0,1]$; (2) $(2\theta)^{-1}$ em $[-\theta,\theta]$; (3) $1/2$ em $[\theta-1, \theta+1]$, quais são os EMVs?`,
                hints: [
                  r`Cheque em quais deles o suporte depende de $\theta$!`,
                  r`Em (2), $-\theta \le X_i \le \theta \iff \theta \ge |X_i|$ para todo $i$; em (3), $L(\theta) = 2^{-n}$ é constante onde é válida.`
                ],
                options: [
                  r`(1) $\max X_i$; (2) $\bar{X}$; (3) $X_{(1)}$`,
                  r`Em todos os três, deriva-se $\ell(\theta) = 0$`,
                  r`(1) $\hat{\theta} = -1 - \frac{n}{\sum \ln X_i}$; (2) $\hat{\theta} = \max_i |X_i|$; (3) NÃO É ÚNICO: qualquer $\hat{\theta} \in [X_{(n)}-1,\; X_{(1)}+1]$ é EMV!`,
                  r`(2) dá $\hat{\theta} = X_{(n)}$ mesmo se $X_{(1)} = -10$ e $X_{(n)} = 2$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Só podemos derivar quando o suporte NÃO depende de $\theta$; quando depende, analisamos a restrição imposta pelas indicadoras nos extremos da amostra.`,
                  steps: [
                    r`(1) Suporte $[0,1]$ fixo (regular): $\ell'(\theta) = \frac{n}{\theta+1} + \sum \ln X_i = 0 \implies \hat{\theta} = -1 - \frac{n}{\sum \ln X_i}$.`,
                    r`(2) $L(\theta) = (2\theta)^{-n}$ para $\theta \ge \max|X_i|$: decresce com $\theta$, logo o máximo ocorre no menor $\theta$ possível: $\hat{\theta} = \max_i |X_i|$.`,
                    r`(3) $\theta-1 \le X_{(1)}$ e $X_{(n)} \le \theta+1 \iff X_{(n)}-1 \le \theta \le X_{(1)}+1$, onde $L(\theta) = 2^{-n}$ é constante (infinitos EMVs!).`
                  ],
                  pitfalls: r`Em (2), usar $X_{(n)}$ ignora valores negativos grandes em módulo (como $-10$), que violariam $[-\theta,\theta]$.`,
                  shortcut: r`Suporte fixo $[0,1] \to$ derive $\ell'(\theta)=0$. Suporte $[-\theta,\theta] \to \theta \ge \max|X_i|$. Suporte $[\theta-1,\theta+1] \to$ verossimilhança plana (infinitos EMVs)!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'i5_cx1',
            title: 'Rayleigh: Suficiência e EMV',
            represents: 'Arquétipo: Fatoração de Neyman, EMV e propriedades',
            statement: r`Seja $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim}$ com fdp $f(y; \theta) = 2\theta y \exp(-\theta y^2)$, $y \ge 0$, $\theta > 0$ (distribuição Rayleigh, caso $k=2$ da Weibull $k\theta y^{k-1}e^{-\theta y^k}$).`,
            checkpoints: [
              {
                id: 'i5_cx1_s1',
                title: 'Etapa 1: Provar que T = ∑ Yᵢ² é suficiente para θ',
                prompt: r`Escrevendo a verossimilhança $L(\theta; \mathbf{y}) = \prod_{i=1}^n 2\theta y_i e^{-\theta y_i^2}$, como aplicamos o Critério da Fatoração?`,
                hints: [
                  r`Separe o produto das constantes $2^n \prod y_i$ do termo com $\theta$.`,
                  r`Junte as exponenciais usando $\prod e^{-\theta y_i^2} = e^{-\theta \sum y_i^2}$.`,
                  r`Identifique $g(T,\theta)$ e $h(\mathbf{y})$.`
                ],
                options: [
                  r`$L(\theta;\mathbf{y}) = 2n\theta \exp(-\theta \sum y_i^2)$, logo $\sum Y_i$ é suficiente`,
                  r`Pela derivada $\ell'(\theta) = 0$`,
                  r`Não é suficiente porque aparece $\prod y_i$`,
                  r`$L(\theta;\mathbf{y}) = \underbrace{\theta^n \exp\left(-\theta \sum_{i=1}^n y_i^2\right)}_{g(T(\mathbf{y}), \theta)} \cdot \underbrace{2^n \prod_{i=1}^n y_i}_{h(\mathbf{y})}$, logo $T = \sum Y_i^2$ é suficiente`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Aplicamos diretamente o Critério da Fatoração de Neyman isolando tudo que não depende de $\theta$ em $h(\mathbf{y})$.`,
                  steps: [
                    r`$L(\theta;\mathbf{y}) = \theta^n \exp\left(-\theta \sum_{i=1}^n y_i^2\right) \cdot \left(2^n \prod_{i=1}^n y_i\right)$.`,
                    r`Como $h(\mathbf{y}) = 2^n \prod y_i$ não contém $\theta$ e o fator restante depende dos dados só por $T = \sum Y_i^2$, $T$ é suficiente.`
                  ],
                  pitfalls: r`O fator $\prod y_i$ não atrapalha a suficiência porque ele não multiplica $\theta$ (fica separado em $h(\mathbf{y})$).`,
                  shortcut: r`Fatoração de Neyman: jogue tudo que só tem $y_i$ ($2^n \prod y_i$) para $h(\mathbf{y})$ e veja qual função dos dados ficou colada em $\theta$ ($\sum Y_i^2$)!`
                }
              },
              {
                id: 'i5_cx1_s2',
                title: 'Etapa 2: Derivar o EMV de θ',
                prompt: r`Tomando $\ell(\theta) = n\ln 2 + n\ln\theta + \sum \ln y_i - \theta\sum y_i^2$ e resolvendo $\ell'(\theta) = 0$, qual é o EMV $\hat{\theta}$?`,
                hints: [
                  r`Derive em $\theta$: os termos $n\ln 2$ e $\sum \ln y_i$ são constantes em relação a $\theta$.`,
                  r`Iguale $\frac{n}{\theta} - \sum_{i=1}^n y_i^2 = 0$.`
                ],
                options: [
                  r`$\hat{\theta} = \frac{n}{\sum_{i=1}^n Y_i^2}$ (e para Weibull com $k$ conhecido: $\hat{\theta} = \frac{n}{\sum Y_i^k}$)`,
                  r`$\hat{\theta} = \frac{\sum Y_i^2}{n}$`,
                  r`$\hat{\theta} = \frac{n}{2\sum Y_i^2}$`,
                  r`$\hat{\theta} = \frac{1}{\bar{Y}}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A equação escore isola $\theta$ diretamente em termos da estatística suficiente $\sum Y_i^2$.`,
                  steps: [
                    r`$\ell'(\theta) = \frac{n}{\theta} - \sum_{i=1}^n y_i^2 = 0 \implies \hat{\theta} = \frac{n}{\sum_{i=1}^n Y_i^2}$.`,
                    r`Segunda derivada: $\ell''(\theta) = -\frac{n}{\theta^2} < 0$, confirmando máximo global.`
                  ],
                  pitfalls: r`Não confunda o expoente $y^2$ com $\bar{Y}$ (média simples) nem carregue o $2$ da constante para dentro de $\hat{\theta}$.`,
                  shortcut: r`$\ell(\theta)$ tem $n\ln\theta - \theta T$: derivando dá $n/\theta - T = 0 \implies \hat{\theta} = n/T$!`
                }
              },
              {
                id: 'i5_cx1_s3',
                title: 'Etapa 3: Propriedades deste EMV',
                prompt: r`Quais propriedades podemos atribuir a $\hat{\theta} = \frac{n}{\sum Y_i^2}$?`,
                hints: [
                  r`Observe que se $Y_i \sim \text{Rayleigh}(\theta)$, então $W_i = Y_i^2 \sim \text{Exp}(\theta)$!`,
                  r`Logo o comportamento de $\hat{\theta}$ é idêntico ao EMV da Exponencial.`
                ],
                options: [
                  r`É não-viciado para todo $n \ge 1$`,
                  r`É consistente, assintoticamente normal, assintoticamente eficiente, invariante e função de estatística suficiente — mas é viciado para $n$ finito ($E[\hat{\theta}] > \theta$ por Jensen)`,
                  r`Não é consistente`,
                  r`Não satisfaz a propriedade de invariância`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Como $Y_i^2 \sim \text{Exp}(\theta)$, $\hat{\theta} = 1/\bar{W}$ herda todas as propriedades assintóticas ótimas do EMV regular, mas também o viés em amostra finita.`,
                  steps: [
                    r`Pela teoria regular do EMV: é consistente, assintoticamente normal, assintoticamente eficiente, invariante e depende só da estatística suficiente.`,
                    r`Para $n$ finito, pela Desigualdade de Jensen ($1/x$ convexa), $E[\hat{\theta}] = \frac{n}{n-1}\theta > \theta$ (viciado, mas assintoticamente não-viciado).`
                  ],
                  pitfalls: r`Lembrar que EMV garante ótimas propriedades assintóticas, mas não garante não-viesamento em amostra finita.`,
                  shortcut: r`Invariância do EMV: quer o EMV de $g(\theta) = \theta^{-1/2}$? Apenas substitua $\theta$ por $\hat{\theta}$ direto!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // I6 — INFORMAÇÃO DE FISHER, CRAMÉR-RAO E ASSINTÓTICA DO EMV
      // =========================================================================
      {
        id: 'i6',
        title: 'Informação de Fisher, Cramér-Rao e Assintótica do EMV',
        listRef: 'Informação de Fisher e Assintótica',
        description: 'Calcule a Informação de Fisher I(θ), o Limite Inferior de Cramér-Rao e a variância assintótica de EMVs e suas funções.',
        steps: [
          {
            id: 'i6_d1',
            shortTitle: 'Fisher e LICR',
            title: 'Degrau 1 · Informação de Fisher I(θ) e Limite de Cramér-Rao',
            concept: {
              body: r`<p>Para uma observação $Y \sim f(y;\theta)$ em modelos regulares, a <strong>Informação de Fisher</strong> mede a curvatura esperada da log-verossimilhança:</p>
              $$I(\theta) = E\left[\left(\frac{\partial \ln f(Y;\theta)}{\partial \theta}\right)^2\right] = -E\left[\frac{\partial^2 \ln f(Y;\theta)}{\partial \theta^2}\right], \qquad I_n(\theta) = n I(\theta).$$
              <p>O <strong>Limite Inferior de Cramér-Rao (LICR)</strong> garante que nenhum estimador não-viciado $\tilde{\theta}$ pode ter variância menor que $\frac{1}{n I(\theta)}$.</p>`,
              intuition: r`Use o visualizador abaixo: quanto maior $n$, mais "pontuda" (curva) fica a log-verossimilhança, maior é $I_n(\theta)$ e menor é a variância do EMV!`,
              shortcut: r`<strong>Detector de caso não-regular:</strong> $\theta$ aparece nos limites do suporte (ex: $0 \le x \le \theta$ ou $-\theta \le x \le \theta$)? <strong>PROIBIDO derivar $\ell(\theta)=0$!</strong> Escreva $L(\theta)$ com indicadora e ache o extremo por monotonicidade.`
            },
            visualizer: { type: 'likelihood' },
            example: {
              title: 'Exemplo Guiado · I(λ) na Poisson(λ)',
              body: r`<p>$\ln f(y;\lambda) = -\lambda + y\ln\lambda - \ln(y!)$.</p>
              <p>1ª derivada: $-1 + y/\lambda$; 2ª derivada: $-y/\lambda^2$.</p>
              <p>Logo $I(\lambda) = -E[-Y/\lambda^2] = \frac{E[Y]}{\lambda^2} = \frac{\lambda}{\lambda^2} = \frac{1}{\lambda}$.</p>`
            },
            fixations: [
              {
                id: 'i6_d1_f1',
                level: 1,
                source: 'Aquecimento · Significado do LICR',
                prompt: r`Se um estimador não-viciado $\tilde{\theta}$ atinge exatamente o Limite Inferior de Cramér-Rao $\text{Var}(\tilde{\theta}) = \frac{1}{n I(\theta)}$, o que podemos afirmar sobre ele?`,
                hints: [
                  r`O LICR é a menor variância possível entre todos os estimadores não-viciados.`
                ],
                options: [
                  r`Ele é viciado em amostras grandes.`,
                  r`Sua variância é sempre maior que a do EMV.`,
                  r`Ele é um estimador não-viciado de variância uniformemente mínima (eficiente).`,
                  r`Ele não é consistente.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Atingir o LICR significa extrair $100\%$ da informação disponível nos dados sobre $\theta$.`,
                  steps: [
                    r`Como $\text{Var}(\hat{\theta}) \ge \frac{1}{nI(\theta)}$ para todo estimador não-viciado, quem atinge a igualdade possui a menor variância possível.`
                  ],
                  pitfalls: r`Não confunda eficiência (menor variância possível) com não-viesamento (qualquer estimador não-viciado pode ter variância maior que o LICR).`,
                  shortcut: r`Para Poisson($\lambda$), $I(\lambda) = 1/\lambda$ (pois $\ell_1'' = -y/\lambda^2$ e $E[Y] = \lambda \implies \lambda/\lambda^2 = 1/\lambda$)!`
                }
              },
              {
                id: 'i6_d1_f2',
                level: 2,
                source: 'Aplicação · LICR da Cauchy',
                prompt: r`Para a distribuição de Cauchy $f(x;\theta) = \frac{1}{\pi[1+(x-\theta)^2]}$, sabe-se que a Informação de Fisher de 1 observação vale $I(\theta) = \frac{1}{2}$. Qual é o LICR para estimadores não-viciados de $\theta$ com amostra $n$?`,
                hints: [
                  r`Calcule $\text{LICR} = \frac{1}{n I(\theta)}$ substituindo $I(\theta) = 1/2$.`
                ],
                options: [
                  r`$\text{LICR} = \frac{1}{2n}$`,
                  r`$\text{LICR} = \frac{n}{2}$`,
                  r`$\infty$, pois a Cauchy não tem média`,
                  r`$\text{LICR} = \frac{2}{n}$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Mesmo sem média ou variância finita na população, a densidade da Cauchy é suave em $\theta$ e tem Informação de Fisher finita.`,
                  steps: [
                    r`<strong>Passo 1 (Informação de Fisher de 1 obs. na $\text{Geo}(p)$):</strong> Para $P(Y=y) = p(1-p)^{y-1}$, $\ell_1(p) = \ln p + (y-1)\ln(1-p)$.`,
                    r`<strong>Passo 2 (Derivada segunda):</strong> $\ell_1'(p) = \frac{1}{p} - \frac{y-1}{1-p} \implies \ell_1''(p) = -\frac{1}{p^2} - \frac{y-1}{(1-p)^2}$.`,
                    r`<strong>Passo 3 (Tirar $-E[\ell_1'']$ usando $E[Y] = 1/p \implies E[Y-1] = \frac{1-p}{p}$):</strong> $I(p) = \frac{1}{p^2} + \frac{(1-p)/p}{(1-p)^2} = \frac{1}{p^2} + \frac{1}{p(1-p)} = \frac{1}{p^2(1-p)}$.`,
                    r`<strong>Passo 4 (Variância assintótica de $\hat{p}$):</strong> $\frac{1}{n I(p)} = \frac{p^2(1-p)}{n}$.`
                  ],
                  pitfalls: r`Achar que a variância assintótica do EMV é $\infty$ porque a Cauchy não tem variância: na verdade, o EMV e a mediana amostral têm variância finita de ordem $1/n$!`,
                  shortcut: r`Na $\text{Geo}(p)$, $\text{Var}_{\text{ass}}(\hat{p}) = \frac{p^2(1-p)}{n}$ (compare com Bernoulli: $\frac{p(1-p)}{n}$, só ganha um fator $p$ no numerador!).`
                }
              }
            ]
          },
          {
            id: 'i6_d2',
            shortTitle: 'EMV Assintótico',
            title: 'Degrau 2 · Normalidade Assintótica do EMV nas Famílias Clássicas',
            concept: {
              body: r`<p>Sob condições de regularidade, o EMV $\hat{\theta}_n$ atinge o LICR assintoticamente:</p>
              $$\sqrt{n}(\hat{\theta}_n - \theta) \stackrel{D}{\longrightarrow} N\left(0,\; \frac{1}{I(\theta)}\right) \quad \text{ou} \quad \hat{\theta}_n \approx N\left(\theta,\; \frac{1}{n I(\theta)}\right).$$`,
              intuition: r`Basta calcular a 2ª derivada de $\ln f(y;\theta)$, trocar o sinal, tirar a esperança para achar $I(\theta)$, e inverter $n I(\theta)$ para ter a variância assintótica!`,
              shortcut: r`<strong>Checagem do LICR:</strong> um estimador não-viciado atinge o LICR $\frac{1}{n I(\theta)}$ se e somente se a família for exponencial regular e ele for combinação linear da estatística suficiente.`
            },
            example: {
              title: 'Exemplo Guiado · EMV da Bernoulli(p)',
              body: r`<p>$\ln f(y;p) = y\ln p + (1-y)\ln(1-p) \implies -\frac{\partial^2 \ln f}{\partial p^2} = \frac{y}{p^2} + \frac{1-y}{(1-p)^2}$.</p>
              <p>Tirando esperança ($E[Y]=p$): $I(p) = \frac{1}{p} + \frac{1}{1-p} = \frac{1}{p(1-p)}$, logo $\hat{p} \approx N\left(p,\; \frac{p(1-p)}{n}\right)$.</p>`
            },
            fixations: [
              {
                id: 'i6_d2_f1',
                level: 1,
                source: 'Aquecimento · Poisson e Exponencial',
                prompt: r`Qual é a distribuição assintótica do EMV na <strong>Poisson($\lambda$)</strong> e na <strong>Exponencial($\lambda$)</strong>?`,
                hints: [
                  r`Na Poisson, $I(\lambda) = 1/\lambda$; na Exponencial, $\ell_1''(\lambda) = -1/\lambda^2 \implies I(\lambda) = 1/\lambda^2$.`
                ],
                options: [
                  r`Poisson: $\hat{\lambda} \approx N(\lambda,\; \lambda/n)$; Exponencial: $\hat{\lambda} \approx N(\lambda,\; \lambda^2/n)$`,
                  r`Poisson: $N(\lambda, \lambda^2/n)$; Exponencial: $N(\lambda, \lambda/n)$`,
                  r`Ambas têm variância assintótica $1/n$`,
                  r`Poisson: $N(\lambda, 1/(\lambda n))$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A variância assintótica é sempre o inverso de $n I(\theta)$.`,
                  steps: [
                    r`Poisson: $I(\lambda) = 1/\lambda \implies \frac{1}{n I(\lambda)} = \frac{\lambda}{n}$.`,
                    r`Exponencial: $\ln f = \ln\lambda - \lambda y \implies -\frac{\partial^2 \ln f}{\partial\lambda^2} = \frac{1}{\lambda^2} \implies \frac{1}{n I(\lambda)} = \frac{\lambda^2}{n}$.`
                  ],
                  pitfalls: r`Esquecer de inverter $I(\lambda)$ daria $1/(\lambda n)$ na Poisson em vez de $\lambda/n$.`,
                  shortcut: r`Atingiu $\text{Var}(\hat{\theta}) = \frac{1}{n I(\theta)}$? É não-viciado de variância mínima (ENVVM)!`
                }
              },
              {
                id: 'i6_d2_f2',
                level: 2,
                source: 'Aplicação · Geométrica(p)',
                prompt: r`Na <strong>Geométrica($p$)</strong> com $f(y;p) = p(1-p)^{y-1}$ ($y=1,2,\dots$, logo $E[Y]=1/p$), quanto vale $I(p)$ e a distribuição assintótica de $\hat{p}$?`,
                hints: [
                  r`Derive $\ln f = \ln p + (y-1)\ln(1-p)$ duas vezes em $p$ e troque o sinal.`,
                  r`Substitua $E[Y-1] = \frac{1}{p} - 1 = \frac{1-p}{p}$.`
                ],
                options: [
                  r`$I(p) = \frac{1}{p(1-p)}$, logo $\hat{p} \approx N\left(p,\; \frac{p(1-p)}{n}\right)$`,
                  r`$I(p) = \frac{1}{p^2(1-p)}$, logo $\hat{p} \approx N\left(p,\; \frac{p^2(1-p)}{n}\right)$`,
                  r`$I(p) = p(1-p)$`,
                  r`$I(p) = \frac{1}{p^2}$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Aplicamos $-E[\ell_1''(p)]$ usando a esperança da Geométrica deslocada para $\{1,2,\dots\}$.`,
                  steps: [
                    r`$-\frac{\partial^2 \ln f}{\partial p^2} = \frac{1}{p^2} + \frac{y-1}{(1-p)^2}$.`,
                    r`Tirando esperança com $E[Y-1] = \frac{1-p}{p}$: $I(p) = \frac{1}{p^2} + \frac{1-p}{p(1-p)^2} = \frac{1}{p^2} + \frac{1}{p(1-p)} = \frac{1}{p^2(1-p)}$.`,
                    r`Invertendo $n I(p)$, obtemos $\text{Var}_{ass}(\hat{p}) = \frac{p^2(1-p)}{n}$.`
                  ],
                  pitfalls: r`Confundir com a Bernoulli (que tem $p(1-p)/n$) porque falta o fator $p$ extra vindo de $E[Y]=1/p$.`,
                  shortcut: r`Para $\text{Exp}(\lambda)$ ($E[Y]=1/\lambda$), $I(\lambda) = 1/\lambda^2 \implies$ o LICR de $\lambda$ é $\lambda^2/n$!`
                }
              }
            ]
          },
          {
            id: 'i6_d3',
            shortTitle: 'Invariância + Delta',
            title: 'Degrau 3 · Invariância do EMV Combinada com o Método Delta',
            concept: {
              body: r`<p>Muitas vezes queremos estimar uma função $\phi = g(\theta)$ (como uma probabilidade de interesse). Combinamos dois teoremas poderosos:</p>
              <ul>
                <li><strong>Invariância</strong>: o EMV de $\phi = g(\theta)$ é $\hat{\phi} = g(\hat{\theta})$.</li>
                <li><strong>Método Delta</strong>: como $\hat{\theta} \approx N\big(\theta,\; \frac{1}{nI(\theta)}\big)$, então:
                  $$\hat{\phi} = g(\hat{\theta}) \approx N\left(g(\theta),\;\; \frac{[g'(\theta)]^2}{n I(\theta)}\right).$$</li>
              </ul>`,
              intuition: r`Você nunca precisa reescrever a verossimilhança em termos de $\phi$ — ache $\hat{\theta}$ e $I(\theta)$ no parâmetro fácil e depois aplique $g$ e $[g'(\theta)]^2$!`,
              shortcut: r`<strong>Método Delta em 1 linha:</strong> pegou $\text{Var}_{\text{ass}}(\hat{\theta})$? Para $g(\hat{\theta})$, apenas multiplique por $[g'(\theta)]^2$ (não esqueça do quadrado!).`
            },
            example: {
              title: 'Exemplo Guiado · Probabilidade de zero na Poisson',
              body: r`<p>Na $\text{Poisson}(\lambda)$, $\hat{\lambda}=\bar{X} \approx N(\lambda, \lambda/n)$. Para $\phi = P(X=0) = e^{-\lambda}$:</p>
              <p>Invariância: $\hat{\phi} = e^{-\bar{X}}$. Método Delta com $g'(\lambda) = -e^{-\lambda}$: $\hat{\phi} \approx N\left(e^{-\lambda},\; \frac{\lambda e^{-2\lambda}}{n}\right)$.</p>`
            },
            fixations: [
              {
                id: 'i6_d3_f1',
                level: 1,
                source: 'Aquecimento · Invariância Simples',
                prompt: r`Se $\hat{\lambda} = \bar{Y}$ é o EMV da taxa $\lambda$ na $\text{Poisson}(\lambda)$, qual é o EMV da variância ou da média $\mu = \lambda$, e qual é o EMV de $\tau = \lambda^2$?`,
                hints: [
                  r`Aplique a Propriedade de Invariância do EMV: $\widehat{g(\lambda)} = g(\hat{\lambda})$.`
                ],
                options: [
                  r`Precisa derivar a verossimilhança em função de $\tau$ do zero`,
                  r`$\hat{\tau} = \frac{1}{n}\sum Y_i^2$`,
                  r`$\hat{\tau} = \bar{Y}^2$ diretamente pela invariância do EMV`,
                  r`$\hat{\tau} = \bar{Y}^2 - \bar{Y}$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`A propriedade de invariância garante que qualquer transformação $g(\hat{\theta})$ é o EMV de $g(\theta)$.`,
                  steps: [
                    r`<strong>Passo 1 (Derivada de $g(\theta)$):</strong> Para $g(\theta) = \theta^2$, temos $g'(\theta) = 2\theta$.`,
                    r`<strong>Passo 2 (Aplicar o Método Delta):</strong> A variância assintótica de $g(\hat{\theta})$ é $[g'(\theta)]^2 \cdot \text{Var}_{\text{ass}}(\hat{\theta})$.`,
                    r`<strong>Passo 3 (Substituir):</strong> $(2\theta)^2 \cdot \frac{\sigma^2}{n} = \frac{4\theta^2 \sigma^2}{n}$.`
                  ],
                  pitfalls: r`Não confunda $\bar{Y}^2$ (EMV de $\lambda^2$) com $\frac{1}{n}\sum Y_i^2$ (que estima $E[Y^2] = \lambda^2 + \lambda$).`,
                  shortcut: r`Método Delta para $\hat{\theta}^2$: derive ($2\theta$), eleve ao quadrado ($4\theta^2$) e multiplique por $\sigma^2/n$!`
                }
              },
              {
                id: 'i6_d3_f2',
                level: 2,
                source: 'Aplicação · Método Delta em e^{-λ}',
                prompt: r`Na $\text{Poisson}(\lambda)$, $\hat{\lambda} = \bar{Y} \approx N(\lambda, \lambda/n)$. Qual é a variância assintótica do EMV de $\psi = e^{-2\lambda}$?`,
                hints: [
                  r`Defina $g(\lambda) = e^{-2\lambda}$, calcule $g'(\lambda)$ e eleve ao quadrado.`,
                  r`Multiplique $[g'(\lambda)]^2$ pela variância assintótica de $\hat{\lambda}$ ($\lambda/n$).`
                ],
                options: [
                  r`$\frac{2\lambda e^{-2\lambda}}{n}$`,
                  r`$\frac{4\lambda e^{-2\lambda}}{n}$`,
                  r`$\frac{\lambda e^{-4\lambda}}{n}$`,
                  r`$\frac{4\lambda e^{-4\lambda}}{n}$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Aplicamos o Método Delta multiplicando $\text{Var}_{ass}(\hat{\lambda})$ por $[g'(\lambda)]^2$.`,
                  steps: [
                    r`$g(\lambda) = e^{-2\lambda} \implies g'(\lambda) = -2e^{-2\lambda}$.`,
                    r`$[g'(\lambda)]^2 = (-2e^{-2\lambda})^2 = 4e^{-4\lambda}$.`,
                    r`Multiplicando por $\lambda/n$: $\text{Var}_{ass}(e^{-2\bar{Y}}) = \frac{4\lambda e^{-4\lambda}}{n}$.`
                  ],
                  pitfalls: r`Esquecer de dobrar o expoente ($e^{-2\lambda} \to e^{-4\lambda}$) ou esquecer de elevar o $-2$ ao quadrado ($4$).`,
                  shortcut: r`Quando $g'(\theta_0) = 0$ (ex: $g(\theta)=\theta^2$ em $\theta=0$), o termo linear zera e a aproximação normal de 1ª ordem degenera!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'i6_cx1',
            title: 'Gols de Futebol: Invariância + Método Delta no EMV',
            represents: 'Arquétipo: Função do parâmetro via Método Delta',
            statement: r`O número de gols marcados por um time na $i$-ésima partida segue $X_i \stackrel{\text{iid}}{\sim} \text{Poisson}(\lambda)$. Queremos estimar $\phi$, a probabilidade de que o time <strong>marque pelo menos 1 gol em cada uma das próximas 5 partidas</strong>. Encontre o EMV $\hat{\phi}$ e sua distribuição assintótica.`,
            checkpoints: [
              {
                id: 'i6_cx1_s1',
                title: 'Etapa 1: Expressar φ como função de λ',
                prompt: r`Qual é a expressão de $\phi(\lambda)$ em função de $\lambda$?`,
                hints: [
                  r`Em 1 partida, $P(X \ge 1) = 1 - P(X = 0)$.`,
                  r`Na $\text{Poisson}(\lambda)$, $P(X=0) = e^{-\lambda}$.`,
                  r`Como as 5 próximas partidas são independentes, eleve à 5ª potência.`
                ],
                options: [
                  r`$\phi(\lambda) = (1 - e^{-\lambda})^5$`,
                  r`$\phi(\lambda) = 5(1 - e^{-\lambda})$`,
                  r`$\phi(\lambda) = e^{-5\lambda}$`,
                  r`$\phi(\lambda) = 1 - e^{-5\lambda}$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Modelamos primeiro o evento em 1 partida ($X \ge 1$) e usamos independência entre as 5 partidas.`,
                  steps: [
                    r`<strong>Passo 1 (Verossimilhança):</strong> $L(\lambda) = \prod_{i=1}^n \frac{e^{-\lambda}\lambda^{x_i}}{x_i!} \implies \ell(\lambda) = -n\lambda + \left(\sum x_i\right)\ln\lambda - \sum\ln(x_i!)$.`,
                    r`<strong>Passo 2 (Derivar e igualar a zero):</strong> $\ell'(\lambda) = -n + \frac{\sum x_i}{\lambda} = 0 \implies \hat{\lambda} = \frac{\sum X_i}{n} = \bar{X}_n$.`,
                    r`<strong>Passo 3 (Invariância para $\phi = (1 - e^{-\lambda})^5$):</strong> Substituímos $\lambda$ por $\hat{\lambda} = \bar{X}_n$: $\hat{\phi} = (1 - e^{-\bar{X}_n})^5$.`
                  ],
                  pitfalls: r`$1 - e^{-5\lambda}$ seria a probabilidade de marcar pelo menos 1 gol no <em>total</em> das 5 partidas, não em <em>cada uma</em> delas.`,
                  shortcut: r`Invariância do EMV: achou $\hat{\lambda} = \bar{X}_n$? Plugue direto em $g(\lambda)$ sem reparametrizar!`
                }
              },
              {
                id: 'i6_cx1_s2',
                title: 'Etapa 2: EMV de φ pela Propriedade de Invariância',
                prompt: r`Sabendo que o EMV de $\lambda$ na Poisson é $\hat{\lambda} = \bar{X}_n$, qual é o EMV $\hat{\phi}$?`,
                hints: [
                  r`Pela invariância do EMV, basta substituir $\lambda$ por $\hat{\lambda}$ na função $g(\lambda) = \phi(\lambda)$.`,
                  r`Substitua $I(\lambda) = 1/\lambda$ na variância assintótica $\frac{1}{n I(\lambda)}$.`],
                options: [
                  r`$\hat{\phi} = 1 - e^{-5\bar{X}_n}$`,
                  r`$\hat{\phi} = (1 - e^{-\bar{X}_n})^5$`,
                  r`$\hat{\phi} = (1 - e^{-n\bar{X}_n})^5$`,
                  r`Precisamos derivar a verossimilhança em relação a $\phi$ do zero`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A propriedade de invariância dispensa qualquer nova maximização da verossimilhança.`,
                  steps: [
                    r`<strong>Passo 1 (2ª derivada para 1 observação):</strong> $\ell_1(\lambda) = -\lambda + x\ln\lambda - \ln(x!) \implies \ell_1'(\lambda) = -1 + \frac{x}{\lambda} \implies \ell_1''(\lambda) = -\frac{x}{\lambda^2}$.`,
                    r`<strong>Passo 2 (Informação de Fisher):</strong> $I(\lambda) = -E[\ell_1''(\lambda)] = \frac{E[X]}{\lambda^2} = \frac{\lambda}{\lambda^2} = \frac{1}{\lambda}$.`,
                    r`<strong>Passo 3 (Distribuição assintótica):</strong> $\hat{\lambda} \stackrel{\text{ass}}{\sim} N\left(\lambda,\; \frac{1}{n I(\lambda)}\right) = N\left(\lambda,\; \frac{\lambda}{n}\right)$.`
                  ],
                  pitfalls: r`Usar $n\bar{X}_n = \sum X_i$ em vez de $\bar{X}_n$ dentro da exponencial.`,
                  shortcut: r`Na Poisson($\lambda$), $\text{Var}(\bar{X}) = \lambda/n$ já é a variância exata — que coincide com $\frac{1}{n I(\lambda)}$!`
                }
              },
              {
                id: 'i6_cx1_s3',
                title: 'Etapa 3: Distribuição assintótica de φ̂ pelo Método Delta',
                prompt: r`Sabendo que $\hat{\lambda} = \bar{X}_n \approx N(\lambda, \lambda/n)$ e definindo $g(\lambda) = (1-e^{-\lambda})^5$, quanto vale $g'(\lambda)$ e a variância assintótica de $\hat{\phi}$?`,
                hints: [
                  r`Derive pela regra da cadeia: $g'(\lambda) = 5(1 - e^{-\lambda})^4 \cdot e^{-\lambda}$.`,
                  r`Eleve $g'(\lambda)$ ao quadrado.`,
                  r`Multiplique $[g'(\lambda)]^2$ por $\lambda/n$.`
                ],
                options: [
                  r`$\hat{\phi} \stackrel{\text{ass}}{\sim} N\left((1-e^{-\lambda})^5,\;\; \frac{\lambda}{n}\right)$`,
                  r`$\hat{\phi} \stackrel{\text{ass}}{\sim} N\left((1-e^{-\lambda})^5,\;\; \frac{5\lambda e^{-\lambda}(1-e^{-\lambda})^4}{n}\right)$`,
                  r`$\hat{\phi} \stackrel{\text{ass}}{\sim} N\left((1-e^{-\lambda})^5,\;\; \frac{25\lambda e^{-2\lambda}(1-e^{-\lambda})^8}{n}\right)$`,
                  r`$\hat{\phi} \stackrel{\text{ass}}{\sim} N\left(5\lambda,\;\; \frac{25\lambda}{n}\right)$`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Aplicamos o Método Delta sobre $\hat{\lambda} \approx N(\lambda, \lambda/n)$ com $g(\lambda) = (1-e^{-\lambda})^5$.`,
                  steps: [
                    r`$g'(\lambda) = 5(1-e^{-\lambda})^4 \cdot (0 - (-e^{-\lambda})) = 5e^{-\lambda}(1-e^{-\lambda})^4$.`,
                    r`$[g'(\lambda)]^2 = 25 e^{-2\lambda} (1-e^{-\lambda})^8$.`,
                    r`Multiplicando por $\text{Var}_{ass}(\hat{\lambda}) = \lambda/n$: $\text{Var}_{ass}(\hat{\phi}) = \frac{25\lambda e^{-2\lambda}(1-e^{-\lambda})^8}{n}$.`
                  ],
                  pitfalls: r`Esquecer a derivada interna $e^{-\lambda}$ ou esquecer de elevar $g'(\lambda)$ ao quadrado (mantendo $5$ e potência $4$ em vez de $25$ e $8$).`,
                  shortcut: r`Regra da cadeia em $(1-e^{-\lambda})^5$: $5(1-e^{-\lambda})^4 \cdot e^{-\lambda}$; elevando ao quadrado vira $25 e^{-2\lambda}(1-e^{-\lambda})^8$!`
                }
              }
            ]
          }
        ]
      },

      // =========================================================================
      // I7 — IC ASSINTÓTICO E TESTES DE HIPÓTESES VIA EMV
      // =========================================================================
      {
        id: 'i7',
        title: 'IC Assintótico e Testes de Hipóteses via EMV',
        listRef: 'IC Assintótico & Testes via EMV',
        description: 'Construa intervalos de confiança por múltiplas estratégias (Wald, Transformação/Delta, Pivotal e Deviance) e domine os testes de hipóteses via EMV (Wald, Razão de Verossimilhanças e Escore), poder e melhorias.',
        steps: [
          {
            id: 'i7_d1',
            shortTitle: 'IC via EMV (4 Estratégias)',
            title: 'Degrau 1 · Estratégias de IC: Wald, Transformação, Pivotal e Deviance',
            concept: {
              body: r`<p>Para construir um $\text{IC}(\theta;\; 1-\alpha)$ a partir do EMV $\hat{\theta}$ (e testar mais de uma estratégia para o mesmo modelo), dispomos de quatro caminhos principais:</p>
              <ul>
                <li><strong>1. IC de Wald</strong>: usa $\hat{\theta} \stackrel{\text{ass}}{\sim} N(\theta,\; I_n(\hat{\theta})^{-1})$, dando $\hat{\theta} \pm z_{\alpha/2}\frac{1}{\sqrt{I_n(\hat{\theta})}}$. É simétrico, mas pode invadir valores fora do domínio (ex: limite inferior negativo para $\lambda > 0$ ou $p < 0$).</li>
                <li><strong>2. IC via Transformação (Método Delta)</strong>: aplica-se uma função monótona sem restrição de sinal (como $\psi = \ln\lambda$ ou $\psi = \text{logit}(p)$), constrói-se o IC de Wald para $\psi$ e volta-se com a inversa ($e^{\text{IC}_\psi}$ ou $\text{expit}$).</li>
                <li><strong>3. IC Pivotal Exato</strong>: quando há quantidade pivotal exata (ex: $\frac{\sum Y_i^2}{\sigma^2}$ na Rayleigh, $2n\lambda\bar{Y}$ na Exponencial, $\ln Y_i$ na Log-Normal), não depende de $n \to \infty$.</li>
                <li><strong>4. IC da Deviance (Verossimilhança Perfilada)</strong>: $\{\theta : 2[\ell(\hat{\theta}) - \ell(\theta)] \le \chi^2_{1,\, 1-\alpha}\}$. Nunca sai do espaço paramétrico e capta a assimetria da verossimilhança.</li>
              </ul>`,
              intuition: r`O IC de Wald aproxima a log-verossimilhança por uma parábola simétrica; já o IC da Deviance corta a curva real $2[\ell(\hat{\theta})-\ell(\theta)]$ na altura $\chi^2_{1,\, 1-\alpha}$!`,
              shortcut: r`<strong>Qual IC escolher?</strong> Tem pivotal exato (Exp, Rayleigh, Normal, Log-Normal)? Use-o! Quer evitar limites negativos sem pivotal? Transforme ($\ln\theta$ ou $\text{logit}$) ou use Deviance $2[\ell(\hat{\theta})-\ell(\theta)]\le \chi^2_{1,1-\alpha}$.`
            },
            example: {
              title: 'Exemplo Guiado · Exponencial(λ): Wald vs. Pivotal Exato',
              body: r`<p>Seja $Y_1,\dots,Y_n \stackrel{\text{iid}}{\sim} \text{Exp}(\lambda)$ com $\hat{\lambda} = 1/\bar{Y}$ e $I_n(\lambda) = n/\lambda^2$.</p>
              <p><strong>Estratégia 1 (Wald)</strong>: $I_n(\hat{\lambda})^{-1} = \hat{\lambda}^2/n \implies \text{IC}_{\text{Wald}} = \hat{\lambda} \pm z_{\alpha/2}\frac{\hat{\lambda}}{\sqrt{n}}$ (pode ficar negativo se $n < z_{\alpha/2}^2$!).</p>
              <p><strong>Estratégia 2 (Pivotal Exato)</strong>: $2n\lambda\bar{Y} \sim \chi^2_{2n} \implies \text{IC} = \left[\frac{\chi^2_{2n,\, \alpha/2}}{2n\bar{Y}};\; \frac{\chi^2_{2n,\, 1-\alpha/2}}{2n\bar{Y}}\right]$, sempre positivo e exato para qualquer $n$.</p>`
            },
            fixations: [
              {
                id: 'i7_d1_f1',
                level: 1,
                source: 'Aquecimento · Wald e Transformação em Poisson / Bernoulli',
                prompt: r`Para $Y_1,\dots,Y_n \stackrel{\text{iid}}{\sim} \text{Poisson}(\lambda)$ ($\hat{\lambda} = \bar{Y}$), qual é o IC de Wald $95\%$ e por que uma estratégia alternativa via $\psi = \ln\lambda$ costuma ser melhor quando $\bar{Y}$ é pequeno?`,
                hints: [
                  r`Na Poisson, $I_1(\lambda) = 1/\lambda \implies I_n(\hat{\lambda}) = n/\bar{Y}$.`,
                  r`Calcule a variância assintótica de $\ln\hat{\lambda}$ pelo Método Delta com $g(\lambda) = \ln\lambda$.`
                ],
                options: [
                  r`$\bar{Y} \pm 1{,}96\sqrt{\bar{Y}/n}$; usando $\psi = \ln\lambda$, o IC $\exp\left(\ln\bar{Y} \pm 1{,}96\sqrt{1/(n\bar{Y})}\right)$ respeita a assimetria e garante limite inferior $> 0$.`,
                  r`$\bar{Y} \pm 1{,}96\sqrt{n/\bar{Y}}$; a transformação $\ln\lambda$ serve apenas para tornar o IC mais largo.`,
                  r`$\bar{Y} \pm 1{,}96 \frac{\bar{Y}}{\sqrt{n}}$; a transformação $\ln\lambda$ não altera os limites do intervalo.`,
                  r`$\frac{1}{\bar{Y}} \pm 1{,}96\sqrt{\bar{Y}/n}$; apenas o IC de Wald garante $\lambda > 0$.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`No IC de Wald direto para $\lambda$, $\bar{Y} - 1{,}96\sqrt{\bar{Y}/n}$ pode ser negativo quando $\bar{Y}$ é próximo de $0$.`,
                  steps: [
                    r`Como $I_n(\lambda) = n/\lambda$, $\text{Var}_{ass}(\hat{\lambda}) = \lambda/n \implies \text{IC}_{\text{Wald}} = \bar{Y} \pm 1{,}96\sqrt{\bar{Y}/n}$.`,
                    r`Para $g(\lambda) = \ln\lambda$, $g'(\lambda) = 1/\lambda \implies \text{Var}_{ass}(\ln\bar{Y}) = \frac{1}{\lambda^2}\cdot\frac{\lambda}{n} = \frac{1}{n\lambda}$.`,
                    r`Exponenciando o IC de $\ln\lambda$, obtemos $\bar{Y}\exp\left(\pm 1{,}96/\sqrt{n\bar{Y}}\right) > 0$.`
                  ],
                  pitfalls: r`Confundir $I_n(\lambda) = n/\lambda$ com a variância assintótica $\lambda/n$, ou esquecer de exponenciar os limites ao voltar de $\ln\lambda$ para $\lambda$.`,
                  shortcut: r`Em $\lambda > 0$ (Poisson/Exp), o IC via $\ln\hat{\lambda}$ dá $\hat{\lambda}\exp(\pm z_{\alpha/2}\text{EP}(\ln\hat{\lambda}))$, que é sempre $> 0$!`
                }
              },
              {
                id: 'i7_d1_f2',
                level: 2,
                source: 'Aplicação · Rayleigh, Log-Normal e Gama',
                prompt: r`Sobre o EMV e duas estratégias de IC em distribuições clássicas, assinale a afirmação CORRETA:`,
                hints: [
                  r`Na Rayleigh $f(y;\sigma) = \frac{y}{\sigma^2}e^{-y^2/(2\sigma^2)}$, qual é a distribuição de $Y_i^2/(2\sigma^2)$?`,
                  r`Na Log-Normal, $\ln Y_i \sim N(\mu,\sigma^2)$; na Gama($\alpha,\beta$), há forma fechada para ambos os parâmetros?`
                ],
                options: [
                  r`Na Gama($\alpha,\beta$), tanto $\hat{\alpha}$ quanto $\hat{\beta}$ possuem forma fechada e pivotal $\chi^2$ exato.`,
                  r`Na Inversa Gaussiana($\mu,\sigma^2$), não existe forma fechada para o EMV de $\mu$.`,
                  r`Na Log-Normal($\mu,\sigma^2$), o IC exato para $\mu$ usa diretamente $\bar{Y}$ na distribuição $t_{n-1}$ sem aplicar logaritmo.`,
                  r`Na Rayleigh($\sigma$), $\hat{\sigma} = \sqrt{\frac{1}{2n}\sum Y_i^2}$ permite IC de Wald ($\hat{\sigma} \pm z_{\alpha/2}\frac{\hat{\sigma}}{\sqrt{4n}}$) e IC Pivotal exato via $\frac{\sum Y_i^2}{\sigma^2} \sim \chi^2_{2n}$.`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Na Rayleigh, $W_i = Y_i^2/\sigma^2 \sim \text{Exp}(1/2) = \chi^2_2$, o que dá uma soma $\chi^2_{2n}$ exata além da aproximação de Wald.`,
                  steps: [
                    r`$\ell(\sigma) = \sum \ln y_i - 2n\ln\sigma - \frac{1}{2\sigma^2}\sum y_i^2 \implies \hat{\sigma} = \sqrt{\frac{\sum Y_i^2}{2n}}$ e $I_n(\sigma) = \frac{4n}{\sigma^2}$.`,
                    r`Pelo IC de Wald: $\hat{\sigma} \pm z_{\alpha/2}\frac{\hat{\sigma}}{2\sqrt{n}}$. Pelo Pivotal exato: $\frac{\sum Y_i^2}{\sigma^2} \sim \chi^2_{2n} \implies \sigma \in \left[\sqrt{\frac{\sum Y_i^2}{\chi^2_{2n,\,1-\alpha/2}}};\; \sqrt{\frac{\sum Y_i^2}{\chi^2_{2n,\,\alpha/2}}}\right]$.`
                  ],
                  pitfalls: r`Na Log-Normal, o pivotal $t_{n-1}$ vale para $\overline{\ln Y}$, nunca para $\bar{Y}$; na Gama, $\hat{\alpha}$ exige solução numérica (digama); na Inversa Gaussiana, $\hat{\mu} = \bar{Y}$ é fechado.`,
                  shortcut: r`Na Rayleigh($\sigma$), lembre que $Y_i^2/\sigma^2 \sim \chi^2_2$, logo a soma $\sum Y_i^2/\sigma^2 \sim \chi^2_{2n}$ dá um IC exato!`
                }
              }
            ]
          },
          {
            id: 'i7_d2',
            shortTitle: 'Testes de Hipóteses e Poder',
            title: 'Degrau 2 · Fundamentos de Testes de Hipóteses, Erros Tipo I/II e Poder',
            concept: {
              body: r`<p>Em um teste de $H_0: \theta = \theta_0$ contra $H_1: \theta \neq \theta_0$:</p>
              <ul>
                <li><strong>Erro Tipo I ($\alpha$)</strong>: rejeitar $H_0$ quando $H_0$ é verdadeira. O nível de significância $\alpha = P(\text{Rejeitar } H_0 \mid H_0)$ fixa a <strong>região crítica</strong>.</li>
                <li><strong>Erro Tipo II ($\beta$)</strong>: não rejeitar $H_0$ quando $H_1$ é verdadeira ($\theta = \theta_1$).</li>
                <li><strong>Poder do Teste ($\pi(\theta_1) = 1 - \beta$)</strong>: probabilidade de rejeitar $H_0$ corretamente quando $\theta = \theta_1$: $\pi(\theta_1) = P(\text{Amostra cair na Região Crítica} \mid \theta = \theta_1)$.</li>
              </ul>`,
              intuition: r`Você usa $H_0$ para construir a cerca (região crítica de tamanho $\alpha$). Depois, para calcular o poder em um valor específico $\theta_1$ de $H_1$, você troca a distribuição para $\theta_1$ e mede quanta massa cai fora da cerca!`,
              shortcut: r`<strong>Regra dos dois erros padrão no Poder:</strong> use $EP_0$ (sob $H_0$) para construir a região crítica; depois TROQUE para $EP_1$ (sob $H_1$) para calcular o Poder $1-\beta$!`
            },
            example: {
              title: 'Exemplo Guiado · Poder do Teste Binomial (H₀: p = 0,5 em p = 0,8)',
              body: r`<p>Para $X \sim \text{Bin}(n=25, p)$ e $\alpha = 0{,}05$ ($z_{0{,}025} = 1{,}96$), testamos $H_0: p = 0{,}5$ vs $H_1: p \neq 0{,}5$.</p>
              <p><strong>1. Região Crítica (sob $H_0$)</strong>: $EP_0 = \sqrt{\frac{0{,}5\cdot 0{,}5}{25}} = 0{,}10$. Rejeitamos $H_0$ se $|\hat{p} - 0{,}5| > 1{,}96(0{,}10) = 0{,}196$, isto é, $\hat{p} < 0{,}304$ ou $\hat{p} > 0{,}696$.</p>
              <p><strong>2. Poder em $p = 0{,}8$</strong>: agora $EP_1 = \sqrt{\frac{0{,}8\cdot 0{,}2}{25}} = 0{,}08$. Logo:</p>
              $$\text{Poder}(0{,}8) = P(\hat{p} < 0{,}304 \mid p=0{,}8) + P(\hat{p} > 0{,}696 \mid p=0{,}8) \approx 0 + P\left(Z > \frac{0{,}696 - 0{,}8}{0{,}08}\right) = P(Z > -1{,}30) \approx 90{,}3\%.$$`
            },
            fixations: [
              {
                id: 'i7_d2_f1',
                level: 1,
                source: 'Aquecimento · Trade-off α, β e n',
                prompt: r`Em um teste de hipóteses com nível $\alpha$ fixo, o que acontece com o Erro Tipo II ($\beta$) e com o Poder ($1-\beta$) quando aumentamos o tamanho amostral $n$?`,
                hints: [
                  r`Aumentar $n$ estreita as distribuições de $\hat{\theta}$ tanto sob $H_0$ quanto sob $H_1$, diminuindo a sobreposição entre elas.`
                ],
                options: [
                  r`$\beta$ aumenta e o poder diminui, pois mais dados aumentam o ruído.`,
                  r`$\beta$ diminui e o poder ($1-\beta$) aumenta, sem precisar aumentar $\alpha$.`,
                  r`Tanto $\alpha$ quanto $\beta$ permanecem idênticos, pois dependem só de $\theta_1 - \theta_0$.`,
                  r`O poder vai a $\alpha$ quando $n \to \infty$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Com $\alpha$ fixo, só é possível reduzir simultaneamente a sobreposição sob $H_1$ aumentando a informação amostral $n$.`,
                  steps: [
                    r`A distância crítica encolhe como $1/\sqrt{n}$ em torno de $\theta_0$, enquanto o erro padrão sob $\theta_1$ também cai como $1/\sqrt{n}$.`,
                    r`Assim, a distribuição sob $\theta_1$ afasta-se em unidades de desvio padrão da região de aceitação, reduzindo $\beta$ e elevando o poder $1-\beta \to 1$.`
                  ],
                  pitfalls: r`Para $n$ fixo, reduzir $\alpha$ aumenta $\beta$; mas aumentando $n$ com $\alpha$ fixo, $\beta$ cai e o poder sobe.`,
                  shortcut: r`Com $\alpha$ fixo, aumentar $n$ encolhe o erro padrão ($1/\sqrt{n}$), reduzindo $\beta$ e aumentando o poder $1-\beta$!`
                }
              },
              {
                id: 'i7_d2_f2',
                level: 2,
                source: 'Aplicação · Poder do Teste Binomial em p = 0,8',
                prompt: r`No teste bilateral $H_0: p = 0{,}5$ vs $H_1: p \neq 0{,}5$ com $n = 100$ e $\alpha = 0{,}05$ ($z_{0{,}025} = 1{,}96$), qual é o erro padrão usado para achar a região crítica vs. o erro padrão usado para calcular o poder em $p = 0{,}8$?`,
                hints: [
                  r`A região crítica é calibrada supondo $H_0$ ($p=0{,}5$) verdadeira.`,
                  r`O poder em $p=0{,}8$ é uma probabilidade calculada supondo $p=0{,}8$ verdadeiro.`
                ],
                options: [
                  r`Ambos usam $\sqrt{\hat{p}(1-\hat{p})/100}$ diretamente.`,
                  r`Região crítica usa $EP_1 = 0{,}04$; poder usa $EP_0 = 0{,}05$.`,
                  r`O poder é igual a $1 - \alpha = 0{,}95$ independentemente de $p = 0{,}8$.`,
                  r`Região crítica usa $EP_0 = \sqrt{0{,}5\cdot 0{,}5/100} = 0{,}05$ (corte $\hat{p} > 0{,}598$); poder em $p=0{,}8$ usa $EP_1 = \sqrt{0{,}8\cdot 0{,}2/100} = 0{,}04$ (dando $z = \frac{0{,}598-0{,}8}{0{,}04} = -5{,}05 \implies \text{Poder} > 99{,}99\%$).`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Um erro clássico no cálculo de poder é esquecer de trocar a variância de $p_0(1-p_0)$ para $p_1(1-p_1)$ ao avaliar a probabilidade sob $H_1$.`,
                  steps: [
                    r`Sob $H_0: p = 0{,}5$, $EP_0 = \sqrt{0{,}25/100} = 0{,}05$, logo rejeitamos se $\hat{p} < 0{,}402$ ou $\hat{p} > 0{,}598$.`,
                    r`Sob $p = 0{,}8$, $EP_1 = \sqrt{0{,}16/100} = 0{,}04$, então $P(\hat{p} > 0{,}598 \mid p=0{,}8) \approx P(Z > -5{,}05) > 99{,}99\%$.`
                  ],
                  pitfalls: r`Confundir Poder ($1-\beta$) com Confiança ($1-\alpha$) ou usar $EP_0$ nos dois passos.`,
                  shortcut: r`Região crítica = $EP_0 = \sqrt{0{,}5\cdot 0{,}5/n}$; Poder em $p_1$ = $EP_1 = \sqrt{p_1(1-p_1)/n}$!`
                }
              }
            ]
          },
          {
            id: 'i7_d3',
            shortTitle: 'Wald, TRV e Escore',
            title: 'Degrau 3 · A Tríade Assintótica via EMV: Wald, TRV (Deviance) e Escore',
            concept: {
              body: r`<p>Para testar $H_0: \theta = \theta_0$ vs $H_1: \theta \neq \theta_0$ em modelos regulares, há três testes equivalentes assintoticamente ($\xrightarrow{d} \chi^2_1$ sob $H_0$):</p>
              <ul>
                <li><strong>Teste de Wald</strong>: $W = (\hat{\theta} - \theta_0)^2 \, I_n(\hat{\theta})$ (mede a distância horizontal entre $\hat{\theta}$ e $\theta_0$ ponderada pela curvatura em $\hat{\theta}$).</li>
                <li><strong>Teste da Razão de Verossimilhanças (TRV / Deviance)</strong>: $D = -2\ln\Lambda = 2\big[\ell(\hat{\theta}) - \ell(\theta_0)\big]$ (mede a distância vertical na log-verossimilhança).</li>
                <li><strong>Teste Escore (Rao)</strong>: $S = \frac{[U(\theta_0)]^2}{I_n(\theta_0)}$, onde $U(\theta_0) = \ell'(\theta_0)$ (mede a inclinação da log-verossimilhança no ponto nulo $\theta_0$ — <strong>não exige calcular o EMV $\hat{\theta}$!</strong>).</li>
              </ul>`,
              intuition: r`Imagine o pico da montanha $\ell(\hat{\theta})$ e o ponto $\theta_0$: <strong>Wald</strong> mede quanto $\hat{\theta}$ está longe de $\theta_0$ no chão; <strong>TRV</strong> mede o quanto você desce de altitude; <strong>Escore</strong> mede o quão íngreme é a ladeira em $\theta_0$.`,
              shortcut: r`<strong>Mapa da Tríade Assintótica:</strong> não quer achar $\hat{\theta}$? <strong>Escore</strong>. Quer invariância a reparametrizações? <strong>TRV (Deviance)</strong>. Já tem $\hat{\theta}$ e $I_n(\hat{\theta})$? <strong>Wald</strong>.`
            },
            visualizer: { type: 'powerTest' },
            example: {
              title: 'Exemplo Guiado · Tríade na Poisson(λ) para H₀: λ = λ₀',
              body: r`<p>Na $\text{Poisson}(\lambda)$ temos $\hat{\lambda} = \bar{Y}$, $U(\lambda) = \frac{n\bar{Y}}{\lambda} - n = \frac{n(\bar{Y}-\lambda)}{\lambda}$ e $I_n(\lambda) = \frac{n}{\lambda}$.</p>
              <ul>
                <li><strong>Wald</strong>: $W = (\bar{Y}-\lambda_0)^2 \frac{n}{\bar{Y}}$.</li>
                <li><strong>Escore</strong>: $S = \frac{[n(\bar{Y}-\lambda_0)/\lambda_0]^2}{n/\lambda_0} = \frac{n(\bar{Y}-\lambda_0)^2}{\lambda_0}$.</li>
                <li><strong>TRV (Deviance)</strong>: $D = 2n\left[\bar{Y}\ln\left(\frac{\bar{Y}}{\lambda_0}\right) - (\bar{Y} - \lambda_0)\right]$.</li>
              </ul>
              <p>Rejeita-se $H_0$ ao nível $\alpha$ se a estatística escolhida superar $\chi^2_{1,\, 1-\alpha}$ (ex: $3{,}841$ para $\alpha=5\%$).</p>`
            },
            fixations: [
              {
                id: 'i7_d3_f1',
                level: 1,
                source: 'Aquecimento · Propriedades de Wald, TRV e Escore',
                prompt: r`Qual propriedade distingue corretamente os testes de Wald, da Razão de Verossimilhanças (TRV) e Escore?`,
                hints: [
                  r`Pense em qual teste avalia tudo apenas em $\theta_0$ e qual permanece igual mesmo se trocarmos $\theta$ por $\psi = \ln\theta$.`
                ],
                options: [
                  r`O teste de Wald não depende de $I_n(\theta)$ e o TRV exige $n < 10$.`,
                  r`Apenas o teste Escore é invariante a reparametrizações não-lineares, enquanto o TRV não é.`,
                  r`O teste Escore usa só $\theta_0$ (não exige encontrar $\hat{\theta}$); Wald usa $\hat{\theta}$; e o TRV é invariante a qualquer reparametrização bijetora $g(\theta)$.`,
                  r`Em amostras finitas, Wald, TRV e Escore produzem sempre exatamente o mesmo valor numérico.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Embora tenham a mesma distribuição limite $\chi^2_1$ quando $n \to \infty$, os três testes diferem em custo computacional e invariância finita.`,
                  steps: [
                    r`<strong>Escore</strong>: avalia $U(\theta_0)$ e $I_n(\theta_0)$ apenas sob $H_0$, útil quando o EMV irrestrito é difícil de otimizar.`,
                    r`<strong>TRV</strong>: compara $\sup_\theta \ell(\theta)$ com $\ell(\theta_0)$, logo uma reparametrização $\psi = g(\theta)$ deixa ambos os valores de $\ell$ intactos (invariante!).`,
                    r`<strong>Wald</strong>: depende da parametrização em amostras finitas (testar $\sigma=1$ vs $\sigma^2=1$ muda o valor de $W$!).`
                  ],
                  pitfalls: r`Achar que $W = D = S$ exatamente para $n$ finito (em geral são números distintos, embora próximos quando $n$ é grande).`,
                  shortcut: r`<strong>Escore</strong> = sem $\hat{\theta}$; <strong>TRV</strong> = invariante a reparametrizações; <strong>Wald</strong> = depende da parametrização em amostras finitas.`
                }
              },
              {
                id: 'i7_d3_f2',
                level: 2,
                source: 'Aplicação · TRV na Exponencial(λ)',
                prompt: r`Para $Y_1,\dots,Y_n \stackrel{\text{iid}}{\sim} \text{Exp}(\lambda)$ ($f(y;\lambda)=\lambda e^{-\lambda y}$), qual é a estatística do Teste da Razão de Verossimilhanças $D = 2[\ell(\hat{\lambda}) - \ell(\lambda_0)]$ para $H_0: \lambda = \lambda_0$ vs $H_1: \lambda \neq \lambda_0$?`,
                hints: [
                  r`Escreva $\ell(\lambda) = n\ln\lambda - \lambda \sum y_i$ e lembre que $\sum y_i = n\bar{Y} = n/\hat{\lambda}$.`
                ],
                options: [
                  r`$D = 2n\left[\ln\left(\frac{\lambda_0}{\hat{\lambda}}\right) + \frac{\hat{\lambda}}{\lambda_0}\right]$`,
                  r`$D = \frac{n(\hat{\lambda} - \lambda_0)^2}{\lambda_0^2}$`,
                  r`$D = n\left(\frac{\hat{\lambda}}{\lambda_0} - 1\right)^2$`,
                  r`$D = 2n\left[\ln\left(\frac{\hat{\lambda}}{\lambda_0}\right) + \frac{\lambda_0}{\hat{\lambda}} - 1\right] \stackrel{\text{ass}}{\sim} \chi^2_1$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Substituímos $\sum y_i = n/\hat{\lambda}$ em $\ell(\hat{\lambda}) - \ell(\lambda_0)$ e multiplicamos por $2$.`,
                  steps: [
                    r`$\ell(\hat{\lambda}) = n\ln\hat{\lambda} - \hat{\lambda}(n/\hat{\lambda}) = n\ln\hat{\lambda} - n$.`,
                    r`$\ell(\lambda_0) = n\ln\lambda_0 - \lambda_0(n/\hat{\lambda}) = n\ln\lambda_0 - n\frac{\lambda_0}{\hat{\lambda}}$.`,
                    r`Logo $D = 2[\ell(\hat{\lambda}) - \ell(\lambda_0)] = 2n\left[\ln\left(\frac{\hat{\lambda}}{\lambda_0}\right) + \frac{\lambda_0}{\hat{\lambda}} - 1\right] \ge 0$, com $D \xrightarrow{d} \chi^2_1$ sob $H_0$.`
                  ],
                  pitfalls: r`Note que $\frac{n(\hat{\lambda}-\lambda_0)^2}{\lambda_0^2}$ é o teste Escore (e com $\hat{\lambda}^2$ no denominador é Wald), não o TRV!`,
                  shortcut: r`TRV sempre começa com $2[\ell(\hat{\theta}) - \ell(\theta_0)]$; na Exp($\lambda$) tem um $\ln(\hat{\lambda}/\lambda_0)$ e fator $2n$!`
                }
              }
            ]
          }
        ],
        complexes: [
          {
            id: 'i7_cx1',
            title: 'Teste Escore para σ = 1 na Normal e Melhorias Finitas',
            represents: 'Arquétipo: Teste Escore com parâmetro de perturbação μ e calibração finita',
            statement: r`Seja $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} N(\mu, \sigma^2)$ com $\mu$ desconhecido (parâmetro de perturbação). Desejamos construir um teste Escore para $H_0: \sigma = 1$ (isto é, $\sigma^2 = 1$) contra $H_1: \sigma \neq 1$.`,
            checkpoints: [
              {
                id: 'i7_cx1_s1',
                title: 'Etapa 1: Escore perfilado sob H₀ (μ̂₀ = Ȳ)',
                prompt: r`Parametrizando em $\theta = (\mu, v)$ com $v = \sigma^2$, a log-verossimilhança é $\ell(\mu, v) = -\frac{n}{2}\ln(2\pi v) - \frac{1}{2v}\sum(y_i - \mu)^2$. Avaliando sob $H_0$ ($v_0 = 1$, $\hat{\mu}_0 = \bar{Y}$), quanto vale o componente escore $U_v(\hat{\mu}_0, 1)$?`,
                hints: [
                  r`Derive $\ell(\mu, v)$ parcialmente em relação a $v$.`,
                  r`Substitua $\mu = \bar{Y}$ e $v = 1$, escrevendo $\sum(Y_i-\bar{Y})^2 = n\hat{\sigma}^2$.`
                ],
                options: [
                  r`$U_v(\bar{Y}, 1) = \frac{n}{2}\left(\hat{\sigma}^2 - 1\right)$, onde $\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (Y_i - \bar{Y})^2$`,
                  r`$U_v(\bar{Y}, 1) = n(\bar{Y} - 1)$`,
                  r`$U_v(\bar{Y}, 1) = \frac{n}{2}(1 - \hat{\sigma}^2)^2$`,
                  r`$U_v(\bar{Y}, 1) = \sum (Y_i - \bar{Y})$`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`Na Normal, $\mu$ e $\sigma^2$ são ortogonais na matriz de Informação de Fisher ($I_{\mu v} = 0$), então o EMV restrito de $\mu$ sob $H_0$ continua sendo $\bar{Y}$.`,
                  steps: [
                    r`$\frac{\partial \ell}{\partial v} = -\frac{n}{2v} + \frac{1}{2v^2}\sum_{i=1}^n (y_i - \mu)^2$.`,
                    r`Em $(\mu, v) = (\bar{Y}, 1)$: $U_v(\bar{Y}, 1) = -\frac{n}{2} + \frac{n\hat{\sigma}^2}{2} = \frac{n}{2}(\hat{\sigma}^2 - 1)$.`
                  ],
                  pitfalls: r`Trocar $v=\sigma^2$ por $\sigma$ na derivada sem ajustar o fator $2\sigma$ (aqui derivar em $v=\sigma^2$ simplifica muito a álgebra!).`,
                  shortcut: r`Na Normal, $\mu$ e $\sigma^2$ são ortogonais ($I_{\mu v}=0$), então o EMV restrito de $\mu$ sob $H_0$ continua sendo $\bar{Y}$!`
                }
              },
              {
                id: 'i7_cx1_s2',
                title: 'Etapa 2: Estatística Escore S e comportamento em amostras pequenas',
                prompt: r`Sabendo que $I_{vv}(\mu, v) = \frac{n}{2v^2}$ e $I_{\mu v} = 0$, obtemos $S = \frac{U_v(\bar{Y}, 1)^2}{I_{vv}(\bar{Y}, 1)} = \frac{n}{2}(\hat{\sigma}^2 - 1)^2 \stackrel{\text{ass}}{\sim} \chi^2_1$. Por que esse teste pode ter nível empírico distorcido quando $n$ é pequeno?`,
                hints: [
                  r`Lembre que $\hat{\sigma}^2$ usa divisor $n$ (viciado: $E[\hat{\sigma}^2] = \frac{n-1}{n}\sigma^2$).`,
                  r`Além disso, $n\hat{\sigma}^2 \sim \chi^2_{n-1}$ é assimétrica à direita para $n$ pequeno, afastando a cauda da aproximação Normal/$\chi^2_1$.`
                ],
                options: [
                  r`Porque $\bar{Y}$ é inconsistente para $\mu$ quando $\sigma = 1$.`,
                  r`Porque $\hat{\sigma}^2$ tem viés $-\frac{1}{n}$ em amostras finitas e distribuição $\chi^2_{n-1}$ assimétrica (não Normal), fazendo o erro Tipo I empírico diferir de $\alpha$ para $n$ pequeno.`,
                  r`Porque a matriz de Informação de Fisher na Normal é zero.`,
                  r`Porque sob $H_0$ a estatística $S$ converge para $N(0,1)$ em vez de $\chi^2_1$.`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`A aproximação assintótica $\chi^2_1$ supõe $n$ grande o suficiente para a normalidade de $\hat{\sigma}^2$, o que demora devido à assimetria da $\chi^2_{n-1}$ e ao divisor $n$ em vez de $n-1$.`,
                  steps: [
                    r`<strong>Passo 1 (Viés de $\hat{\sigma}^2$):</strong> Como $n\hat{\sigma}^2/\sigma^2 \sim \chi^2_{n-1}$, sob $H_0$ ($\sigma^2=1$) temos $E[\hat{\sigma}^2] = \frac{n-1}{n} < 1$ (viés de $-1/n$).`,
                    r`<strong>Passo 2 (Assimetria):</strong> Para $n$ pequeno, a distribuição $\chi^2_{n-1}$ é fortemente assimétrica à direita, fazendo o Erro Tipo I empírico da estatística $S$ divergir do $\alpha$ nominal.`
                  ],
                  pitfalls: r`Assumir que todo teste assintótico mantém exatamente o nível $\alpha$ nominal para $n=10$ ou $n=15$.`,
                  shortcut: r`Testes assintóticos baseados em $\hat{\sigma}^2$ (como o Escore $S$) têm distorção em $n$ pequeno por causa do divisor $n$ e da assimetria da $\chi^2_{n-1}$!`
                }
              },
              {
                id: 'i7_cx1_s3',
                title: 'Etapa 3: Como melhorar o teste para σ = 1 na Normal?',
                prompt: r`Qual sugestão teórica melhora diretamente a qualidade (tamanho e/ou aproximação) desse teste para $H_0: \sigma = 1$ na Normal?`,
                hints: [
                  r`Na Normal, conhecemos a distribuição EXATA de $(n-1)S^2/\sigma^2$! Além disso, transformar $\psi = \ln\sigma^2$ estabiliza e simetriza a verossimilhança.`,
                  r`Em amostras pequenas da Normal, o teste exato com $\chi^2_{n-1}$ evita a distorção da aproximação assintótica.`],
                options: [
                  r`Trocar o teste Escore pela estatística $\bar{Y}$, que não depende de $\sigma$.`,
                  r`Substituir $n$ por $n/2$ na fórmula de $S$ mantendo o quantil da $\chi^2_1$.`,
                  r`Usar o teste exato baseado no pivotal $(n-1)S^2 \sim \chi^2_{n-1}$ (ou, assintoticamente, usar o TRV / reparametrizar para $\ln\sigma^2$ / aplicar correção de Bartlett ou bootstrap).`,
                  r`Ignorar $\mu$ fixando $\mu = 0$ mesmo quando $\mu$ é desconhecido.`
                ],
                correctIndex: 2,
                explanation: {
                  idea: r`Na família Normal há uma estatística pivotal exata $\chi^2_{n-1}$; em modelos sem pivotal exato, reparametrização logarítmica, TRV ou correção de Bartlett aceleram a convergência.`,
                  steps: [
                    r`<strong>Melhoria exata</strong>: rejeitar $H_0$ quando $(n-1)S^2 < \chi^2_{n-1,\,\alpha/2}$ ou $> \chi^2_{n-1,\,1-\alpha/2}$ (nível exato $\alpha$ para qualquer $n \ge 2$!).`,
                    r`<strong>Melhoria assintótica</strong>: usar $\psi = \ln(\sigma^2)$ (verossimilhança muito mais simétrica) ou TRV com correção de Bartlett.`
                  ],
                  pitfalls: r`Fixar $\mu = 0$ quando $\mu$ é desconhecido contamina $S^2$ com $(\bar{Y}-0)^2$, destruindo o controle do Erro Tipo I!`,
                  shortcut: r`Melhorias para testar $\sigma = 1$ na Normal: (1) Teste exato $(n-1)S^2 \sim \chi^2_{n-1}$; ou (2) Reparametrizar em $\ln\sigma^2$ / aplicar TRV com correção de Bartlett.`
                }
              }
            ]
          },
          {
            id: 'i7_cx2',
            title: 'IC via Deviance e Modelos Assimétricos',
            represents: 'Arquétipo: IC por Verossimilhança Perfilada/Deviance e Inversa Gaussiana',
            statement: r`Em modelos assimétricos positivos ($\theta > 0$), o IC de Wald $\hat{\theta} \pm z_{\alpha/2}\text{EP}(\hat{\theta})$ costuma falhar em amostras moderadas. Vamos comparar sua alternativa via Deviance e revisar o EMV da Inversa Gaussiana.`,
            checkpoints: [
              {
                id: 'i7_cx2_s1',
                title: 'Etapa 1: Definição do IC pela Deviance (Razão de Verossimilhanças)',
                prompt: r`Como é definido o Intervalo de Confiança $(1-\alpha)$ baseado na função Deviance para um parâmetro escalar $\theta$?`,
                hints: [
                  r`Inverta o Teste da Razão de Verossimilhanças: inclua no IC todos os $\theta_0$ que NÃO seriam rejeitados ao nível $\alpha$.`,
                  r`Para $95\%$ de confiança, o quantil de corte é $\chi^2_{1,\, 0{,}95} \approx 3{,}841$.`],
                options: [
                  r`$\{\theta : \ell(\theta) \ge \chi^2_{1,\,1-\alpha}\}$`,
                  r`$\{\theta : |\theta - \hat{\theta}| \le \chi^2_{1,\,1-\alpha}\}$`,
                  r`$\{\theta : \ell(\hat{\theta}) - \ell(\theta) \le z_{\alpha/2}\}$`,
                  r`$\{\theta : 2[\ell(\hat{\theta}) - \ell(\theta)] \le \chi^2_{1,\, 1-\alpha}\}$`
                ],
                correctIndex: 3,
                explanation: {
                  idea: r`Dualidade IC–Teste: o IC $(1-\alpha)$ é o conjunto de valores $\theta$ não rejeitados pelo TRV de nível $\alpha$.`,
                  steps: [
                    r`Como $D(\theta) = 2[\ell(\hat{\theta}) - \ell(\theta)] \stackrel{\text{ass}}{\sim} \chi^2_1$ quando $\theta$ é o verdadeiro parâmetro, mantemos todo $\theta$ tal que $D(\theta) \le \chi^2_{1,\, 1-\alpha}$.`,
                    r`Para $95\%$ de confiança, o corte na log-verossimilhança relativa $r(\theta) = \ell(\theta) - \ell(\hat{\theta})$ é $r(\theta) \ge -3{,}841/2 \approx -1{,}92$.`
                  ],
                  pitfalls: r`Esquecer o fator $2$ na frente de $\ell(\hat{\theta}) - \ell(\theta)$ dobra erroneamente a largura na escala da log-verossimilhança.`,
                  shortcut: r`IC pela Deviance $95\%$: corte na curva $2[\ell(\hat{\theta})-\ell(\theta)] \le 3{,}841$, ou seja, $\ell(\hat{\theta}) - \ell(\theta) \le 1{,}92$!`
                }
              },
              {
                id: 'i7_cx2_s2',
                title: 'Etapa 2: Vantagem estrutural do IC da Deviance',
                prompt: r`Por que o IC da Deviance em modelos como Exponencial($\lambda$) ou Poisson($\lambda$) nunca produz limite inferior negativo ($\lambda \le 0$)?`,
                hints: [
                  r`O que acontece com $\ell(\lambda)$ quando $\lambda \to 0^+$ (se há pelo menos uma observação positiva)?`,
                  r`Como $\ell(\lambda) \to -\infty$ quando $\lambda \to 0^+$, nenhum valor $\lambda \le 0$ satisfaz $D(\lambda) \le 3{,}841$.`],
                options: [
                  r`Porque a curva $\ell(\lambda)$ só é definida para $\lambda > 0$ e tende a $-\infty$ na fronteira $\lambda \to 0^+$, logo a região $2[\ell(\hat{\lambda})-\ell(\lambda)] \le c$ fica estritamente contida em $(0, \infty)$.`,
                  r`Porque truncamos manualmente qualquer limite negativo para zero no final.`,
                  r`Porque a Deviance é sempre um intervalo simétrico em torno de $\hat{\lambda}$.`,
                  r`Porque o IC da Deviance coincide exatamente com o IC de Wald.`
                ],
                correctIndex: 0,
                explanation: {
                  idea: r`A verossimilhança carrega automaticamente as fronteiras e a assimetria do espaço paramétrico.`,
                  steps: [
                    r`Na Exponencial, $\ell(\lambda) = n\ln\lambda - \lambda\sum y_i \to -\infty$ quando $\lambda \to 0^+$ ou $\lambda \to +\infty$.`,
                    r`Logo os cortes horizontais de $2[\ell(\hat{\lambda})-\ell(\lambda)] = \chi^2_{1,\,1-\alpha}$ são necessariamente positivos e assimétricos.`
                  ],
                  pitfalls: r`Achar que o IC da Deviance é simétrico — justamente sua força é respeitar a assimetria da verossimilhança!`,
                  shortcut: r`Como $\ell(\lambda) \to -\infty$ na fronteira $\lambda \to 0^+$, o corte da Deviance fica estritamente dentro de $(0, \infty)$!`
                }
              },
              {
                id: 'i7_cx2_s3',
                title: 'Etapa 3: EMV na Inversa Gaussiana(μ, σ²)',
                prompt: r`Na distribuição Inversa Gaussiana com $f(y;\mu,\sigma^2) = \left(\frac{1}{2\pi\sigma^2 y^3}\right)^{1/2} \exp\left\{-\frac{(y-\mu)^2}{2\mu^2\sigma^2 y}\right\}$ ($y > 0$), quais são os EMVs de $\mu$ e $\sigma^2$?`,
                hints: [
                  r`Escreva $\ell(\mu,\sigma^2)$, derive em $\mu$ (notando $\frac{(y_i-\mu)^2}{\mu^2 y_i} = \frac{y_i}{\mu^2} - \frac{2}{\mu} + \frac{1}{y_i}$) e depois em $\sigma^2$.`,
                  r`Agrupe $\sum (y_i - \bar{Y})^2 / (\bar{Y}^2 y_i)$ abrindo o quadrado do numerador.`],
                options: [
                  r`$\hat{\mu} = \left(\frac{1}{n}\sum \frac{1}{Y_i}\right)^{-1}$ e $\hat{\sigma}^2 = \frac{1}{n}\sum (Y_i - \bar{Y})^2$`,
                  r`$\hat{\mu} = \bar{Y}$ e $\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n \left(\frac{1}{Y_i} - \frac{1}{\bar{Y}}\right)$`,
                  r`Não existe forma fechada para $\hat{\mu}$ nem para $\hat{\sigma}^2$`,
                  r`$\hat{\mu} = \overline{\ln Y}$ e $\hat{\sigma}^2 = \bar{Y}^2$`
                ],
                correctIndex: 1,
                explanation: {
                  idea: r`Expandindo $(y_i-\mu)^2/(\mu^2 y_i)$, a derivada em $\mu$ isola $\bar{Y}$, e o EMV de $\sigma^2$ mede a discrepância harmônica média.`,
                  steps: [
                    r`$\frac{\partial \ell}{\partial \mu} = -\frac{1}{2\sigma^2}\sum\left(-\frac{2y_i}{\mu^3} + \frac{2}{\mu^2}\right) = 0 \implies \hat{\mu} = \bar{Y}$.`,
                    r`$\frac{\partial \ell}{\partial (\sigma^2)} = -\frac{n}{2\sigma^2} + \frac{1}{2\sigma^4}\sum \frac{(y_i-\hat{\mu})^2}{\hat{\mu}^2 y_i} = 0$.`,
                    r`Como $\sum \frac{(y_i-\bar{Y})^2}{\bar{Y}^2 y_i} = \sum\left(\frac{y_i}{\bar{Y}^2} - \frac{2}{\bar{Y}} + \frac{1}{y_i}\right) = \frac{n}{\bar{Y}} - \frac{2n}{\bar{Y}} + \sum\frac{1}{y_i}$, obtemos $\hat{\sigma}^2 = \frac{1}{n}\sum \left(\frac{1}{Y_i} - \frac{1}{\bar{Y}}\right)$.`
                  ],
                  pitfalls: r`Usar a variância amostral comum $\frac{1}{n}\sum(Y_i-\bar{Y})^2$ como se fosse Normal; na Inversa Gaussiana o termo de dispersão é a diferença dos recíprocos.`,
                  shortcut: r`Na Inversa Gaussiana, $\hat{\mu} = \bar{Y}$ (igual à Normal!), e $\hat{\sigma}^2 = \frac{1}{n}\sum\left(\frac{1}{Y_i} - \frac{1}{\bar{Y}}\right)$!`
                }
              }
            ]
          }
        ]
      }
    ],

    // =========================================================================
    // CONCEITOS & INTERPRETAÇÕES (INFERÊNCIA)
    // =========================================================================
    interpretations: {
      cards: [
        {
          title: '1. Intervalo de Confiança (IC)',
          topic: 'Intervalos de Confiança',
          meaning: r`Um $\text{IC}[\mu;\; 0{,}95] = [21{,}5;\; 32{,}5]$ significa que o <strong>procedimento</strong> utilizado acerta o verdadeiro parâmetro $\mu$ em $95\%$ das amostras repetidas. Após observar os dados, temos $95\%$ de confiança de que este intervalo específico contenha $\mu$.`,
          goodModel: r`"Com $95\%$ de confiança, a verdadeira média populacional $\mu$ está contida entre $21{,}5$ e $32{,}5$ (pois o método gera intervalos que contêm $\mu$ em $95\%$ das repetições do experimento)."`,
          badTrap: r`NUNCA escreva: "Há $95\%$ de probabilidade de $\mu$ estar entre $21{,}5$ e $32{,}5$" (errado: $\mu$ é fixo!) nem "$95\%$ dos dados da população estão entre $21{,}5$ e $32{,}5$" (errado: o IC é para a média, não para os indivíduos!).`
        },
        {
          title: '2. Parâmetro vs. Estimador vs. Estimativa vs. Dist. Amostral',
          topic: 'Fundamentos',
          meaning: r`<strong>Parâmetro</strong>: número fixo e desconhecido da população ($\mu, p, \sigma^2$). <strong>Estimador</strong>: variável aleatória definida antes da coleta ($\bar{Y}, \hat{p}, S^2$). <strong>Estimativa</strong>: valor numérico obtido após coletar uma amostra específica. <strong>Distribuição Amostral</strong>: distribuição de probabilidade do estimador ao variar as amostras.`,
          goodModel: r`"No estudo da vacina: População = todos os vacinados; Parâmetro = $p$ (proporção real de imunizados); Estimador = $\hat{p} = X/25$; Estimativa = valor observado $\hat{p}_{obs}$ na amostra de 25; Dist. Amostral = $\hat{p} \approx \text{Bin}(25, p)/25$."`,
          badTrap: r`Não confunda estimador ($\hat{p}$, que tem variância) com estimativa (um número fixo como $0{,}72$), nem diga que o parâmetro é $0{,}80$ sem avisar que $0{,}80$ é o valor hipotético afirmado pelo fabricante.`
        },
        {
          title: '3. Erro Padrão vs. Desvio Padrão Populacional',
          topic: 'Distribuições Amostrais',
          meaning: r`$\sigma$ mede a dispersão de <strong>um indivíduo</strong>; $\sigma/\sqrt{n}$ (erro padrão) mede a dispersão da <strong>média de $n$ indivíduos</strong>. Quanto maior $n$, mais estreita é a distribuição de $\bar{Y}$.`,
          goodModel: r`"Embora uma nota individual de $1200$ no GRE ($z=0{,}75$) seja comum, uma média de $1200$ para $n=25$ alunos ($EP = 200/\sqrt{25} = 40$, $z=3{,}75$) seria extremamente incomum numa amostra aleatória."`,
          badTrap: r`Não usar $\sigma$ no lugar de $\sigma/\sqrt{n}$ ao calcular probabilidades sobre $\bar{Y}$!`
        },
        {
          title: '4. Probabilidades Extremas sob Hipótese (t, χ², F)',
          topic: 'Pivotais e Testes',
          meaning: r`Quando calculamos $P(S_A^2/S_B^2 \ge 2{,}5 \mid \sigma_A^2 = \sigma_B^2) \approx 0{,}032$, estamos medindo quão raro seria observar um resultado tão extremo <strong>se a hipótese fosse verdadeira</strong>.`,
          goodModel: r`"Se as variâncias das duas turmas fossem iguais, a chance de observar uma razão $s_A^2/s_B^2 \ge 2{,}5$ por puro acaso seria de apenas $3{,}2\%$. Como é baixa, há evidência estatística de que a variabilidade das notas difere entre os professores."`,
          badTrap: r`NUNCA escreva: "A probabilidade de $\sigma_A^2 = \sigma_B^2$ é $3{,}2\%$". A probabilidade é dos dados dada a hipótese, não da hipótese!`
        },
        {
          title: '5. Viés vs. EQM (Trade-off)',
          topic: 'Propriedades de Estimadores',
          meaning: r`Um estimador não-viciado acerta o parâmetro <strong>em média</strong> ($E[\hat{\theta}] = \theta$), mas pode ter variância alta. O EQM combina os dois erros: $\text{EQM} = \text{Var} + \text{Viés}^2$.`,
          goodModel: r`"Embora $\hat{\sigma}_1^2$ (divisor $n$) seja viciado para $\sigma^2$, seu EQM é menor que o de $\hat{\sigma}_2^2$ (divisor $n-1$) na Normal, pois sua redução de variância compensa o pequeno viés."`,
          badTrap: r`Não ache que "não-viciado = sempre melhor". Um estimador viciado pode ter menor EQM (ex: $\hat{\sigma}_1^2$ com divisor $n$, $Y_{(n)}$ na Uniforme, ou $(Y+1)/(n+2)$ perto de $p=1/2$).`
        },
        {
          title: '6. Consistência (n → ∞) vs. Não-Viesamento',
          topic: 'Assintótica de Estimadores',
          meaning: r`Não-viesamento é propriedade de <strong>amostra finita</strong>; consistência é propriedade <strong>assintótica</strong> ($n \to \infty$, $\hat{\theta}_n \stackrel{P}{\to} \theta$). Um não implica o outro!`,
          goodModel: r`"A média das duas primeiras observações $(Y_1+Y_2)/2$ é não-viciada para $\mu$, mas não é consistente pois sua variância $\sigma^2/2$ não vai a zero. Já $Y_{(n)}$ em $U(0,\theta)$ é viciado, mas consistente."`,
          badTrap: r`Não diga que "todo estimador não-viciado é consistente" nem que "todo estimador consistente é não-viciado".`
        },
        {
          title: '7. Suficiência e Invariância do EMV',
          topic: 'Máxima Verossimilhança',
          meaning: r`Uma estatística suficiente $T(\mathbf{Y})$ resume toda a informação da amostra sobre $\theta$ sem perda. O EMV é invariante: para achar o EMV de $g(\theta)$, basta aplicar $g$ ao EMV $\hat{\theta}$.`,
          goodModel: r`"Como $\hat{\lambda} = \bar{X}$ é o EMV de $\lambda$ na Poisson, pela propriedade de invariância o EMV de $\phi = (1-e^{-\lambda})^5$ é simplesmente $\hat{\phi} = (1-e^{-\bar{X}})^5$."`,
          badTrap: r`Não confunda invariância do EMV com invariância de não-viesamento! Se $\hat{\theta}$ é não-viciado para $\theta$, $g(\hat{\theta})$ geralmente NÃO é não-viciado para $g(\theta)$ (ex: $\hat{\theta}=1/\bar{Y}$ na Exponencial).`
        },
        {
          title: '8. Informação de Fisher, Curvatura e LICR',
          topic: 'Informação de Fisher',
          meaning: r`$I(\theta) = -E[\ell_1''(\theta)]$ mede a <strong>curvatura esperada</strong> da log-verossimilhança. Quanto mais fechada/curva a verossimilhança em torno do pico, maior $I(\theta)$ e menor a variância assintótica $1/(n I(\theta))$ do EMV.`,
          goodModel: r`"Quando $n$ cresce, a log-verossimilhança torna-se mais concentrada (maior $I_n(\theta)$), fazendo com que a variância assintótica do EMV atinja o Limite Inferior de Cramér-Rao $\frac{1}{n I(\theta)}$."`,
          badTrap: r`Em modelos não-regulares onde o suporte depende de $\theta$ (como $U(0,\theta)$ ou $U(-\theta,\theta)$), as condições de regularidade do LICR e da normalidade assintótica padrão do EMV NÃO valem!`
        },
        {
          title: '9. p-valor e Decisão em Testes de Hipóteses',
          topic: 'Testes de Hipóteses',
          meaning: r`O <strong>p-valor</strong> é a probabilidade, supondo $H_0$ verdadeira, de obter uma estatística de teste tão ou mais extrema que a observada na amostra.`,
          goodModel: r`"Com $p\text{-valor} = 0{,}018 < \alpha = 0{,}05$, rejeitamos $H_0$: se $H_0$ fosse verdadeira, observar um desvio dessa magnitude ocorreria em apenas $1{,}8\%$ das amostras."`,
          badTrap: r`NUNCA escreva: "O p-valor é a probabilidade de $H_0$ ser verdadeira" nem "não rejeitar $H_0$ prova que $H_0$ é verdadeira".`
        },
        {
          title: '10. Poder do Teste (1 - β) e Erro Tipo II',
          topic: 'Poder e Amostra',
          meaning: r`O <strong>Erro Tipo II ($\beta$)</strong> é não rejeitar $H_0$ quando $\theta = \theta_1$ é falso para $H_0$. O <strong>Poder</strong> $\pi(\theta_1) = 1 - \beta$ é a chance de detectar esse efeito real.`,
          goodModel: r`"Com $n=25$ e $\alpha=5\%$, se a verdadeira proporção for $p = 0{,}8$, o teste tem poder de $90{,}3\%$ para rejeitar $H_0: p = 0{,}5$ (usando $EP_0$ para a região crítica e $EP_1$ para o poder)."`,
          badTrap: r`Não confunda Poder ($1-\beta$, calculado sob $H_1$) com Confiança ($1-\alpha$) e não use $p_0$ para calcular a variância na etapa do poder sob $p_1$!`
        },
        {
          title: '11. Wald vs. TRV (Deviance) vs. Escore',
          topic: 'Testes via EMV',
          meaning: r`Os três convergem para $\chi^2_d$ sob $H_0$, mas medem aspectos diferentes: <strong>Wald</strong> usa a distância $(\hat{\theta}-\theta_0)^2 I_n(\hat{\theta})$, <strong>TRV</strong> usa a queda vertical $2[\ell(\hat{\theta})-\ell(\theta_0)]$, e <strong>Escore</strong> usa a inclinação em $\theta_0$ sem precisar de $\hat{\theta}$.`,
          goodModel: r`"Optamos pelo TRV por ser invariante a reparametrizações e gerar ICs pela Deviance que respeitam a assimetria e as fronteiras do parâmetro; já o teste Escore evita otimizar o EMV sob a alternativa."`,
          badTrap: r`Não espere que Wald, TRV e Escore deem exatamente o mesmo valor em amostras finitas — e lembre que o teste de Wald muda se você reparametrizar $\theta$ para $g(\theta)$!`
        }
      ],
      quiz: [
        {
          id: 'interp_q1',
          level: 1,
          source: 'Conceito · IC',
          prompt: r`Um relatório afirma: "O $\text{IC}[\mu; 0{,}95] = [21{,}5;\; 32{,}5]$ mostra que a probabilidade de $\mu$ estar entre $21{,}5$ e $32{,}5$ é $95\%$." Essa afirmação está:`,
          hints: [r`Na abordagem frequentista, $\mu$ é uma constante fixa ou uma variável aleatória?`],
          options: [
            r`Correta: é exatamente a definição frequentista de intervalo de confiança.`,
            r`Incorreta: $\mu$ é uma constante fixa; o correto é dizer que temos $95\%$ de confiança de que o intervalo contenha $\mu$ (o método acerta em $95\%$ das amostras).`,
            r`Incorreta apenas porque deveria ser $95\%$ dos indivíduos da população.`,
            r`Correta se a população for Normal.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Na inferência clássica, $\mu$ não é aleatório — quem varia aleatoriamente de amostra para amostra são os limites do intervalo.`,
            steps: [
              r`Antes da coleta, $P(\bar{Y}-E \le \mu \le \bar{Y}+E) = 0{,}95$.`,
              r`Após calcular $[21{,}5; 32{,}5]$, não há mais probabilidade envolvida sobre $\mu$, e sim confiança no procedimento.`
            ],
            pitfalls: r`Dizer que "a probabilidade de $\mu$ estar no intervalo é $95\%$" é o erro de interpretação mais penalizado em provas de Inferência.`,
                  shortcut: r`Na estatística frequentista, "probabilidade" só existe antes da amostra; depois de calculado o intervalo $[a,b]$, diga sempre "nível de confiança"!`
          }
        },
        {
          id: 'interp_q2',
          level: 1,
          source: 'Conceito · Amplitude do IC',
          prompt: r`Mantendo $\sigma$ e o nível de confiança fixos, se quisermos reduzir a margem de erro do IC pela <strong>metade</strong>, o tamanho amostral $n$ deve:`,
          hints: [r`Observe que na margem de erro $E = z_{\alpha/2}\sigma/\sqrt{n}$, $n$ está dentro da raiz.`],
          options: [
            r`Ser multiplicado por $2$.`,
            r`Ser dividido por $2$.`,
            r`Ser multiplicado por $4$ (pois $E \propto 1/\sqrt{n}$).`,
            r`Ser multiplicado por $\sqrt{2}$.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Para cortar o erro pela metade, é preciso dobrar $\sqrt{n}$, ou seja, quadruplicar $n$.`,
            steps: [
                    r`<strong>Passo 1 (Escrever a margem):</strong> $E = z_{\alpha/2}\frac{\sigma}{\sqrt{n}} \implies n = \left(\frac{z_{\alpha/2}\sigma}{E}\right)^2$.`,
                    r`<strong>Passo 2 (Substituir $E' = E/2$):</strong> $n' = \left(\frac{z_{\alpha/2}\sigma}{E/2}\right)^2 = 4\left(\frac{z_{\alpha/2}\sigma}{E}\right)^2 = 4n$.`
                  ],
            pitfalls: r`Achar que a relação entre precisão e $n$ é linear (dobrar $n$ reduz o erro só em $\approx 29\%$, não $50\%$).`,
                  shortcut: r`Metade do erro ($1/2$) $\implies (2)^2 = 4\times$ o tamanho amostral $n$!`
          }
        },
        {
          id: 'interp_q3',
          level: 1,
          source: 'Conceito · Dist. Amostral (GRE)',
          prompt: r`No GRE ($\mu=1050, \sigma=200$), qual evento é MAIS improvável sob amostragem aleatória?`,
          hints: [r`Compare o escore $z = (\text{valor} - 1050)/(\sigma/\sqrt{n})$ em cada alternativa.`],
          options: [
            r`Um único aluno tirar $\ge 1200$ ($z = 0{,}75$).`,
            r`A média de $4$ alunos ser $\ge 1200$ ($z = 1{,}50$).`,
            r`Todos têm a mesma probabilidade.`,
            r`A média de $25$ alunos ser $\ge 1200$ ($z = 3{,}75$).`
          ],
          correctIndex: 3,
          explanation: {
            idea: r`Quanto maior o tamanho amostral $n$, menor o erro padrão $\sigma/\sqrt{n}$ e mais improvável fica um grande desvio da média amostral.`,
            steps: [
              r`Para $n=1$: $z = 150/200 = 0{,}75$ ($p \approx 22{,}7\%$).`,
              r`Para $n=4$: $z = 150/100 = 1{,}50$ ($p \approx 6{,}7\%$).`,
              r`Para $n=25$: $z = 150/40 = 3{,}75$ ($p < 0{,}01\%$).`
            ],
            pitfalls: r`Esquecer que $n$ reduz a variabilidade da média amostral.`,
                  shortcut: r`Quanto maior o $n$, maior o $z = \frac{150}{200/\sqrt{n}} = 0{,}75\sqrt{n}$ e mais improvável fica o desvio!`
          }
        },
        {
          id: 'interp_q4',
          level: 2,
          source: 'Conceito · Razão F',
          prompt: r`Em uma comparação de variâncias de duas turmas, obtivemos $P(F_{14,19} \ge 2{,}5) \approx 0{,}032$ sob a hipótese $\sigma_A^2 = \sigma_B^2$. O que isso indica?`,
          hints: [r`A probabilidade $0{,}032$ é calculada supondo $\sigma_A^2 = \sigma_B^2$ verdadeira.`],
          options: [
            r`Que se as variâncias populacionais fossem iguais, uma razão $\ge 2{,}5$ seria incomum ($3{,}2\%$); logo há evidência contra $\sigma_A^2 = \sigma_B^2$.`,
            r`Que a probabilidade de $\sigma_A^2 = \sigma_B^2$ ser verdadeira é $3{,}2\%$.`,
            r`Que $\sigma_A^2$ é exatamente $2{,}5$ vezes maior que $\sigma_B^2$.`,
            r`Que devemos aumentar $n$ porque $3{,}2\%$ é inválido.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`Probabilidades extremas sob $H_0$ medem compatibilidade dos dados com $H_0$, nunca a probabilidade de $H_0$.`,
            steps: [
              r`Calculamos $P(\text{dado tão extremo} \mid H_0 \text{ verdadeira}) = 3{,}2\%$.`,
              r`Como $3{,}2\%$ é pequeno, os dados são improváveis sob $\sigma_A^2 = \sigma_B^2$, sugerindo variâncias distintas.`
            ],
            pitfalls: r`Inverter a condicional (escrever $P(H_0 \mid \text{dados}) = 3{,}2\%$) é um erro conceitual grave.`,
                  shortcut: r`Probabilidade calculada supondo $H_0$ verdadeira = chance dos dados sob $H_0$, nunca chance de $H_0$!`
          }
        },
        {
          id: 'interp_q5',
          level: 1,
          source: 'Conceito · Estimador vs Estimativa',
          prompt: r`Em um estudo de opinião, antes da coleta definimos $\hat{p} = \frac{1}{n}\sum Y_i$; após coletar $100$ respostas, calculamos $0{,}64$. Respectivamente, $\hat{p}$ e $0{,}64$ são:`,
          hints: [r`Um depende da amostra aleatória antes da coleta; o outro é um número concreto.`],
          options: [
            r`Parâmetro e estimador.`,
            r`Estimador (variável aleatória) e estimativa (valor numérico observado).`,
            r`Estimativa e parâmetro.`,
            r`Distribuição amostral e viés.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Estimador é a regra (variável aleatória); estimativa é o número obtido após a coleta.`,
            steps: [
                    r`<strong>Passo 1 (Regra antes da coleta):</strong> $\hat{p} = \frac{1}{n}\sum Y_i$ depende dos dados aleatórios $Y_i$, logo é uma variável aleatória (<strong>Estimador</strong>).`,
                    r`<strong>Passo 2 (Valor após a coleta):</strong> $0{,}64$ é um número fixo observado na amostra coletada (<strong>Estimativa</strong>).`
                  ],
            pitfalls: r`Usar os dois termos como sinônimos em questões conceituais.`,
                  shortcut: r`Tem letra/fórmula com $Y_i$? Estimador. É um número decimal observado? Estimativa.`
          }
        },
        {
          id: 'interp_q6',
          level: 2,
          source: 'Conceito · Viés vs Consistência',
          prompt: r`Qual das afirmações abaixo é VERDADEIRA?`,
          hints: [r`Lembre de $\hat{\sigma}_1^2$ (viciado e consistente) e de $(Y_1+Y_2)/2$ (não-viciado e inconsistente).`],
          options: [
            r`Todo estimador não-viciado é necessariamente consistente.`,
            r`Todo estimador consistente é necessariamente não-viciado para todo $n$.`,
            r`Um estimador pode ser viciado e consistente ao mesmo tempo (como $\hat{\sigma}_1^2$ na Normal ou $Y_{(n)}$ na Uniforme $U(0,\theta)$).`,
            r`Se o viés é zero, o EQM é zero.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`Consistência exige apenas que o viés tenda a zero quando $n \to \infty$, não que seja zero para $n$ finito.`,
            steps: [
              r`$\hat{\sigma}_1^2$ tem viés $-\sigma^2/n \neq 0$, mas $-\sigma^2/n \to 0$ e $\text{Var} \to 0$, logo é consistente.`,
              r`Já $(Y_1+Y_2)/2$ tem viés $0$, mas variância $\sigma^2/2 \not\to 0$, logo NÃO é consistente.`
            ],
            pitfalls: r`Confundir propriedades de amostra finita (viés) com propriedades assintóticas (consistência).`,
                  shortcut: r`Viés = propriedade para $n$ finito; Consistência = propriedade no limite $n \to \infty$. São independentes entre si!`
          }
        },
        {
          id: 'interp_q7',
          level: 1,
          source: 'Conceito · EQM',
          prompt: r`Se dois estimadores $\hat{\theta}_1$ e $\hat{\theta}_2$ são ambos não-viciados para $\theta$, como decidimos qual tem menor EQM?`,
          hints: [r`Substitua $\text{Viés} = 0$ em $\text{EQM} = \text{Var} + \text{Viés}^2$.`],
          options: [
            r`Pelo Teorema Central do Limite.`,
            r`Ambos têm automaticamente o mesmo EQM.`,
            r`Pelo valor da estimativa em uma única amostra.`,
            r`Comparando diretamente suas variâncias, pois para estimadores não-viciados $\text{EQM}(\hat{\theta}) = \text{Var}(\hat{\theta})$.`
          ],
          correctIndex: 3,
          explanation: {
            idea: r`Sem viés, toda a diferença no Erro Quadrático Médio vem apenas da variância.`,
            steps: [
                    r`<strong>Passo 1 (Fórmula geral):</strong> $\text{EQM}(\hat{\theta}) = \text{Var}(\hat{\theta}) + [\text{Viés}(\hat{\theta})]^2$.`,
                    r`<strong>Passo 2 (Aplicar Viés $= 0$):</strong> Como ambos são não-viciados, $\text{EQM}(\hat{\theta}_i) = \text{Var}(\hat{\theta}_i)$, vencendo quem tiver menor variância.`
                  ],
            pitfalls: r`Tentar decidir qual estimador é melhor olhando o valor numérico de uma única amostra (que depende da sorte amostral).`,
                  shortcut: r`Sem viés $\implies \text{EQM} = \text{Var}$ direto!`
          }
        },
        {
          id: 'interp_q8',
          level: 1,
          source: 'Conceito · Invariância do EMV',
          prompt: r`Se $\hat{\lambda} = \bar{Y}$ é o EMV de $\lambda$ na $\text{Poisson}(\lambda)$, qual é o EMV da probabilidade $P(Y = 0) = e^{-\lambda}$?`,
          hints: [r`Aplique a propriedade de invariância do EMV.`],
          options: [
            r`$e^{-\bar{Y}}$, pela propriedade de invariância do EMV.`,
            r`Não é possível saber sem reescrever a função de verossimilhança em termos de $e^{-\lambda}$.`,
            r`$1 - \bar{Y}$.`,
            r`$\bar{Y} e^{-\bar{Y}}$.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`O EMV de qualquer função $g(\theta)$ é obtido substituindo $\theta$ por $\hat{\theta}$.`,
            steps: [
                    r`<strong>Passo 1 (Identificar $\hat{\lambda}$ e $g$):</strong> Temos $\hat{\lambda} = \bar{Y}$ e a função de interesse $g(\lambda) = e^{-\lambda}$.`,
                    r`<strong>Passo 2 (Invariância do EMV):</strong> Pela propriedade de invariância, $\widehat{g(\lambda)} = g(\hat{\lambda}) = e^{-\bar{Y}}$.`
                  ],
            pitfalls: r`Não precisa reparametrizar nem derivar novamente a verossimilhança.`,
                  shortcut: r`Quer o EMV de $g(\theta)$? Simplesmente troque $\theta$ por $\hat{\theta}$ na fórmula de $g(\theta)$!`
          }
        },
        {
          id: 'interp_q9',
          level: 2,
          source: 'Conceito · EMV na Exponencial',
          prompt: r`Sabendo que $\hat{\theta} = 1/\bar{Y}$ é o EMV de $\theta$ na $\text{Exp}(\theta)$, é verdade que $E[\hat{\theta}] = \theta$?`,
          hints: [r`Pense na Desigualdade de Jensen para $g(x) = 1/x$.`],
          options: [
            r`Verdadeiro: porque $\bar{Y}$ é não-viciado para $1/\theta$.`,
            r`Falso: $\hat{\theta}$ é viciado em amostras finitas ($E[1/\bar{Y}] > \theta$), embora seja consistente e assintoticamente não-viciado.`,
            r`Verdadeiro: todo EMV é não-viciado.`,
            r`Falso: $\hat{\theta}$ é inconsistente.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`Invariância do EMV não implica preservação de não-viesamento.`,
            steps: [
                    r`<strong>Passo 1 (Desigualdade de Jensen):</strong> A função $g(x) = 1/x$ é estritamente convexa em $(0, \infty)$ ($g''(x) = 2/x^3 > 0$).`,
                    r`<strong>Passo 2 (Aplicar em $\bar{Y}$):</strong> Por Jensen, $E[1/\bar{Y}] > 1/E[\bar{Y}] = \theta$ (exatamente $\frac{n}{n-1}\theta > \theta$ para $n > 1$).`
                  ],
            pitfalls: r`Assumir que $E[1/\bar{Y}] = 1/E[\bar{Y}]$ viola Jensen.`,
                  shortcut: r`Invariância vale para o EMV, NÃO para o não-viesamento: $E[1/\bar{Y}] \neq 1/E[\bar{Y}]$!`
          }
        },
        {
          id: 'interp_q10',
          level: 2,
          source: 'Conceito · Fisher & LICR',
          prompt: r`Na distribuição assintótica do EMV ($\hat{\theta} \approx N(\theta, \frac{1}{n I(\theta)})$), o que acontece se dobrarmos o tamanho amostral de $n$ para $2n$?`,
          hints: [r`Veja como $n$ entra no denominador da variância assintótica $\frac{1}{n I(\theta)}$.`],
          options: [
            r`A variância assintótica cai por $4$.`,
            r`A Informação de Fisher $I(\theta)$ de 1 observação dobra.`,
            r`A variância assintótica cai pela metade e o erro padrão assintótico cai por $\sqrt{2}$.`,
            r`A variância assintótica não muda.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`A informação total da amostra $I_n(\theta) = n I(\theta)$ cresce linearmente com $n$, reduzindo a variância assintótica na razão $1/n$.`,
            steps: [
                    r`<strong>Passo 1 (Variância assintótica):</strong> Com $n$ observações, $\text{Var}_{\text{ass}}(\hat{\theta}) = \frac{1}{n I(\theta)}$.`,
                    r`<strong>Passo 2 (Dobrar $n \to 2n$):</strong> A nova variância é $\frac{1}{2n I(\theta)} = \frac{1}{2}\text{Var}_{\text{ass}}(\hat{\theta})$, e o erro padrão cai por $\sqrt{2}$.`
                  ],
            pitfalls: r`$I(\theta)$ é propriedade do modelo para 1 observação (não muda com $n$); quem dobra é a informação total $I_n(\theta) = n I(\theta)$.`,
                  shortcut: r`$I(\theta)$ é fixo do modelo; dobrar $n$ corta a variância pela metade e o DP por $\sqrt{2}$!`
          }
        },
        {
          id: 'interp_q11',
          level: 1,
          source: 'Conceito · p-valor',
          prompt: r`Em um teste para $H_0: \lambda = 2$, obtivemos $p\text{-valor} = 0{,}012$. Qual é a interpretação correta?`,
          hints: [r`O p-valor sempre condiciona na veracidade de $H_0$.`],
          options: [
            r`A probabilidade de $H_0$ ser verdadeira é $1{,}2\%$.`,
            r`A probabilidade de $H_1$ ser falsa é $98{,}8\%$.`,
            r`Supondo $\lambda = 2$ verdadeiro, a chance de observar uma estatística tão ou mais extrema que a da amostra é $1{,}2\%$; logo rejeitamos $H_0$ a $\alpha = 5\%$.`,
            r`O Erro Tipo II vale $1{,}2\%$.`
          ],
          correctIndex: 2,
          explanation: {
            idea: r`O p-valor mede a compatibilidade dos dados com $H_0$, nunca a probabilidade da hipótese em si.`,
            steps: [
                    r`<strong>Passo 1 (Significado de $p\text{-valor} = 0{,}012$):</strong> Supondo $H_0: \lambda = 2$ verdadeira, a chance de obter um resultado tão ou mais extremo que o observado é $1{,}2\%$.`,
                    r`<strong>Passo 2 (Decisão):</strong> Como $p\text{-valor} = 0{,}012 < \alpha = 0{,}05$, rejeitamos $H_0$ ao nível de $5\%$.`
                  ],
            pitfalls: r`Confundir $P(\text{dado extremo} \mid H_0)$ com $P(H_0 \mid \text{dados})$.`,
                  shortcut: r`Regra de ouro: $p\text{-valor} < \alpha \implies$ rejeita $H_0$; e p-valor é $P(\text{dados} \mid H_0)$, jamais $P(H_0 \mid \text{dados})$!`
          }
        },
        {
          id: 'interp_q12',
          level: 2,
          source: 'Conceito · IC da Deviance vs Wald',
          prompt: r`Para um parâmetro estritamente positivo ($\lambda > 0$) em amostra moderada, qual é a vantagem do IC via Deviance sobre o IC de Wald?`,
          hints: [r`O IC de Wald é sempre simétrico em torno de $\hat{\lambda}$; e o da Deviance?`],
          options: [
            r`O IC via Deviance respeita a assimetria da log-verossimilhança, é invariante a reparametrizações e nunca gera limites negativos fora do espaço paramétrico.`,
            r`O IC via Deviance é sempre mais estreito e simétrico.`,
            r`O IC de Wald funciona mesmo quando o EMV não existe.`,
            r`Não há diferença prática entre eles para $n = 5$.`
          ],
          correctIndex: 0,
          explanation: {
            idea: r`A Deviance usa a forma real da curva $\ell(\lambda)$ em vez de uma aproximação quadrática simétrica.`,
            steps: [
                    r`<strong>Passo 1 (Forma da curva $\ell(\lambda)$):</strong> Em parâmetros positivos assimétricos, $\ell(\lambda)$ tende a $-\infty$ quando $\lambda \to 0^+$.`,
                    r`<strong>Passo 2 (Corte da Deviance):</strong> Logo o conjunto $\{\lambda : 2[\ell(\hat{\lambda})-\ell(\lambda)] \le \chi^2_{1,1-\alpha}\}$ fica estritamente dentro de $(0,\infty)$ e é invariante a reparametrizações.`
                  ],
            pitfalls: r`Achar que o IC de Wald é invariante a reparametrizações (apenas o da Deviance/TRV é!).`,
                  shortcut: r`IC de Wald = parábola simétrica (pode sair do domínio); IC Deviance = curva exata (respeita assimetria e fronteiras)!`
          }
        },
        {
          id: 'interp_q13',
          level: 2,
          source: 'Conceito · Poder do Teste',
          prompt: r`Um pesquisador afirma: "Como não rejeitei $H_0$ com $\alpha = 5\%$, provei que $H_0$ é verdadeira." Qual crítica conceitual está correta?`,
          hints: [r`Quando $n$ é pequeno, um efeito real pode passar despercebido? Qual erro mede isso?`],
          options: [
            r`A afirmação está correta sempre que $p\text{-valor} > 0{,}05$.`,
            r`A afirmação está errada: não rejeitar $H_0$ significa apenas falta de evidência contra $H_0$; o estudo pode ter tido baixo poder ($1-\beta$) para detectar diferenças reais.`,
            r`O erro é que ele deveria ter usado $\alpha = 0{,}001$ para provar $H_0$.`,
            r`Se não rejeitou $H_0$, então $\beta = 0$.`
          ],
          correctIndex: 1,
          explanation: {
            idea: r`"Ausência de evidência não é evidência de ausência": em amostras pequenas, o Erro Tipo II ($\beta$) pode ser muito alto.`,
            steps: [
                    r`<strong>Passo 1 (Diferenciar decisão de prova):</strong> Não rejeitar $H_0$ indica apenas que a amostra não trouxe evidência forte contra $H_0$.`,
                    r`<strong>Passo 2 (Papel do poder $1-\beta$):</strong> Se $n$ for pequeno, o teste pode ter alto Erro Tipo II ($\beta$) e baixo poder ($1-\beta$), deixando passar efeitos reais.`
                  ],
            pitfalls: r`Tratar "não rejeitar $H_0$" como sinônimo de "provar $H_0$".`,
                  shortcut: r`Nunca diga "aceito $H_0$" ou "provei $H_0$": diga "não há evidência para rejeitar $H_0$"!`
          }
        }
      ]
    },

    summaries: {
      decisionTree: [
        { question: 'Preciso limitar probabilidade sem saber a distribuição exata?', answer: r`Só conhece $E[Y]$ ($Y\ge 0$): <strong>Markov</strong>. Conhece $E[Y]$ e $\text{Var}(Y)$: <strong>Chebyshev</strong>. Soma/média com $n$ grande: <strong>TCL</strong>.` },
        { question: 'Qual pivotal usar para média μ de população Normal?', answer: r`$\sigma$ conhecido $\to Z \sim N(0,1)$. $\sigma$ desconhecido $\to T \sim t_{n-1}$. ($n$ grande sem Normalidade $\to$ assintoticamente $N(0,1)$ via Slutsky).` },
        { question: 'Qual pivotal para variância ou razão de variâncias?', answer: r`1 amostra: $\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$. 2 amostras indep.: $\frac{S_A^2/\sigma_A^2}{S_B^2/\sigma_B^2} \sim F_{(n_A-1, n_B-1)}$.` },
        { question: 'Como comparar dois estimadores?', answer: r`Calcule Viés $= E[\hat{\theta}]-\theta$, $\text{Var}(\hat{\theta})$ e $\text{EQM} = \text{Var} + \text{Viés}^2$. Consistência MQ: $\text{EQM} \to 0$.` },
        { question: 'Como achar EMV e sua distribuição assintótica?', answer: r`Caso regular: $\ell'(\theta)=0$ (cheque suporte!). Para $\hat{\theta}$: $N(\theta, \frac{1}{n I(\theta)})$. Para $g(\hat{\theta})$: Método Delta $N(g(\theta), \frac{[g'(\theta)]^2}{n I(\theta)})$.` },
        { question: 'Qual estratégia de IC via EMV escolher?', answer: r`Existe pivotal exato (Exp, Rayleigh, Normal, Log-Normal): use-o! Caso contrário, compare <strong>Wald</strong> ($\hat{\theta} \pm z/\sqrt{I_n(\hat{\theta})}$), <strong>Transformação/Delta</strong> ($\ln\theta$, $\text{logit}$) ou <strong>Deviance</strong> ($2[\ell(\hat{\theta})-\ell(\theta)]\le\chi^2_{1,1-\alpha}$).` },
        { question: 'Qual teste assintótico via EMV usar (Wald, TRV, Escore)?', answer: r`Não quer otimizar $\hat{\theta}$: <strong>Escore</strong>. Quer invariância a reparametrização e melhor ajuste em assimetria: <strong>TRV (Deviance)</strong>. Já tem $\hat{\theta}$ e $I_n(\hat{\theta})$: <strong>Wald</strong>.` }
      ],
      shortcuts: [
        {
          title: '1. Regra da Raiz de n no Tamanho Amostral',
          trigger: r`Questões pedindo novo tamanho amostral $n$ ao reduzir a margem de erro $E$`,
          trick: r`Como $E \propto 1/\sqrt{n}$, reduzir a margem de erro por um fator $c$ obriga multiplicar $n$ por $c^2$!`,
          example: r`Cortar o erro pela metade ($c=2$) $\implies$ multiplicar $n$ por $2^2 = 4$. Cortar por $3$ $\implies 9n$.`
        },
        {
          title: '2. Escolha do Pivotal em 3 Segundos',
          trigger: r`Montar IC ou testar $\mu$ ou $\sigma^2$ em população Normal (ou $n$ grande)`,
          trick: r`<ul><li><strong>Média com $\sigma$ conhecido</strong> $\to Z$</li><li><strong>Média com $\sigma$ desconhecido</strong> $\to t_{n-1}$</li><li><strong>Variância $\sigma^2$</strong> $\to \chi^2_{n-1}$</li><li><strong>Razão de 2 variâncias</strong> $\to F_{(n_A-1, n_B-1)}$</li><li><strong>$n$ grande sem Normalidade</strong> $\to Z$ (TCL + Slutsky)</li></ul>`,
          example: r`Nunca use $Z$ para variância nem $t$ quando $\sigma$ é conhecido!`
        },
        {
          title: '3. EQM e Consistência sem Conta Longa',
          trigger: r`Comparar dois estimadores ou checar consistência`,
          trick: r`Se o estimador é não-viciado, $\text{EQM} = \text{Var}$ direto! Para consistência, cheque se $\text{Viés} \to 0$ e $\text{Var} \to 0$ quando $n \to \infty$.`,
          example: r`$(Y_1+Y_2)/2$ tem viés $0$, mas $\text{Var} = \sigma^2/2 \not\to 0 \implies$ inconsistente!`
        },
        {
          title: '4. Fatoração de Neyman Sem Dor',
          trigger: r`Provar que uma estatística $T(\mathbf{Y})$ é suficiente para $\theta$`,
          trick: r`Escreva $L(\theta;\mathbf{y})$ e jogue para fora em $h(\mathbf{y})$ tudo que NÃO multiplica $\theta$ (como $\prod y_i$ ou $\prod 1/y_i!$). O resumo de $\mathbf{y}$ que sobrar colado em $\theta$ é $T(\mathbf{Y})$.`,
          example: r`Na Rayleigh, $2^n \prod y_i$ vai para $h(\mathbf{y})$ e sobra $\theta^n e^{-\theta \sum y_i^2} \implies T = \sum Y_i^2$.`
        },
        {
          title: '5. Informação de Fisher: 2ª Derivada vs 1ª Derivada',
          trigger: r`Calcular $I(\theta)$ de 1 observação para achar $\text{Var}_{\text{ass}}(\hat{\theta}) = \frac{1}{n I(\theta)}$`,
          trick: r`Na família exponencial (Poisson, Exp, Normal, Bernoulli, Rayleigh), $\ell_1''(\theta)$ quase sempre isola $x$ linearmente — use $-E[\ell_1''(\theta)]$ que sai em 2 linhas!`,
          example: r`Poisson: $\ell_1''(\lambda) = -x/\lambda^2 \implies I(\lambda) = E[X]/\lambda^2 = 1/\lambda$.`
        },
        {
          title: '6. Método Delta em 1 Linha',
          trigger: r`Achar distribuição assintótica de $g(\hat{\theta})$ (ex: $\hat{\lambda}^2$, $e^{-\hat{\lambda}}$, $\ln\hat{\lambda}$)`,
          trick: r`Derive $g(\theta)$, eleve $[g'(\theta)]^2$ ao quadrado e multiplique pela variância assintótica de $\hat{\theta}$!`,
          example: r`Para $g(\theta) = \theta^2$ e $\text{Var}_{\text{ass}}(\hat{\theta}) = \sigma^2/n$: $(2\theta)^2 \cdot \sigma^2/n = 4\theta^2\sigma^2/n$.`
        },
        {
          title: '7. Poder do Teste: EP₀ para a Cerca, EP₁ para o Poder',
          trigger: r`Calcular o poder $1-\beta$ em uma alternativa específica $\theta_1$`,
          trick: r`<ol><li>Use $\theta_0$ (e $EP_0$) para fixar os cortes da Região Crítica.</li><li>Troque para $\theta_1$ (e $EP_1$!) para calcular a probabilidade de cair na Região Crítica.</li></ol>`,
          example: r`Binomial $H_0: p=0{,}5$ ($EP_0=0{,}5/\sqrt{n}$) vs $p_1=0{,}8$ ($EP_1=0{,}4/\sqrt{n}$).`
        },
        {
          title: '8. Tríade Wald vs TRV vs Escore',
          trigger: r`Escolher ou identificar o teste assintótico via EMV`,
          trick: r`<ul><li><strong>Wald:</strong> $(\hat{\theta}-\theta_0)^2 I_n(\hat{\theta})$ (usa $\hat{\theta}$, não invariante).</li><li><strong>TRV:</strong> $2[\ell(\hat{\theta})-\ell(\theta_0)]$ (invariante a reparametrização!).</li><li><strong>Escore:</strong> $U(\theta_0)^2 / I_n(\theta_0)$ (não exige calcular $\hat{\theta}$!).</li></ul>`,
          example: r`No IC da Deviance ($D \le 3{,}841$), os limites nunca saem do domínio $\theta > 0$.`
        }
      ],
      icTable: [
        { target: r`Média $\mu$ ($\sigma$ conhecido)`, pivotal: r`$\frac{\bar{Y}-\mu}{\sigma/\sqrt{n}} \sim N(0,1)$`, formula: r`$\bar{Y} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$` },
        { target: r`Média $\mu$ ($\sigma$ desc., Normal)`, pivotal: r`$\frac{\bar{Y}-\mu}{S/\sqrt{n}} \sim t_{n-1}$`, formula: r`$\bar{Y} \pm t_{n-1,\, 1-\alpha/2}\frac{S}{\sqrt{n}}$` },
        { target: r`Proporção $p$ ($n$ grande)`, pivotal: r`$\frac{\hat{p}-p}{\sqrt{\hat{p}(1-\hat{p})/n}} \approx N(0,1)$`, formula: r`$\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$` },
        { target: r`Variância $\sigma^2$ (Normal)`, pivotal: r`$\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$`, formula: r`$\left[\frac{(n-1)S^2}{\chi^2_{n-1,\, 1-\alpha/2}};\; \frac{(n-1)S^2}{\chi^2_{n-1,\, \alpha/2}}\right]$` },
        { target: r`Tamanho amostral $n$ (média)`, pivotal: r`$E = z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$`, formula: r`$n = \left\lceil \left(\frac{z_{\alpha/2}\sigma}{E}\right)^2 \right\rceil$` }
      ],
      emvTable: [
        { dist: r`$\text{Poisson}(\lambda)$`, emv: r`$\hat{\lambda} = \bar{Y}$`, fisher: r`$I(\lambda) = 1/\lambda$`, asymp: r`$N(\lambda,\; \lambda/n)$` },
        { dist: r`$\text{Ber}(p)$`, emv: r`$\hat{p} = \bar{Y}$`, fisher: r`$I(p) = \frac{1}{p(1-p)}$`, asymp: r`$N\left(p,\; \frac{p(1-p)}{n}\right)$` },
        { dist: r`$\text{Exp}(\lambda)$`, emv: r`$\hat{\lambda} = 1/\bar{Y}$`, fisher: r`$I(\lambda) = 1/\lambda^2$`, asymp: r`$N(\lambda,\; \lambda^2/n)$` },
        { dist: r`$\text{Rayleigh}(\sigma)$`, emv: r`$\hat{\sigma} = \sqrt{\frac{1}{2n}\sum Y_i^2}$`, fisher: r`$I(\sigma) = 4/\sigma^2$`, asymp: r`$N(\sigma,\; \sigma^2/(4n))$` },
        { dist: r`$\text{Log-Normal}(\mu,\sigma^2)$`, emv: r`$\hat{\mu} = \overline{\ln Y},\; \hat{\sigma}^2 = \frac{1}{n}\sum(\ln Y_i-\hat{\mu})^2$`, fisher: r`$I(\mu)=1/\sigma^2,\; I(\sigma^2)=\frac{1}{2\sigma^4}$`, asymp: r`Normal nos dados $\ln Y_i$` },
        { dist: r`$\text{Inv. Gaussiana}(\mu,\sigma^2)$`, emv: r`$\hat{\mu} = \bar{Y},\; \hat{\sigma}^2 = \frac{1}{n}\sum\left(\frac{1}{Y_i}-\frac{1}{\bar{Y}}\right)$`, fisher: r`$I(\mu) = \frac{1}{\mu^3 \sigma^2}$`, asymp: r`$N\left(\mu,\; \frac{\mu^3 \sigma^2}{n}\right)$` },
        { dist: r`$\text{Geo}(p)$ em $\{1,2,\dots\}$`, emv: r`$\hat{p} = 1/\bar{Y}$`, fisher: r`$I(p) = \frac{1}{p^2(1-p)}$`, asymp: r`$N\left(p,\; \frac{p^2(1-p)}{n}\right)$` },
        { dist: r`$N(\mu, \sigma^2)$`, emv: r`$\hat{\mu}=\bar{Y},\; \hat{\sigma}^2=\frac{1}{n}\sum(Y_i-\bar{Y})^2$`, fisher: r`$I(\mu)=1/\sigma^2,\; I(\sigma^2)=\frac{1}{2\sigma^4}$`, asymp: r`$\hat{\mu}\sim N(\mu,\frac{\sigma^2}{n}),\; \hat{\sigma}^2\sim N(\sigma^2,\frac{2\sigma^4}{n})$` },
        { dist: r`$\text{Cauchy}(\theta, 1)$`, emv: r`Numérico (sem forma fechada)`, fisher: r`$I(\theta) = 1/2$`, asymp: r`$N(\theta,\; 2/n)$` }
      ],
      customTables: [
        {
          title: 'Tríade de Testes Assintóticos via EMV (H₀: θ = θ₀)',
          headers: ['Teste', 'Estatística (sob H₀ ~ χ²₁)', 'Exige EMV θ̂?', 'Invariante a g(θ)?'],
          rows: [
            ['Wald', r`$W = (\hat{\theta} - \theta_0)^2 I_n(\hat{\theta})$`, 'Sim', 'Não (muda em amostras finitas)'],
            ['Razão de Verossimilhanças (TRV / Deviance)', r`$D = 2[\ell(\hat{\theta}) - \ell(\theta_0)]$`, 'Sim', 'Sim (invariante!)'],
            ['Escore (Rao)', r`$S = \frac{[U(\theta_0)]^2}{I_n(\theta_0)}$`, 'Não (usa só θ₀)', 'Sim (para Escore escalar)']
          ]
        }
      ]
    }
  };
})();
