(function () {
  var r = String.raw;
  window.STAT_DATA = window.STAT_DATA || {};

  window.STAT_DATA.inf = {
    key: 'inf',
    code: 'CE309',
    title: 'Inferência Estatística',
    subtitle: 'Convergências, Distribuições Amostrais, Intervalos de Confiança, Estimadores, EMV e Assintótica',
    modules: [
      {
        id: 'i1',
        title: 'Desigualdades e Convergências para Inferência',
        listRef: 'Desigualdades e Consistência',
        description: 'Desigualdades de Markov e Chebyshev, consistência de estimadores (Ȳ, S², S), TCL e Slutsky aplicados à estatística t.',
        concepts: [
          {
            title: '1. Markov, Chebyshev e Tamanho Amostral',
            body: r`<ul>
              <li><strong>Markov</strong> (exige $Y \ge 0$): $P(Y \ge a) \le \frac{E[Y]}{a}$ para $a > 0$. Só precisa conhecer a média!</li>
              <li><strong>Chebyshev</strong> (exige $\text{Var}(Y) < \infty$): $P(|Y - \mu| \ge \varepsilon) \le \frac{\text{Var}(Y)}{\varepsilon^2}$.</li>
              <li>Aplicada à média amostral $\bar{Y}_n$ ($\text{Var}(\bar{Y}_n) = \sigma^2/n$): $P(|\bar{Y}_n - \mu| \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2}$. Isso garante consistência fraca ($\bar{Y}_n \stackrel{P}{\to} \mu$) e permite achar o $n$ mínimo sem supor Normalidade!</li>
            </ul>`
          },
          {
            title: '2. Consistência de S² e Convergência da Estatística t',
            body: r`<p>Em Inferência, muitas vezes não conhecemos $\sigma^2$ e a substituímos por $S^2 = \frac{1}{n-1}\sum (Y_i - \bar{Y})^2$. Como provamos que $t = \frac{\bar{Y}-\mu}{S/\sqrt{n}} \stackrel{D}{\to} N(0,1)$ quando $n \to \infty$?</p>
            <p>Escrevemos $t = \frac{\frac{\bar{Y}-\mu}{\sigma/\sqrt{n}}}{S/\sigma}$. O numerador converge em distribuição para $N(0,1)$ pelo <strong>TCL</strong>, e o denominador $S/\sigma \stackrel{P}{\to} 1$ (pois $S^2 \stackrel{P}{\to} \sigma^2$ e $\sqrt{\cdot}$ é contínua pelo <strong>CMT</strong>). Pelo <strong>Teorema de Slutsky</strong>, a razão vai para $N(0,1)$!</p>`
          }
        ],
        fixations: [
          {
            id: 'i1_fix1',
            source: 'Desigualdade de Markov',
            prompt: r`A receita diária $Y$ de uma pequena empresa tem média $\text{R\$ } 3.000{,}00$ (sem informação de variância, $Y \ge 0$). Usando Markov, qual é o limite superior para $P(Y \ge 12.000)$?`,
            options: [
              r`$3000 / 12000 = 0{,}25$ (ou $25\%$).`,
              r`$3000 / 12000^2$.`,
              r`$1 - 3000/12000 = 0{,}75$.`,
              r`Não é possível calcular sem a variância.`
            ],
            correctIndex: 0,
            explanation: r`Pela Desigualdade de Markov, $P(Y \ge 12000) \le \frac{E[Y]}{12000} = \frac{3000}{12000} = 0{,}25$.`
          },
          {
            id: 'i1_fix2',
            source: 'Desigualdade de Chebyshev',
            prompt: r`Suponha uma amostra aleatória onde $\sigma^2 = 9$ e queremos $P(|\bar{Y}_n - \mu| < 0{,}5) \ge 0{,}95$ usando Chebyshev (sem supor Normalidade). Qual é o $n$ mínimo?`,
            options: [
              r`$n \ge 720$, pois $\frac{\sigma^2}{n\varepsilon^2} \le 0{,}05 \implies n \ge \frac{9}{0{,}25 \cdot 0{,}05} = 720$.`,
              r`$n \ge 139$ (valor obtido pela Normal $z = 1{,}96$).`,
              r`$n \ge 360$.`,
              r`$n \ge 180$.`
            ],
            correctIndex: 0,
            explanation: r`Chebyshev garante $P(|\bar{Y}_n - \mu| < 0{,}5) \ge 1 - \frac{9}{n(0{,}5)^2} \ge 0{,}95 \implies \frac{36}{n} \le 0{,}05 \implies n \ge 720$. (Note como Chebyshev é bem mais conservador que o TCL, que daria $139$.)`
          },
          {
            id: 'i1_fix3',
            source: 'TCL na Exponencial',
            prompt: r`O tempo de vida segue $\text{Exp}(\lambda = 100)$ (média $1/100 = 0{,}01$, variância $1/100^2 = 10^{-4}$). Para uma amostra iid de tamanho $n$, qual é a distribuição aproximada da média amostral $\bar{Y}_n$ pelo TCL?`,
            options: [
              r`$\bar{Y}_n \approx N\left(\frac{1}{100},\; \frac{1}{10000 n}\right)$, ou seja, desvio padrão $\frac{1}{100\sqrt{n}}$.`,
              r`$\bar{Y}_n \approx N(100,\; 10000/n)$.`,
              r`$\bar{Y}_n \approx N(0{,}01,\; 0{,}01/n)$.`,
              r`$\bar{Y}_n \approx \text{Exp}(100n)$.`
            ],
            correctIndex: 0,
            explanation: r`Para $\text{Exp}(\lambda)$ na parametrização de taxa, $E[Y] = 1/\lambda = 1/100$ e $\text{Var}(Y) = 1/\lambda^2 = 1/10000$. Pelo TCL, $\bar{Y}_n \approx N(\mu, \sigma^2/n) = N(1/100, \frac{1}{10000n})$.`
          },
          {
            id: 'i1_fix4',
            source: 'Consistência via CMT',
            prompt: r`Sabendo que $S^2 \stackrel{P}{\to} \sigma^2$, por qual teorema garantimos que $S = \sqrt{S^2} \stackrel{P}{\to} \sigma$?`,
            options: [
              r`Teorema do Mapeamento Contínuo (CMT), pois $g(x) = \sqrt{x}$ é contínua em $\sigma^2 > 0$.`,
              r`Teorema Central do Limite.`,
              r`Desigualdade de Markov.`,
              r`Invariância do EMV.`
            ],
            correctIndex: 0,
            explanation: r`O Teorema do Mapeamento Contínuo (CMT) garante que se $X_n \stackrel{P}{\to} c$ e $g$ é contínua em $c$, então $g(X_n) \stackrel{P}{\to} g(c)$.`
          }
        ],
        complexes: [
          {
            id: 'i1_cx1',
            title: 'Consistência de S² e Normalidade Assintótica de t',
            represents: 'Arquétipo: LGN + CMT + Slutsky para estatística t',
            statement: r`Seja $Y_1, \dots, Y_n$ uma amostra aleatória de uma distribuição com média $\mu$ e variância $\sigma^2 < \infty$. Mostre que $S^2 = \frac{1}{n-1}\sum_{i=1}^n (Y_i - \bar{Y})^2 \stackrel{P}{\to} \sigma^2$ e justifique por que $t = \frac{\bar{Y}-\mu}{S/\sqrt{n}} \stackrel{D}{\to} N(0,1)$.`,
            checkpoints: [
              {
                id: 'i1_cx1_s1',
                title: 'Etapa 1: Decomposição algébrica de S²',
                prompt: r`Para ligar $S^2$ à Lei dos Grandes Números, como reescrevemos $\sum_{i=1}^n (Y_i - \bar{Y})^2$?`,
                hints: [
                  r`Some e subtraia $\mu$ dentro do quadrado, ou expanda $(Y_i - \bar{Y})^2$.`,
                  r`A identidade clássica é $\sum_{i=1}^n (Y_i - \bar{Y})^2 = \sum_{i=1}^n (Y_i - \mu)^2 - n(\bar{Y} - \mu)^2$.`
                ],
                options: [
                  r`$S^2 = \frac{n}{n-1}\left[\frac{1}{n}\sum_{i=1}^n (Y_i - \mu)^2 - (\bar{Y} - \mu)^2\right]$.`,
                  r`$S^2 = \frac{1}{n}\sum_{i=1}^n (Y_i - \mu)^2 + (\bar{Y} - \mu)^2$.`,
                  r`$S^2 = \frac{1}{n-1}\sum_{i=1}^n Y_i^2 - \mu^2$.`,
                  r`$S^2 = \frac{n-1}{n}\left[\frac{1}{n}\sum Y_i^2 - \bar{Y}^2\right]$.`
                ],
                correctIndex: 0,
                explanation: r`Dividindo $\sum(Y_i-\mu)^2 - n(\bar{Y}-\mu)^2$ por $n-1$ e colocando $n$ em evidência, isolamos médias amostrais fáceis de analisar!`
              },
              {
                id: 'i1_cx1_s2',
                title: 'Etapa 2: Passar ao limite em probabilidade',
                prompt: r`Aplicando a LGN e o CMT na expressão da Etapa 1, para onde converge cada termo?`,
                hints: [
                  r`$\frac{n}{n-1} \to 1$; $\frac{1}{n}\sum (Y_i - \mu)^2 \stackrel{P}{\to} E[(Y_1-\mu)^2] = \sigma^2$.`,
                  r`Como $\bar{Y} \stackrel{P}{\to} \mu$, temos $(\bar{Y}-\mu)^2 \stackrel{P}{\to} 0$.`
                ],
                options: [
                  r`$1 \cdot (\sigma^2 - 0) = \sigma^2$, logo $S^2 \stackrel{P}{\to} \sigma^2$ (estimador consistente).`,
                  r`$\sigma^2 - \mu^2$.`,
                  r`$0$, pois $\bar{Y} \to \mu$.`,
                  r`Converge apenas se $Y_i$ for Normal.`
                ],
                correctIndex: 0,
                explanation: r`Note que a consistência de $S^2$ vale para QUALQUER população com variância finita, sem precisar assumir Normalidade!`
              },
              {
                id: 'i1_cx1_s3',
                title: 'Etapa 3: Concluir a convergência da estatística t',
                prompt: r`Escrevendo $t = \frac{\bar{Y}-\mu}{S/\sqrt{n}} = \frac{\frac{\bar{Y}-\mu}{\sigma/\sqrt{n}}}{S/\sigma}$, como justificamos $t \stackrel{D}{\to} N(0,1)$?`,
                hints: [
                  r`O numerador vai para $N(0,1)$ pelo TCL.`,
                  r`O denominador $S/\sigma \stackrel{P}{\to} 1$ (por CMT).`
                ],
                options: [
                  r`Pelo TCL, $\frac{\bar{Y}-\mu}{\sigma/\sqrt{n}} \stackrel{D}{\to} N(0,1)$; pelo CMT, $S/\sigma \stackrel{P}{\to} 1$; pelo Teorema de Slutsky, a razão converge em distribuição para $N(0,1)$.`,
                  r`Porque $t$ tem distribuição $t_{n-1}$ exata para qualquer população e $t_{n-1} \to N(0,1)$.`,
                  r`Apenas pela Lei dos Grandes Números.`,
                  r`Porque $S$ e $\bar{Y}$ são sempre independentes.`
                ],
                correctIndex: 0,
                explanation: r`Perfeito! Em populações não-normais, $t$ não tem distribuição $t_{n-1}$ exata, mas ainda converge para $N(0,1)$ graças a TCL + Consistência de $S$ + Slutsky.`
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
                  r`$\text{Var}(X_n - Y_m) = \text{Var}(X_n) + \text{Var}(Y_m) = n + m$.`,
                  r`Pelo TCL aplicado à soma independente, $\frac{X_n - n}{\sqrt{n}} \stackrel{D}{\to} N(0,1)$ e $\frac{Y_m - m}{\sqrt{m}} \stackrel{D}{\to} N(0,1)$.`
                ],
                options: [
                  r`$W \stackrel{D}{\to} N(0,1)$, pois $E[(X_n-n)-(Y_m-m)] = 0$ e a variância é $n + m$.`,
                  r`$W \stackrel{D}{\to} N(0, n+m)$.`,
                  r`$W \stackrel{P}{\to} 0$.`,
                  r`$W \stackrel{D}{\to} N(0, 2)$.`
                ],
                correctIndex: 0,
                explanation: r`Dividindo por $\sqrt{n+m}$, padronizamos a diferença com média $0$ e variância $1$, convergindo para $N(0,1)$ pelo TCL.`
              },
              {
                id: 'i1_cx2_s2',
                title: 'Etapa 2: Comportamento da razão no denominador',
                prompt: r`Escrevemos $R = W \cdot \sqrt{\frac{n+m}{X_n + Y_m}}$. Para onde converge $\frac{X_n + Y_m}{n + m}$ quando $n, m \to \infty$?`,
                hints: [
                  r`Calcule a média e a variância de $\frac{X_n + Y_m}{n + m}$: média $= 1$ e variância $= \frac{n+m}{(n+m)^2} = \frac{1}{n+m} \to 0$.`
                ],
                options: [
                  r`Converge em probabilidade para $1$ (e pelo CMT, $\sqrt{\frac{n+m}{X_n+Y_m}} \stackrel{P}{\to} 1$).`,
                  r`Converge para $n + m$.`,
                  r`Converge para $0$.`,
                  r`Converge em distribuição para $\chi^2_1$.`
                ],
                correctIndex: 0,
                explanation: r`Por Chebyshev (ou LGN), $\frac{X_n+Y_m}{n+m} \stackrel{P}{\to} 1$, logo seu inverso sob raiz também converge em probabilidade para $1$.`
              },
              {
                id: 'i1_cx2_s3',
                title: 'Etapa 3: Conclusão por Slutsky',
                prompt: r`Juntando $W \stackrel{D}{\to} N(0,1)$ e $\sqrt{\frac{n+m}{X_n+Y_m}} \stackrel{P}{\to} 1$, o que concluímos sobre $R$?`,
                hints: [
                  r`Aplique o Teorema de Slutsky ao produto.`
                ],
                options: [
                  r`Por Slutsky, $R \stackrel{D}{\to} N(0,1) \cdot 1 = N(0,1)$.`,
                  r`Por Slutsky, $R \stackrel{P}{\to} 1$.`,
                  r`Só vale se $n = m$.`,
                  r`A variância final fica $2$.`
                ],
                correctIndex: 0,
                explanation: r`Exato: $R$ converge em distribuição para $N(0,1)$ mesmo tendo o denominador aleatório $\sqrt{X_n+Y_m}$.`
              }
            ]
          }
        ]
      },
      {
        id: 'i2',
        title: 'Distribuições Amostrais (Z, t, χ², F)',
        listRef: 'Distribuições Amostrais',
        description: 'Os 5 pilares (população, parâmetro, estimador, estimativa, dist. amostral) e as quantidades pivotais em populações Normais.',
        visualizer: { type: 'samplingDist' },
        concepts: [
          {
            title: '1. As 4 Quantidades Pivotais da População Normal',
            body: r`<p>Se $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} N(\mu, \sigma^2)$:</p>
            <ul>
              <li><strong>$\sigma$ conhecido</strong>: $Z = \frac{\bar{Y} - \mu}{\sigma / \sqrt{n}} \sim N(0,1)$.</li>
              <li><strong>$\sigma$ desconhecido</strong>: $T = \frac{\bar{Y} - \mu}{S / \sqrt{n}} \sim t_{n-1}$.</li>
              <li><strong>Variância amostral</strong>: $Q = \frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$.</li>
              <li><strong>Razão de variâncias (2 amostras indep.)</strong>: $F = \frac{S_A^2 / \sigma_A^2}{S_B^2 / \sigma_B^2} \sim F_{(n_A-1,\; n_B-1)}$.</li>
            </ul>`,
            intuition: r`Use o visualizador acima para comparar $t_\nu$ com $N(0,1)$ e ver a assimetria de $\chi^2$ e $F$. Lembre: o erro padrão da média é $\sigma/\sqrt{n}$, então quanto maior $n$, mais concentrada fica $\bar{Y}$ em torno de $\mu$!`
          }
        ],
        fixations: [
          {
            id: 'i2_fix1',
            source: 'Os 5 Pilares da Inferência',
            prompt: r`No estudo da vacina (fabricante afirma $80\%$ de imunização; sorteamos uma amostra de $25$ indivíduos), o que são respectivamente o <strong>parâmetro</strong> e o <strong>estimador</strong>?`,
            options: [
              r`Parâmetro: $p$ (proporção populacional de imunizados); Estimador: $\hat{p} = X/25$ (proporção amostral, uma variável aleatória).`,
              r`Parâmetro: $0{,}80$; Estimador: $25$.`,
              r`Parâmetro: $\hat{p}$; Estimador: $p$.`,
              r`Parâmetro: a amostra de 25 indivíduos; Estimador: o valor observado na amostra.`
            ],
            correctIndex: 0,
            explanation: r`Parâmetro é a característica fixa e desconhecida da população ($p$). Estimador é a função da amostra aleatória ($\hat{p} = X/n$) antes de observar os dados; depois de calcular o número, temos a <em>estimativa</em>.`
          },
          {
            id: 'i2_fix2',
            source: 'Amostragem com Reposição',
            prompt: r`Ao listar todas as $16$ amostras possíveis de tamanho $n=2$ com reposição de uma população finita (como uma população de 4 elementos), a média de todas as médias amostrais $E[\bar{Y}]$ é:`,
            options: [
              r`Exatamente igual à média populacional $\mu$ (propriedade de não-viesamento da média amostral).`,
              r`Sempre menor que $\mu$ porque $n=2$ é pequeno.`,
              r`Igual à mediana populacional.`,
              r`Igual a $\mu/2$.`
            ],
            correctIndex: 0,
            explanation: r`Mesmo para $n=2$, a média da distribuição amostral de $\bar{Y}$ é sempre igual a $\mu$ (estimador não-viciado). Já a mediana amostral pode não coincidir exatamente com a mediana populacional.`
          },
          {
            id: 'i2_fix3',
            source: 'Simetria da Distribuição t',
            prompt: r`Para $Y \sim t_{20}$ (simétrica em torno de $0$), se $P(-2{,}85 \le Y \le 2{,}85) = 0{,}99$, quanto vale $P(Y > 2{,}85)$?`,
            options: [
              r`$0{,}005$ (metade de $1 - 0{,}99$, pela simetria da $t$).`,
              r`$0{,}01$.`,
              r`$0{,}995$.`,
              r`Não é possível saber sem tabela, pois $t_{20}$ é assimétrica.`
            ],
            correctIndex: 0,
            explanation: r`A distribuição $t$ é simétrica em torno de $0$: os $1\%$ restantes dividem-se igualmente em $0{,}5\%$ na cauda esquerda ($Y < -2{,}85$) e $0{,}5\%$ na cauda direita ($Y > 2{,}85$).`
          },
          {
            id: 'i2_fix4',
            source: 'Erro Padrão da Média',
            prompt: r`No exame GRE, a população tem $\mu = 1050$ e $\sigma = 200$. Um grupo de $25$ alunos obteve média $\bar{Y} = 1200$. Por que isso seria muito incomum se fossem uma amostra aleatória?`,
            options: [
              r`Porque o erro padrão da média é $\frac{200}{\sqrt{25}} = 40$, logo $\bar{Y}=1200$ está a $z = \frac{1200-1050}{40} = 3{,}75$ desvios padrões acima da média ($P(\bar{Y} \ge 1200) \approx 0{,}00009$)!`,
              r`Porque $1200$ está acima do máximo $800$.`,
              r`Porque para $n=25$ a média amostral deve ser exatamente $1050$.`,
              r`Porque o desvio padrão de $\bar{Y}$ é $200$.`
            ],
            correctIndex: 0,
            explanation: r`Individualmente, $1200$ é apenas $z=0{,}75$ (comum). Mas para a <strong>média de 25 alunos</strong>, o erro padrão cai por $\sqrt{25}=5$, tornando $z=3{,}75$ extremamente raro sob amostragem aleatória.`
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
                  r`Divida $5$ pelo erro padrão estimado $s/\sqrt{n} = 6/\sqrt{25} = 6/5 = 1{,}2$.`
                ],
                options: [
                  r`$P\left(|t_{24}| \le \frac{5}{6/\sqrt{25}}\right) = P(|t_{24}| \le 4{,}17) \approx 0{,}9997$ (muito próximo de $1$).`,
                  r`$P(|Z| \le 5/6) \approx 0{,}595$.`,
                  r`$P(|t_{25}| \le 5/1{,}2)$.`,
                  r`$P(|t_{24}| \le 5/6)$.`
                ],
                correctIndex: 0,
                explanation: r`Com $s/\sqrt{n} = 1{,}2$, o limite é $5/1{,}2 \approx 4{,}17$ numa $t_{24}$, dando probabilidade $> 99{,}9\%$. Portanto, observar $\bar{Y} = 15\%$ (erro de $5\%$) seria muito improvável se a média real ainda fosse $10\%$, sugerindo que o treinamento aumentou a produtividade!`
              },
              {
                id: 'i2_cx1_s2',
                title: 'Etapa 2: Parte 2 — Transformar S² > 700 em Qui-quadrado',
                prompt: r`Na Parte 2, $\sigma = 600 \implies \sigma^2 = 360.000$ e $n = 16$ ($gl = 15$). Qual é o valor de corte na $\chi^2_{15}$ para $P(S^2 > 700)$?`,
                hints: [
                  r`Use a pivotal $Q = \frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{15}$.`,
                  r`Calcule $\frac{15 \cdot 700}{360000} = \frac{10500}{360000} \approx 0{,}0292$.`
                ],
                options: [
                  r`$P\left(\chi^2_{15} > \frac{15 \times 700}{600^2}\right) = P(\chi^2_{15} > 0{,}0292) \approx 1$ (praticamente $100\%$).`,
                  r`$P(\chi^2_{15} > 700/600) \approx 0{,}85$.`,
                  r`$P(\chi^2_{16} > 0{,}0292)$.`,
                  r`$P(\chi^2_{15} > 17{,}5)$.`
                ],
                correctIndex: 0,
                explanation: r`Como a variância populacional é $360.000$ e $700$ é minúsculo perto dela, $\chi^2_{15}$ quase certamente supera $0{,}0292$ ($P \approx 1$).`
              },
              {
                id: 'i2_cx1_s3',
                title: 'Etapa 3: Interpretação correta dos resultados',
                prompt: r`Qual é a interpretação correta para as duas partes?`,
                hints: [
                  r`Na Parte 1, $\bar{Y}=15\%$ com $\mu_0=10\%$ cai fora da região provável; na Parte 2, $S^2 > 700$ é quase certo porque $700 \ll \sigma^2 = 360.000$.`
                ],
                options: [
                  r`Na Parte 1, se $\mu=10\%$, é quase certo ($99{,}97\%$) que $\bar{Y}$ fique a no máximo $5\%$ de $\mu$; na Parte 2, como $\sigma^2 = 360.000$, obter $S^2 > 700$ é praticamente garantido.`,
                  r`Na Parte 1, há $99{,}97\%$ de chance do treinamento funcionar; na Parte 2, a variância é $700$.`,
                  r`Na Parte 1, $\mu$ varia entre $10\%$ e $15\%$.`,
                  r`Na Parte 2, $P(S^2 > 700)$ é baixa porque $16$ é pequeno.`
                ],
                correctIndex: 0,
                explanation: r`A interpretação estatística sempre condiciona na hipótese de parâmetros fixos ($\mu=10\%$ na Parte 1; $\sigma^2=360.000$ na Parte 2).`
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
                  r`As médias subtraem: $580 - 550 = 30$.`,
                  r`As variâncias SOMAM! $\text{Var}(\bar{Y}_A - \bar{Y}_B) = \frac{\sigma_A^2}{n_A} + \frac{\sigma_B^2}{n_B} = \frac{8100}{36} + \frac{10000}{49}$.`
                ],
                options: [
                  r`Média $= 30$ e Erro Padrão $= \sqrt{225 + 204{,}08} = \sqrt{429{,}08} \approx 20{,}71$.`,
                  r`Média $= 30$ e Erro Padrão $= \sqrt{225 - 204{,}08} \approx 4{,}57$.`,
                  r`Média $= 30$ e Erro Padrão $= \frac{90}{36} + \frac{100}{49}$.`,
                  r`Média $= 50$ e Erro Padrão $= 20{,}71$.`
                ],
                correctIndex: 0,
                explanation: r`Variâncias de variáveis independentes sempre somam mesmo na diferença: $\frac{8100}{36} = 225$ e $\frac{10000}{49} \approx 204{,}08$, dando $EP \approx 20{,}71$. Logo $Z = \frac{50-30}{20{,}71} \approx 0{,}97$, e $P(Z > 0{,}97) \approx 16{,}6\%$.`
              },
              {
                id: 'i2_cx2_s2',
                title: 'Etapa 2: Parte 2 — Graus de liberdade da distribuição F',
                prompt: r`Na Parte 2, sob $\sigma_A^2 = \sigma_B^2$, qual distribuição segue a razão $S_A^2 / S_B^2$?`,
                hints: [
                  r`Numerador tem $n_A - 1$ graus de liberdade e denominador tem $n_B - 1$.`
                ],
                options: [
                  r`$F_{(14,\; 19)}$, e $P(F_{14,19} \ge 2{,}5) \approx 0{,}032$ (cerca de $3{,}2\%$).`,
                  r`$F_{(15,\; 20)}$.`,
                  r`$F_{(19,\; 14)}$.`,
                  r`$\chi^2_{33}$.`
                ],
                correctIndex: 0,
                explanation: r`$(n_A-1, n_B-1) = (14, 19)$. Para $F_{14,19}$, o valor $2{,}5$ está na cauda superior ($p \approx 0{,}032 < 5\%$).`
              },
              {
                id: 'i2_cx2_s3',
                title: 'Etapa 3: Interpretar os dois resultados',
                prompt: r`Comparando a Parte 1 ($p \approx 16{,}6\%$) e a Parte 2 ($p \approx 3{,}2\%$), qual interpretação está correta?`,
                hints: [
                  r`Valores pequenos de probabilidade (como $3{,}2\%$) fornecem evidência contra a hipótese assumida ($\sigma_A^2 = \sigma_B^2$).`
                ],
                options: [
                  r`Na Parte 1, $16{,}6\%$ não é raro — diferenças acima de 50 pontos ocorrem por acaso amostral. Na Parte 2, $3{,}2\%$ é pequeno, dando evidência contra $\sigma_A^2 = \sigma_B^2$ (sugere variabilidades distintas).`,
                  r`Na Parte 1 prova-se que o curso não funciona; na Parte 2 prova-se que $\sigma_A^2 = \sigma_B^2$.`,
                  r`Na Parte 2, $3{,}2\%$ é a probabilidade de $\sigma_A^2 = \sigma_B^2$ ser verdadeira.`,
                  r`Na Parte 1, a diferença é impossível.`
                ],
                correctIndex: 0,
                explanation: r`Nunca diga que $P(\text{dado} \mid H_0)$ é a probabilidade de $H_0$ ser verdadeira! Ela mede quão surpreendente é o dado se $H_0$ fosse verdadeira.`
              }
            ]
          }
        ]
      },
      {
        id: 'i3',
        title: 'Intervalos de Confiança e Tamanho Amostral',
        listRef: 'Intervalos de Confiança',
        description: 'IC para média (Z e t), proporção (otimista/conservador), variância (χ²) e cálculo do tamanho amostral n.',
        visualizer: { type: 'ci' },
        concepts: [
          {
            title: '1. Fórmulas dos Principais ICs',
            body: r`<ul>
              <li><strong>Média ($\sigma$ conhecido)</strong>: $\bar{Y} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$. Tamanho amostral: $n = \left(\frac{z_{\alpha/2}\sigma}{E}\right)^2$.</li>
              <li><strong>Proporção (grande amostra)</strong>: $\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$ (otimista usa $\hat{p}$; conservador usa $\hat{p}(1-\hat{p}) \le 1/4$).</li>
              <li><strong>Variância ($\sigma^2$ em Normal)</strong>:
                $$\text{IC}(\sigma^2; 1-\alpha) = \left[\frac{(n-1)S^2}{\chi^2_{n-1,\, 1-\alpha/2}};\quad \frac{(n-1)S^2}{\chi^2_{n-1,\, \alpha/2}}\right].$$</li>
            </ul>`,
            warning: r`No IC da variância, os quantis da $\chi^2$ vão <strong>invertidos</strong> no denominador: o MAIOR quantil ($\chi^2_{n-1, 1-\alpha/2}$) vai no limite INFERIOR, e o MENOR quantil vai no limite SUPERIOR!`
          }
        ],
        fixations: [
          {
            id: 'i3_fix1',
            source: 'Interpretação de IC',
            prompt: r`Como devemos interpretar corretamente a expressão $\text{IC}[\mu; 0{,}95] = [21{,}5;\; 32{,}5]$?`,
            options: [
              r`Temos $95\%$ de confiança de que o intervalo $[21{,}5;\; 32{,}5]$ contenha a verdadeira média populacional $\mu$ (isto é, o método gera intervalos que contêm $\mu$ em $95\%$ das amostras repetidas).`,
              r`A probabilidade de $\mu$ variar entre $21{,}5$ e $32{,}5$ é de $95\%$.`,
              r`$95\%$ dos indivíduos da população têm valores entre $21{,}5$ e $32{,}5$.`,
              r`A média amostral $\bar{Y}$ tem $95\%$ de chance de cair nesse intervalo.`
            ],
            correctIndex: 0,
            explanation: r`$\mu$ é uma constante fixa (não tem probabilidade!). Depois de calculado, $[21{,}5; 32{,}5]$ ou contém $\mu$ ou não contém; os $95\%$ referem-se à confiabilidade do procedimento amostral.`
          },
          {
            id: 'i3_fix2',
            source: 'Amplitude do IC',
            prompt: r`Comparando três cenários com $\bar{x}=170, \sigma=15$: (a) $95\%, n=10$; (b) $95\%, n=50$; (c) $90\%, n=100$. Qual tem a MENOR amplitude e por quê?`,
            options: [
              r`O caso (c) ($90\%, n=100$), pois combina o maior tamanho amostral ($n=100$) com o menor nível de confiança ($90\% \implies z=1{,}645$).`,
              r`O caso (a), porque $n$ é menor.`,
              r`O caso (b), porque $95\%$ é mais preciso que $90\%$.`,
              r`Todos têm a mesma amplitude porque $\bar{x}=170$ e $\sigma=15$ não mudam.`
            ],
            correctIndex: 0,
            explanation: r`Amplitude $= 2 z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$. Aumentar $n$ reduz a amplitude e diminuir a confiança reduz $z_{\alpha/2}$, tornando (c) o mais estreito ($170 \pm 2{,}47$).`
          },
          {
            id: 'i3_fix3',
            source: 'IC para Proporção',
            prompt: r`Em uma pesquisa ($n = 625$, $\hat{p} = 0{,}70$, confiança $90\% \implies z = 1{,}645$), qual é o IC otimista para a proporção $p$?`,
            options: [
              r`$0{,}70 \pm 1{,}645\sqrt{\frac{0{,}70 \cdot 0{,}30}{625}} \approx [0{,}670;\; 0{,}730]$.`,
              r`$0{,}70 \pm 1{,}645\sqrt{\frac{0{,}5 \cdot 0{,}5}{625}} \approx [0{,}667;\; 0{,}733]$.`,
              r`$0{,}70 \pm 1{,}96\sqrt{\frac{0{,}21}{625}} \approx [0{,}664;\; 0{,}736]$.`,
              r`$0{,}70 \pm 1{,}645\cdot \frac{0{,}21}{625}$.`
            ],
            correctIndex: 0,
            explanation: r`O IC "otimista" usa $\hat{p}(1-\hat{p}) = 0{,}21$ no erro padrão: $\sqrt{0{,}21}/25 \approx 0{,}01833$, multiplicado por $1{,}645$ dá margem $\approx 0{,}030$, logo $[0{,}670; 0{,}730]$.`
          }
        ],
        complexes: [
          {
            id: 'i3_cx1',
            title: 'IC 99%, Cálculo de n e IC para Variância',
            represents: 'Arquétipo: Construção de ICs e dimensionamento amostral',
            statement: r`Parte 1 (Válvulas): De $50.000$ válvulas, tira-se $n=400$, com $\bar{x}=800$ h e $s=100$ h. (a) IC $99\%$ ($z=2{,}576$); (b) qual $n$ para $95\%$ ($z=1{,}96$) com margem $E = 7{,}84$?
            Parte 2 (Alimentação): Amostra de $n=25$ famílias com $s^2 = 16.000$. Calcule o IC $95\%$ para $\sigma^2$ (usando $\chi^2_{24, 0{,}025} = 12{,}401$ e $\chi^2_{24, 0{,}975} = 39{,}364$).`,
            checkpoints: [
              {
                id: 'i3_cx1_s1',
                title: 'Etapa 1: Parte 1 — IC 99% para vida média',
                prompt: r`Com $n=400$ (grande amostra), $\bar{x}=800$, $s=100$ e $z_{0{,}005}=2{,}576$, qual é o IC $99\%$?`,
                hints: [
                  r`Erro padrão $= 100/\sqrt{400} = 100/20 = 5$.`
                ],
                options: [
                  r`$800 \pm 2{,}576 \cdot 5 = [787{,}12;\; 812{,}88]$.`,
                  r`$800 \pm 1{,}96 \cdot 5 = [790{,}20;\; 809{,}80]$.`,
                  r`$800 \pm 2{,}576 \cdot 100 = [542{,}4;\; 1057{,}6]$.`,
                  r`$800 \pm 2{,}576 / 20$.`
                ],
                correctIndex: 0,
                explanation: r`Como $50.000$ é muito grande frente a $400$ ($n/N < 0{,}05$), não precisamos de correção para população finita: $800 \pm 12{,}88 = [787{,}12;\; 812{,}88]$.`
              },
              {
                id: 'i3_cx1_s2',
                title: 'Etapa 2: Parte 1 — Tamanho amostral n',
                prompt: r`Para ter confiança $95\%$ ($z=1{,}96$) na estimativa $800 \pm 7{,}84$ (com $\sigma \approx 100$), qual deve ser $n$?`,
                hints: [
                  r`Iguale $1{,}96 \cdot \frac{100}{\sqrt{n}} = 7{,}84$.`,
                  r`Note que $196 / 7{,}84 = 25$!`
                ],
                options: [
                  r`$n = 25^2 = 625$ válvulas.`,
                  r`$n = 400$ válvulas.`,
                  r`$n = 100$ válvulas.`,
                  r`$n = 25$ válvulas.`
                ],
                correctIndex: 0,
                explanation: r`$\sqrt{n} = \frac{1{,}96 \cdot 100}{7{,}84} = \frac{196}{7{,}84} = 25 \implies n = 625$.`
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
                  r`$[9.755{,}1;\; 30.965{,}2]$ (não é simétrico em torno de $16.000$!).`,
                  r`$[12.401;\; 39.364]$.`,
                  r`$[16.000 \pm 1{,}96 \cdot 24]$.`,
                  r`$[30.965{,}2;\; 9.755{,}1]$.`
                ],
                correctIndex: 0,
                explanation: r`$\frac{384000}{39{,}364} \approx 9755{,}1$ e $\frac{384000}{12{,}401} \approx 30965{,}2$. Como a $\chi^2$ é assimétrica, o IC da variância também é assimétrico.`
              }
            ]
          }
        ]
      },
      {
        id: 'i4',
        title: 'Propriedades de Estimadores e Método dos Momentos',
        listRef: 'Estimadores e Momentos',
        description: 'Viés, Variância, EQM = Var + Viés², consistência em média quadrática/probabilidade e Método dos Momentos.',
        concepts: [
          {
            title: '1. Viés, EQM e Consistência',
            body: r`<ul>
              <li><strong>Viés</strong>: $B(\hat{\theta}) = E[\hat{\theta}] - \theta$. Se $B(\hat{\theta}) = 0$, é <strong>não-viciado</strong>.</li>
              <li><strong>Erro Quadrático Médio (EQM)</strong>: $\text{EQM}(\hat{\theta}) = E[(\hat{\theta}-\theta)^2] = \text{Var}(\hat{\theta}) + [B(\hat{\theta})]^2$.</li>
              <li><strong>Consistência em Média Quadrática (MQ)</strong>: $\lim_{n\to\infty}\text{EQM}(\hat{\theta}_n) = 0$ (equivale a $\text{Var} \to 0$ e $\text{Viés} \to 0$). Pela desigualdade de Markov/Chebyshev, <strong>consistência MQ $\implies$ consistência em probabilidade</strong> ($\hat{\theta}_n \stackrel{P}{\to} \theta$)!</li>
            </ul>`
          },
          {
            title: '2. Método dos Momentos (MM)',
            body: r`<p>Iguale os momentos teóricos $\mu_k(\theta) = E[Y^k]$ aos momentos amostrais $m_k = \frac{1}{n}\sum_{i=1}^n Y_i^k$ e isole $\theta$. Se $E[Y] = 0$ (como em $U(-\theta,\theta)$), o 1º momento não serve — passe para o <strong>2º momento</strong> $E[Y^2] = \frac{1}{n}\sum Y_i^2$!</p>`
          }
        ],
        fixations: [
          {
            id: 'i4_fix1',
            source: 'Não-Viesamento vs Consistência',
            prompt: r`Considere $\tilde{\mu} = \frac{Y_1 + Y_2}{2}$ (média apenas das 2 primeiras observações de $n$ obs. iid). Por que ele é não-viciado, mas NÃO é consistente?`,
            options: [
              r`$E[\tilde{\mu}] = \mu$ (não-viciado), mas $\text{Var}(\tilde{\mu}) = \sigma^2/2$ não vai a zero quando $n \to \infty$!`,
              r`Porque $E[\tilde{\mu}] = 2\mu$.`,
              r`Porque $\tilde{\mu}$ depende de $n$.`,
              r`Na verdade ele é consistente pela LGN.`
            ],
            correctIndex: 0,
            explanation: r`Como ignora $Y_3, \dots, Y_n$, sua variância permanece constante em $\sigma^2/2 > 0$, violando a convergência em probabilidade para $\mu$. (De modo geral, $\sum a_i Y_i$ é não-viciado para $E[Y]$ sse $\sum_{i=1}^n a_i = 1$.)`
          },
          {
            id: 'i4_fix2',
            source: 'Comparação por EQM',
            prompt: r`Para $Y \sim \text{Bin}(n, p)$, comparamos $T_1 = Y/n$ e $T_2 = (Y+1)/(n+2)$. Qual tem menor EQM em $p = 1/2$?`,
            options: [
              r`$T_2$ tem menor EQM perto de $p = 1/2$ (pois $\text{EQM}(T_2) = \frac{np(1-p)+(1-2p)^2}{(n+2)^2}$, que em $p=1/2$ dá $\frac{n}{4(n+2)^2} < \frac{1}{4n} = \text{EQM}(T_1)$)!`,
              r`$T_1$ é sempre melhor para todo $p \in (0,1)$ porque é não-viciado.`,
              r`$T_2$ é sempre melhor para todo $p \in (0,1)$.`,
              r`Ambos têm o mesmo EQM.`
            ],
            correctIndex: 0,
            explanation: r`Nenhum domina uniformemente! $T_2$ é viciado, mas reduz a variância perto de $p=1/2$, batendo $T_1$; já perto de $p=0$ ou $p=1$, o viés de $T_2$ pesa e $T_1$ vence.`
          },
          {
            id: 'i4_fix3',
            source: 'Método dos Momentos',
            prompt: r`Para $f(y;\theta) = \theta^2 y e^{-\theta y}$ ($y>0$, isto é, $\text{Gama}(2, \theta)$ com $E[Y] = 2/\theta$), qual é o estimador de momentos $\hat{\theta}_{MM}$?`,
            options: [
              r`$\hat{\theta}_{MM} = \frac{2}{\bar{Y}}$`,
              r`$\hat{\theta}_{MM} = \frac{1}{\bar{Y}}$`,
              r`$\hat{\theta}_{MM} = \frac{\bar{Y}}{2}$`,
              r`$\hat{\theta}_{MM} = 2\bar{Y}$`
            ],
            correctIndex: 0,
            explanation: r`Igualando $E[Y] = 2/\theta = \bar{Y}$, isolamos $\hat{\theta}_{MM} = 2/\bar{Y}$.`
          },
          {
            id: 'i4_fix4',
            source: '2º Momento (U(-θ,θ))',
            prompt: r`Para $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} U(-\theta, \theta)$, como $E[Y] = 0$, usamos o 2º momento $E[Y^2] = \theta^2/3$. Qual é $\hat{\theta}_{MM}$?`,
            options: [
              r`$\hat{\theta}_{MM} = \sqrt{\frac{3}{n}\sum_{i=1}^n Y_i^2}$`,
              r`$\hat{\theta}_{MM} = \frac{3}{n}\sum_{i=1}^n Y_i^2$`,
              r`$\hat{\theta}_{MM} = 2\bar{Y}$`,
              r`$\hat{\theta}_{MM} = \max|Y_i|$ (este é o EMV, não o MM!).`
            ],
            correctIndex: 0,
            explanation: r`Igualando $\frac{\theta^2}{3} = \frac{1}{n}\sum Y_i^2$, obtemos $\hat{\theta}_{MM} = \sqrt{\frac{3}{n}\sum_{i=1}^n Y_i^2}$.`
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
                prompt: r`Sabendo que $\frac{(n-1)\hat{\sigma}_2^2}{\sigma^2} \sim \chi^2_{n-1}$ (que tem média $n-1$ e variância $2(n-1)$), quanto valem $E[\hat{\sigma}_1^2]$ e $E[\hat{\sigma}_2^2]$?`,
                hints: [
                  r`$E[\hat{\sigma}_2^2] = \frac{\sigma^2}{n-1}(n-1) = \sigma^2$.`,
                  r`Como $\hat{\sigma}_1^2 = \frac{n-1}{n}\hat{\sigma}_2^2$, multiplique por $\frac{n-1}{n}$.`
                ],
                options: [
                  r`$E[\hat{\sigma}_1^2] = \frac{n-1}{n}\sigma^2$ (viciado, viés $-\sigma^2/n$) e $E[\hat{\sigma}_2^2] = \sigma^2$ (não-viciado).`,
                  r`Ambos são não-viciados.`,
                  r`$E[\hat{\sigma}_1^2] = \sigma^2$ e $E[\hat{\sigma}_2^2] = \frac{n}{n-1}\sigma^2$.`,
                  r`$E[\hat{\sigma}_1^2] = \frac{n}{n-1}\sigma^2$.`
                ],
                correctIndex: 0,
                explanation: r`$\hat{\sigma}_1^2$ subestima $\sigma^2$ em média (viés $= -\sigma^2/n \to 0$, logo é assintoticamente não-viciado); $\hat{\sigma}_2^2$ é exatamente não-viciado.`
              },
              {
                id: 'i4_cx1_s2',
                title: 'Etapa 2: Variância e EQM',
                prompt: r`Calculando $\text{Var}(\hat{\sigma}_2^2) = \frac{2\sigma^4}{n-1}$ e $\text{Var}(\hat{\sigma}_1^2) = \frac{2(n-1)\sigma^4}{n^2}$, quais são os EQMs e qual estimador tem MENOR EQM?`,
                hints: [
                  r`Para $\hat{\sigma}_1^2$, some o quadrado do viés: $\text{EQM}(\hat{\sigma}_1^2) = \frac{2(n-1)\sigma^4}{n^2} + \frac{\sigma^4}{n^2} = \frac{2n-1}{n^2}\sigma^4$.`,
                  r`Compare $\frac{2n-1}{n^2}$ com $\frac{2}{n-1}$: $(2n-1)(n-1) = 2n^2 - 3n + 1 < 2n^2$!`
                ],
                options: [
                  r`$\text{EQM}(\hat{\sigma}_1^2) = \frac{2n-1}{n^2}\sigma^4 < \frac{2}{n-1}\sigma^4 = \text{EQM}(\hat{\sigma}_2^2)$: $\hat{\sigma}_1^2$ tem menor EQM apesar de ser viciado!`,
                  r`$\hat{\sigma}_2^2$ tem menor EQM porque não tem viés.`,
                  r`Ambos têm o mesmo EQM.`,
                  r`$\text{EQM}(\hat{\sigma}_1^2) = \frac{2}{n}\sigma^4$.`
                ],
                correctIndex: 0,
                explanation: r`Exemplo clássico do trade-off viés-variância: o estimador de máxima verossimilhança $\hat{\sigma}_1^2$ tem viés pequeno, mas variância menor o suficiente para bater $\hat{\sigma}_2^2$ no EQM!`
              },
              {
                id: 'i4_cx1_s3',
                title: 'Etapa 3: Consistência',
                prompt: r`Quando $n \to \infty$, o que acontece com o EQM de ambos?`,
                hints: [
                  r`Ambos os EQMs são $O(1/n) \to 0$.`
                ],
                options: [
                  r`Ambos são consistentes em média quadrática ($\text{EQM} \to 0$) e portanto consistentes em probabilidade.`,
                  r`Apenas $\hat{\sigma}_2^2$ é consistente.`,
                  r`Apenas $\hat{\sigma}_1^2$ é consistente.`,
                  r`Nenhum é consistente em média quadrática.`
                ],
                correctIndex: 0,
                explanation: r`Como $\frac{2n-1}{n^2} \to 0$ e $\frac{2}{n-1} \to 0$, ambos são consistentes em MQ e em probabilidade.`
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
                  r`O máximo é menor que $t$ sse TODAS as $n$ observações são menores que $t$: $\left(\frac{\theta-\varepsilon}{\theta}\right)^n$.`
                ],
                options: [
                  r`$\left(1 - \frac{\varepsilon}{\theta}\right)^n \to 0$ quando $n \to \infty$, logo $Y_{(n)} \stackrel{P}{\to} \theta$ (consistente)!`,
                  r`$1 - \left(\frac{\varepsilon}{\theta}\right)^n \to 1$, logo não é consistente.`,
                  r`$\left(\frac{\varepsilon}{\theta}\right)^n \to 0$.`,
                  r`Não converge porque $E[Y_{(n)}] \neq \theta$.`
                ],
                correctIndex: 0,
                explanation: r`Como $0 < 1 - \varepsilon/\theta < 1$, a potência $n$ vai exponencialmente rápido a $0$, provando consistência.`
              },
              {
                id: 'i4_cx2_s2',
                title: 'Etapa 2: Estimador dos Momentos',
                prompt: r`Qual é o estimador dos momentos $\hat{\theta}_B$ e seu EQM?`,
                hints: [
                  r`$E[Y] = \theta/2 \implies \hat{\theta}_B = 2\bar{Y}$.`,
                  r`$\text{Var}(2\bar{Y}) = 4 \cdot \frac{\theta^2}{12n} = \frac{\theta^2}{3n}$.`
                ],
                options: [
                  r`$\hat{\theta}_B = 2\bar{Y}$, não-viciado, com $\text{EQM}(2\bar{Y}) = \frac{\theta^2}{3n}$.`,
                  r`$\hat{\theta}_B = \bar{Y}/2$, com $\text{EQM} = \frac{\theta^2}{12n}$.`,
                  r`$\hat{\theta}_B = Y_{(n)}$.`,
                  r`$\hat{\theta}_B = 2\bar{Y}$, com $\text{EQM} = \frac{\theta^2}{n^2}$.`
                ],
                correctIndex: 0,
                explanation: r`$\hat{\theta}_B = 2\bar{Y}$ é não-viciado e seu EQM cai na ordem $O(1/n)$.`
              },
              {
                id: 'i4_cx2_s3',
                title: 'Etapa 3: Comparação dos dois estimadores',
                prompt: r`Sabendo que $E[Y_{(n)}] = \frac{n}{n+1}\theta$ e $\text{EQM}(Y_{(n)}) = \frac{2\theta^2}{(n+1)(n+2)}$, qual conclusão está correta?`,
                hints: [
                  r`Compare a ordem de grandeza: $O(1/n^2)$ vs $O(1/n)$!`
                ],
                options: [
                  r`$Y_{(n)}$ é viciado (mas assintoticamente não-viciado) e tem $\text{EQM} = O(1/n^2)$, muito menor que $2\bar{Y}$ ($O(1/n)$). Além disso, $2\bar{Y}$ pode dar estimativa impossível ($< \max Y_i$)!`,
                  r`$2\bar{Y}$ é sempre melhor por ser não-viciado.`,
                  r`Ambos têm o mesmo EQM.`,
                  r`$Y_{(n)}$ é não-viciado.`
                ],
                correctIndex: 0,
                explanation: r`$Y_{(n)}$ converge muito mais rápido ($1/n^2$ vs $1/n$) e sempre respeita todas as observações ($\hat{\theta} \ge Y_i$).`
              }
            ]
          }
        ]
      },
      {
        id: 'i5',
        title: 'Máxima Verossimilhança (EMV) e Suficiência',
        listRef: 'Máxima Verossimilhança',
        description: 'Função de verossimilhança, log-verossimilhança, escore, casos não-regulares (suporte dependente de θ) e Critério da Fatoração.',
        concepts: [
          {
            title: '1. Receita dos 4 Passos do EMV (Caso Regular)',
            body: r`<ol>
              <li>Escreva $L(\theta) = \prod_{i=1}^n f(y_i; \theta)$.</li>
              <li>Aplique o log: $\ell(\theta) = \ln L(\theta)$.</li>
              <li>Derive em $\theta$ e iguale a zero (<strong>equação escore</strong>): $\ell'(\theta) = 0$.</li>
              <li>Confira que $\ell''(\hat{\theta}) < 0$ (máximo!).</li>
            </ol>
            <p><strong>Propriedades do EMV</strong>: Invariância ($\widehat{g(\theta)} = g(\hat{\theta})$), consistência, eficiência assintótica e dependência apenas de estatísticas suficientes.</p>`,
            warning: r`Atenção aos <strong>casos não-regulares</strong>: quando o suporte de $X$ depende de $\theta$ (ex: $U(-\theta,\theta)$ ou $U(\theta-1,\theta+1)$), NÃO derive $\ell(\theta)$! Use a função indicadora e o fato de $L(\theta)$ ser monótona nos extremos da amostra ($Y_{(1)}$ e $Y_{(n)}$).`
          },
          {
            title: '2. Critério da Fatoração de Neyman (Suficiência)',
            body: r`<p>Uma estatística $T(\mathbf{Y})$ é <strong>suficiente</strong> para $\theta$ se e somente se a verossimilhança fatora como:</p>
            $$L(\theta; \mathbf{y}) = g\big(T(\mathbf{y}), \theta\big) \cdot h(\mathbf{y}),$$
            <p>onde $h(\mathbf{y})$ não depende de $\theta$ e $g$ depende dos dados apenas através de $T(\mathbf{y})$.</p>`
          }
        ],
        fixations: [
          {
            id: 'i5_fix1',
            source: 'EMV na Exponencial',
            prompt: r`Na Exponencial $f(y;\theta) = \theta e^{-\theta y}$ ($y \ge 0$), o EMV é $\hat{\theta} = 1/\bar{Y}$. Ele é não-viciado para $\theta$?`,
            options: [
              r`NÃO! Pela Desigualdade de Jensen ($1/x$ é estritamente convexa em $x>0$), $E[1/\bar{Y}] > 1/E[\bar{Y}] = \theta$ (de fato, $E[\hat{\theta}] = \frac{n}{n-1}\theta$ para $n>1$).`,
              r`SIM, todo EMV é sempre não-viciado.`,
              r`SIM, porque $\bar{Y}$ é não-viciado para $1/\theta$.`,
              r`NÃO, ele subestima $\theta$ ($E[\hat{\theta}] < \theta$).`
            ],
            correctIndex: 0,
            explanation: r`O EMV da Poisson ($\hat{\lambda}=\bar{Y}$) e da Bernoulli ($\hat{p}=\bar{Y}$) são não-viciados, mas o EMV da Exponencial ($\hat{\theta}=1/\bar{Y}$) é viciado (superestima $\theta$, embora seja assintoticamente não-viciado)!`
          },
          {
            id: 'i5_fix2',
            source: 'EMV na Log-Normal',
            prompt: r`Para $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} \text{Log-Normal}(\mu, \sigma^2)$ (ou seja, $\ln Y_i \sim N(\mu, \sigma^2)$), quais são os EMVs de $\mu$ e $\sigma^2$?`,
            options: [
              r`$\hat{\mu} = \frac{1}{n}\sum_{i=1}^n \ln Y_i$ e $\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (\ln Y_i - \hat{\mu})^2$.`,
              r`$\hat{\mu} = \bar{Y}$ e $\hat{\sigma}^2 = \frac{1}{n}\sum (Y_i - \bar{Y})^2$.`,
              r`$\hat{\mu} = \ln \bar{Y}$ e $\hat{\sigma}^2 = \frac{1}{n-1}\sum (\ln Y_i - \hat{\mu})^2$.`,
              r`Não existe forma fechada.`
            ],
            correctIndex: 0,
            explanation: r`Na log-verossimilhança, o termo $-\sum \ln y_i$ do Jacobiano não depende de $(\mu, \sigma^2)$! Logo a maximização é idêntica à da Normal aplicada aos dados transformados $W_i = \ln Y_i$.`
          },
          {
            id: 'i5_fix3',
            source: 'EMV na Gama',
            prompt: r`Na $\text{Gama}(\alpha, \beta)$ ($f(y) = \frac{\beta^\alpha}{\Gamma(\alpha)}y^{\alpha-1}e^{-\beta y}$), o que ocorre ao buscar o EMV de $\beta$ (com $\alpha$ conhecido) vs. $\alpha$ (com $\beta$ conhecido)?`,
            options: [
              r`Para $\beta$ ($\alpha$ conhecido) há forma fechada $\hat{\beta} = \frac{\alpha}{\bar{Y}}$; já para $\alpha$ ($\beta$ conhecido), a equação envolve a função digama $\psi(\alpha) = \frac{\Gamma'(\alpha)}{\Gamma(\alpha)}$ e não tem forma fechada!`,
              r`Ambos têm forma fechada simples.`,
              r`Nenhum dos dois tem forma fechada.`,
              r`Para $\alpha$ dá $\hat{\alpha} = \beta\bar{Y}$.`
            ],
            correctIndex: 0,
            explanation: r`Derivando em $\beta$: $\frac{n\alpha}{\beta} - \sum Y_i = 0 \implies \hat{\beta} = \alpha/\bar{Y}$. Derivando em $\alpha$: $-n\psi(\alpha) + n\ln\beta + \sum \ln Y_i = 0$, exigindo método numérico.`
          },
          {
            id: 'i5_fix4',
            source: 'Casos Não-Regulares',
            prompt: r`Considere três modelos em suportes limitados: (1) $(\theta+1)x^\theta$ em $[0,1]$; (2) $(2\theta)^{-1}$ em $[-\theta,\theta]$; (3) $1/2$ em $[\theta-1, \theta+1]$, quais são os EMVs?`,
            options: [
              r`(1) $\hat{\theta} = -1 - \frac{n}{\sum \ln X_i}$; (2) $\hat{\theta} = \max_i |X_i|$; (3) NÃO É ÚNICO: qualquer $\hat{\theta} \in [X_{(n)}-1,\; X_{(1)}+1]$ maximiza $L(\theta)$!`,
              r`(1) $\max X_i$; (2) $\bar{X}$; (3) $X_{(1)}$.`,
              r`Em todos os três, deriva-se $\ell(\theta) = 0$.`,
              r`(2) dá $\hat{\theta} = X_{(n)}$ mesmo se $X_{(1)} = -10$ e $X_{(n)} = 2$.`
            ],
            correctIndex: 0,
            explanation: r`Em (1) o suporte $[0,1]$ não depende de $\theta$, então deriva-se normalmente! Em (2), $\theta \ge |X_i|$ para todo $i$ e $(2\theta)^{-n}$ decresce com $\theta$, logo $\hat{\theta} = \max|X_i|$. Em (3), $L(\theta) = 2^{-n}$ constante para todo $\theta$ que cobre $[X_{(1)}, X_{(n)}]$, logo qualquer ponto em $[X_{(n)}-1, X_{(1)}+1]$ é EMV!`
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
                  r`Separe o produto das constantes e $y_i$ do termo com $\theta$ na exponencial.`
                ],
                options: [
                  r`$L(\theta;\mathbf{y}) = \underbrace{\theta^n \exp\left(-\theta \sum_{i=1}^n y_i^2\right)}_{g(T(\mathbf{y}), \theta)} \cdot \underbrace{2^n \prod_{i=1}^n y_i}_{h(\mathbf{y})}$, logo $T = \sum_{i=1}^n Y_i^2$ é suficiente.`,
                  r`$L(\theta;\mathbf{y}) = 2n\theta \exp(-\theta \sum y_i^2)$, logo $\sum Y_i$ é suficiente.`,
                  r`Pela derivada $\ell'(\theta) = 0$.`,
                  r`Não é suficiente porque aparece $\prod y_i$.`
                ],
                correctIndex: 0,
                explanation: r`O fator $h(\mathbf{y}) = 2^n \prod y_i$ não depende de $\theta$, e toda a interação entre $\theta$ e os dados passa apenas por $T = \sum Y_i^2$.`
              },
              {
                id: 'i5_cx1_s2',
                title: 'Etapa 2: Derivar o EMV de θ',
                prompt: r`Tomando $\ell(\theta) = n\ln 2 + n\ln\theta + \sum \ln y_i - \theta\sum y_i^2$ e resolvendo $\ell'(\theta) = 0$, qual é o EMV $\hat{\theta}$?`,
                hints: [
                  r`$\ell'(\theta) = \frac{n}{\theta} - \sum_{i=1}^n y_i^2 = 0$, e $\ell''(\theta) = -\frac{n}{\theta^2} < 0$.`
                ],
                options: [
                  r`$\hat{\theta} = \frac{n}{\sum_{i=1}^n Y_i^2}$ (e para Weibull com $k$ conhecido: $\hat{\theta} = \frac{n}{\sum Y_i^k}$).`,
                  r`$\hat{\theta} = \frac{\sum Y_i^2}{n}$.`,
                  r`$\hat{\theta} = \frac{n}{2\sum Y_i^2}$.`,
                  r`$\hat{\theta} = \frac{1}{\bar{Y}}$.`
                ],
                correctIndex: 0,
                explanation: r`$\frac{n}{\theta} = \sum Y_i^2 \implies \hat{\theta} = \frac{n}{\sum Y_i^2}$, que depende dos dados apenas através da estatística suficiente $T$.`
              },
              {
                id: 'i5_cx1_s3',
                title: 'Etapa 3: Propriedades deste EMV',
                prompt: r`Quais propriedades podemos atribuir a $\hat{\theta} = \frac{n}{\sum Y_i^2}$?`,
                hints: [
                  r`Lembre que $Y_i^2 \sim \text{Exp}(\theta)$, logo o comportamento é idêntico ao da Exponencial!`
                ],
                options: [
                  r`É consistente, assintoticamente normal, assintoticamente eficiente, invariante e função de estatística suficiente — mas é viciado em amostras finitas ($E[\hat{\theta}] > \theta$ por Jensen).`,
                  r`É não-viciado para todo $n \ge 1$.`,
                  r`Não é consistente.`,
                  r`Não satisfaz a propriedade de invariância.`
                ],
                correctIndex: 0,
                explanation: r`Como $Y_i^2 \sim \text{Exp}(\theta)$, $\hat{\theta}$ tem exatamente o mesmo comportamento do EMV da Exponencial: ótimo assintoticamente, mas viciado para $n$ finito.`
              }
            ]
          }
        ]
      },
      {
        id: 'i6',
        title: 'Informação de Fisher, Cramér-Rao e Assintótica do EMV',
        listRef: 'Informação de Fisher e Assintótica',
        description: 'Informação de Fisher I(θ), Limite Inferior de Cramér-Rao (LICR), distribuição assintótica do EMV e Método Delta + Invariância.',
        visualizer: { type: 'likelihood' },
        concepts: [
          {
            title: '1. Informação de Fisher, LICR e Normalidade Assintótica',
            body: r`<p>Para uma observação $Y \sim f(y;\theta)$ sob condições de regularidade:</p>
            $$I(\theta) = E\left[\left(\frac{\partial \ln f(Y;\theta)}{\partial \theta}\right)^2\right] = -E\left[\frac{\partial^2 \ln f(Y;\theta)}{\partial \theta^2}\right].$$
            <p>Para $n$ observações iid, a informação total é $I_n(\theta) = n I(\theta)$.</p>
            <ul>
              <li><strong>Limite Inferior de Cramér-Rao (LICR)</strong>: para qualquer estimador não-viciado $\tilde{\theta}$, $\text{Var}(\tilde{\theta}) \ge \frac{1}{n I(\theta)}$.</li>
              <li><strong>Distribuição Assintótica do EMV</strong>:
                $$\sqrt{n}(\hat{\theta} - \theta) \stackrel{D}{\longrightarrow} N\left(0,\; \frac{1}{I(\theta)}\right) \quad \text{ou} \quad \hat{\theta} \approx N\left(\theta,\; \frac{1}{n I(\theta)}\right).$$</li>
              <li><strong>Para função $\phi = g(\theta)$</strong> (Invariância + Método Delta): $\hat{\phi} = g(\hat{\theta})$ satisfaz $\sqrt{n}(\hat{\phi} - \phi) \stackrel{D}{\to} N\left(0,\; \frac{[g'(\theta)]^2}{I(\theta)}\right)$.</li>
            </ul>`
          }
        ],
        fixations: [
          {
            id: 'i6_fix1',
            source: 'Fisher e Variância Assintótica',
            prompt: r`Qual é a distribuição assintótica do EMV na <strong>Poisson($\lambda$)</strong> e na <strong>Exponencial($\lambda$)?`,
            options: [
              r`Poisson: $\hat{\lambda} \approx N(\lambda,\; \lambda/n)$ pois $I(\lambda)=1/\lambda$. Exponencial: $\hat{\lambda} \approx N(\lambda,\; \lambda^2/n)$ pois $I(\lambda)=1/\lambda^2$.`,
              r`Poisson: $N(\lambda, \lambda^2/n)$; Exponencial: $N(\lambda, \lambda/n)$.`,
              r`Ambas têm variância assintótica $1/n$.`,
              r`Poisson: $N(\lambda, 1/(\lambda n))$.`
            ],
            correctIndex: 0,
            explanation: r`Na Poisson, $\ell_1''(\lambda) = -y/\lambda^2 \implies I(\lambda) = E[Y]/\lambda^2 = 1/\lambda \implies \text{Var}_{ass} = \lambda/n$. Na Exponencial, $\ell_1''(\lambda) = -1/\lambda^2 \implies I(\lambda) = 1/\lambda^2 \implies \text{Var}_{ass} = \lambda^2/n$.`
          },
          {
            id: 'i6_fix2',
            source: 'Bernoulli e Geométrica',
            prompt: r`Na <strong>Bernoulli($p$)</strong>, $I(p) = \frac{1}{p(1-p)}$. E na <strong>Geométrica($p$)</strong> com $f(y;p) = p(1-p)^{y-1}$ ($y=1,2,\dots$, $E[Y]=1/p$), quanto vale $I(p)$?`,
            options: [
              r`$I(p) = \frac{1}{p^2(1-p)}$, logo $\hat{p} \approx N\left(p,\; \frac{p^2(1-p)}{n}\right)$.`,
              r`$I(p) = \frac{1}{p(1-p)}$.`,
              r`$I(p) = p(1-p)$.`,
              r`$I(p) = \frac{1}{p^2}$.`
            ],
            correctIndex: 0,
            explanation: r`$\ln f = \ln p + (y-1)\ln(1-p) \implies -\frac{\partial^2 \ln f}{\partial p^2} = \frac{1}{p^2} + \frac{y-1}{(1-p)^2}$. Tomando esperança com $E[Y-1] = \frac{1-p}{p}$, dá $\frac{1}{p^2} + \frac{1}{p(1-p)} = \frac{1}{p^2(1-p)}$.`
          },
          {
            id: 'i6_fix3',
            source: 'LICR da Cauchy',
            prompt: r`Para a distribuição de Cauchy $f(x;\theta) = \frac{1}{\pi[1+(x-\theta)^2]}$, sabe-se que $I(\theta) = \int_{-\infty}^\infty \frac{4u^2}{\pi(1+u^2)^3}\,du = \frac{1}{2}$. Qual é o Limite Inferior de Cramér-Rao para estimadores não-viciados de $\theta$?`,
            options: [
              r`$\text{LICR} = \frac{1}{n I(\theta)} = \frac{2}{n}$.`,
              r`$\text{LICR} = \frac{1}{2n}$.`,
              r`$\text{LICR} = \frac{n}{2}$.`,
              r`$\infty$, pois a Cauchy não tem média.`
            ],
            correctIndex: 0,
            explanation: r`Mesmo que a Cauchy não tenha média nem variância finita, sua Informação de Fisher é bem definida ($I(\theta) = 1/2$), dando $\text{LICR} = \frac{1}{n(1/2)} = \frac{2}{n}$ (e a mediana amostral ou o EMV têm variância assintótica dessa ordem!).`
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
                  r`Em 1 partida, a probabilidade de marcar pelo menos 1 gol é $P(X \ge 1) = 1 - P(X = 0) = 1 - e^{-\lambda}$.`,
                  r`Como as próximas 5 partidas são independentes, eleve à 5ª potência.`
                ],
                options: [
                  r`$\phi(\lambda) = (1 - e^{-\lambda})^5$.`,
                  r`$\phi(\lambda) = 5(1 - e^{-\lambda})$.`,
                  r`$\phi(\lambda) = e^{-5\lambda}$.`,
                  r`$\phi(\lambda) = 1 - e^{-5\lambda}$.`
                ],
                correctIndex: 0,
                explanation: r`Cada partida tem prob. $1 - e^{-\lambda}$ de ter $\ge 1$ gol; em 5 partidas independentes, a probabilidade conjunta é $(1 - e^{-\lambda})^5$.`
              },
              {
                id: 'i6_cx1_s2',
                title: 'Etapa 2: EMV de φ pela Propriedade de Invariância',
                prompt: r`Sabendo que o EMV de $\lambda$ na Poisson é $\hat{\lambda} = \bar{X}_n$, qual é o EMV $\hat{\phi}$?`,
                hints: [
                  r`Pela invariância do EMV, basta substituir $\lambda$ por $\hat{\lambda}$ na função $g(\lambda) = \phi(\lambda)$.`
                ],
                options: [
                  r`$\hat{\phi} = (1 - e^{-\bar{X}_n})^5$.`,
                  r`$\hat{\phi} = 1 - e^{-5\bar{X}_n}$.`,
                  r`$\hat{\phi} = (1 - e^{-n\bar{X}_n})^5$.`,
                  r`Precisamos derivar a verossimilhança em relação a $\phi$ do zero.`
                ],
                correctIndex: 0,
                explanation: r`Pela invariância do EMV, $\widehat{g(\lambda)} = g(\hat{\lambda}) = (1 - e^{-\bar{X}_n})^5$.`
              },
              {
                id: 'i6_cx1_s3',
                title: 'Etapa 3: Distribuição assintótica de φ̂ pelo Método Delta',
                prompt: r`Sabendo que $\hat{\lambda} = \bar{X}_n \approx N(\lambda, \lambda/n)$ e definindo $g(\lambda) = (1-e^{-\lambda})^5$, quanto vale $g'(\lambda)$ e a variância assintótica de $\hat{\phi}$?`,
                hints: [
                  r`Derive pela regra da cadeia: $g'(\lambda) = 5(1 - e^{-\lambda})^4 \cdot e^{-\lambda}$.`,
                  r`Pelo Método Delta, multiplique $[g'(\lambda)]^2$ pela variância assintótica de $\hat{\lambda}$, que é $\lambda/n$.`
                ],
                options: [
                  r`$\hat{\phi} \stackrel{\text{ass}}{\sim} N\left((1-e^{-\lambda})^5,\;\; \frac{25\lambda e^{-2\lambda}(1-e^{-\lambda})^8}{n}\right)$.`,
                  r`$\hat{\phi} \stackrel{\text{ass}}{\sim} N\left((1-e^{-\lambda})^5,\;\; \frac{\lambda}{n}\right)$.`,
                  r`$\hat{\phi} \stackrel{\text{ass}}{\sim} N\left((1-e^{-\lambda})^5,\;\; \frac{5\lambda e^{-\lambda}(1-e^{-\lambda})^4}{n}\right)$.`,
                  r`$\hat{\phi} \stackrel{\text{ass}}{\sim} N\left(5\lambda,\;\; \frac{25\lambda}{n}\right)$.`
                ],
                correctIndex: 0,
                explanation: r`$\text{Var}_{ass}(\hat{\phi}) = \frac{[g'(\lambda)]^2}{n I(\lambda)} = \left[5(1-e^{-\lambda})^4 e^{-\lambda}\right]^2 \cdot \frac{\lambda}{n} = \frac{25\lambda e^{-2\lambda}(1-e^{-\lambda})^8}{n}$.`
              }
            ]
          }
        ]
      }
    ],
    interpretations: {
      cards: [
        {
          title: '1. Intervalo de Confiança (IC)',
          meaning: r`Um $\text{IC}[\mu;\; 0{,}95] = [21{,}5;\; 32{,}5]$ significa que o <strong>procedimento</strong> utilizado acerta o verdadeiro parâmetro $\mu$ em $95\%$ das amostras repetidas. Após observar os dados, temos $95\%$ de confiança de que este intervalo específico contenha $\mu$.`,
          goodModel: r`"Com $95\%$ de confiança, a verdadeira média populacional $\mu$ está contida entre $21{,}5$ e $32{,}5$ (pois o método gera intervalos que contêm $\mu$ em $95\%$ das repetições do experimento)."`,
          badTrap: r`NUNCA escreva: "Há $95\%$ de probabilidade de $\mu$ estar entre $21{,}5$ e $32{,}5$" (errado: $\mu$ é fixo!) nem "$95\%$ dos dados da população estão entre $21{,}5$ e $32{,}5$" (errado: o IC é para a média, não para os indivíduos!).`,
          topic: 'Intervalos de Confiança'
        },
        {
          title: '2. Parâmetro vs. Estimador vs. Estimativa vs. Dist. Amostral',
          meaning: r`<strong>Parâmetro</strong>: número fixo e desconhecido da população ($\mu, p, \sigma^2$). <strong>Estimador</strong>: variável aleatória definida antes da coleta ($\bar{Y}, \hat{p}, S^2$). <strong>Estimativa</strong>: valor numérico obtido após coletar uma amostra específica. <strong>Distribuição Amostral</strong>: distribuição de probabilidade do estimador ao variar as amostras.`,
          goodModel: r`"No problema da vacina: População = todos os vacinados; Parâmetro = $p$ (proporção real de imunizados); Estimador = $\hat{p} = X/25$; Estimativa = valor observado $\hat{p}_{obs}$ na amostra de 25; Dist. Amostral = $\hat{p} \approx \text{Bin}(25, p)/25$."`,
          badTrap: r`Não confunda estimador ($\hat{p}$, que tem variância) com estimativa (um número fixo como $0{,}72$), nem diga que o parâmetro é $0{,}80$ sem avisar que $0{,}80$ é o valor hipotético afirmado pelo fabricante.`,
          topic: 'Fundamentos'
        },
        {
          title: '3. Erro Padrão vs. Desvio Padrão Populacional',
          meaning: r`$\sigma$ mede a dispersão de <strong>um indivíduo</strong>; $\sigma/\sqrt{n}$ (erro padrão) mede a dispersão da <strong>média de $n$ indivíduos</strong>. Quanto maior $n$, mais estreita é a distribuição de $\bar{Y}$.`,
          goodModel: r`"Embora uma nota individual de $1200$ no GRE ($z=0{,}75$) seja comum, uma média de $1200$ para $n=25$ alunos ($EP = 200/\sqrt{25} = 40$, $z=3{,}75$) seria extremamente incomum numa amostra aleatória."`,
          badTrap: r`Não usar $\sigma$ no lugar de $\sigma/\sqrt{n}$ ao calcular probabilidades sobre $\bar{Y}$!`,
          topic: 'Distribuições Amostrais'
        },
        {
          title: '4. Probabilidades Extremas sob Hipótese (t, χ², F)',
          meaning: r`Quando calculamos $P(S_A^2/S_B^2 \ge 2{,}5 \mid \sigma_A^2 = \sigma_B^2) \approx 0{,}032$, estamos medindo quão raro seria observar um resultado tão extremo <strong>se a hipótese fosse verdadeira</strong>.`,
          goodModel: r`"Se as variâncias das duas turmas fossem iguais, a chance de observar uma razão $s_A^2/s_B^2 \ge 2{,}5$ por puro acaso seria de apenas $3{,}2\%$. Como é baixa, há evidência estatística de que a variabilidade das notas difere entre os professores."`,
          badTrap: r`NUNCA escreva: "A probabilidade de $\sigma_A^2 = \sigma_B^2$ é $3{,}2\%$". A probabilidade é dos dados dada a hipótese, não da hipótese!`,
          topic: 'Pivotais e Testes'
        },
        {
          title: '5. Viés vs. EQM (Trade-off)',
          meaning: r`Um estimador não-viciado acerta o parâmetro <strong>em média</strong> ($E[\hat{\theta}] = \theta$), mas pode ter variância alta. O EQM combina os dois erros: $\text{EQM} = \text{Var} + \text{Viés}^2$.`,
          goodModel: r`"Embora $\hat{\sigma}_1^2$ (divisor $n$) seja viciado para $\sigma^2$, seu EQM é menor que o de $\hat{\sigma}_2^2$ (divisor $n-1$) na Normal, pois sua redução de variância compensa o pequeno viés."`,
          badTrap: r`Não ache que "não-viciado = sempre melhor". Um estimador viciado pode ter menor EQM (ex: $\hat{\sigma}_1^2$ com divisor $n$, $Y_{(n)}$ na Uniforme, ou $(Y+1)/(n+2)$ perto de $p=1/2$).`,
          topic: 'Propriedades de Estimadores'
        },
        {
          title: '6. Consistência (n → ∞) vs. Não-Viesamento',
          meaning: r`Não-viesamento é propriedade de <strong>amostra finita</strong>; consistência é propriedade <strong>assintótica</strong> ($n \to \infty$, $\hat{\theta}_n \stackrel{P}{\to} \theta$). Um não implica o outro!`,
          goodModel: r`"A média das duas primeiras observações $(Y_1+Y_2)/2$ é não-viciada para $\mu$, mas não é consistente pois sua variância $\sigma^2/2$ não vai a zero. Já $Y_{(n)}$ em $U(0,\theta)$ é viciado, mas consistente."`,
          badTrap: r`Não diga que "todo estimador não-viciado é consistente" nem que "todo estimador consistente é não-viciado".`,
          topic: 'Assintótica de Estimadores'
        },
        {
          title: '7. Suficiência e Invariância do EMV',
          meaning: r`Uma estatística suficiente $T(\mathbf{Y})$ resume toda a informação da amostra sobre $\theta$ sem perda. O EMV é invariante: para achar o EMV de $g(\theta)$, basta aplicar $g$ ao EMV $\hat{\theta}$.`,
          goodModel: r`"Como $\hat{\lambda} = \bar{X}$ é o EMV de $\lambda$ na Poisson, pela propriedade de invariância o EMV de $\phi = (1-e^{-\lambda})^5$ é simplesmente $\hat{\phi} = (1-e^{-\bar{X}})^5$."`,
          badTrap: r`Não confunda invariância do EMV com invariância de não-viesamento! Se $\hat{\theta}$ é não-viciado para $\theta$, $g(\hat{\theta})$ geralmente NÃO é não-viciado para $g(\theta)$ (ex: $\hat{\theta}=1/\bar{Y}$ na Exponencial).`,
          topic: 'Máxima Verossimilhança'
        },
        {
          title: '8. Informação de Fisher, Curvatura e LICR',
          meaning: r`$I(\theta) = -E[\ell_1''(\theta)]$ mede a <strong>curvatura esperada</strong> da log-verossimilhança. Quanto mais fechada/curva a verossimilhança em torno do pico, maior $I(\theta)$ e menor a variância assintótica $1/(n I(\theta))$ do EMV.`,
          goodModel: r`"Quando $n$ cresce, a log-verossimilhança torna-se mais concentrada (maior $I_n(\theta)$), fazendo com que a variância assintótica do EMV atinja o Limite Inferior de Cramér-Rao $\frac{1}{n I(\theta)}$."`,
          badTrap: r`Em modelos não-regulares onde o suporte depende de $\theta$ (como $U(0,\theta)$ ou $U(-\theta,\theta)$), as condições de regularidade do LICR e da normalidade assintótica padrão do EMV NÃO valem!`,
          topic: 'Informação de Fisher'
        }
      ],
      quiz: [
        {
          id: 'interp_q1',
          source: 'Conceito · IC',
          prompt: r`Um relatório afirma: "O $\text{IC}[\mu; 0{,}95] = [21{,}5;\; 32{,}5]$ mostra que a probabilidade de $\mu$ estar entre $21{,}5$ e $32{,}5$ é $95\%$." Essa afirmação está:`,
          options: [
            r`Incorreta: $\mu$ é uma constante fixa (não aleatória). O correto é dizer que temos $95\%$ de confiança de que o intervalo contenha $\mu$, pois o método acerta em $95\%$ das amostras.`,
            r`Correta: é exatamente a definição frequentista de intervalo de confiança.`,
            r`Incorreta apenas porque deveria ser $95\%$ dos indivíduos da população.`,
            r`Correta se a população for Normal.`
          ],
          correctIndex: 0,
          explanation: r`Na abordagem frequentista, $\mu$ é fixo; quem varia de amostra para amostra são os extremos aleatórios do intervalo.`
        },
        {
          id: 'interp_q2',
          source: 'Conceito · Amplitude do IC',
          prompt: r`Mantendo $\sigma$ e o nível de confiança fixos, se quisermos reduzir a margem de erro do IC pela <strong>metade</strong>, o tamanho amostral $n$ deve:`,
          options: [
            r`Ser multiplicado por $4$ (pois $E \propto 1/\sqrt{n}$).`,
            r`Ser multiplicado por $2$.`,
            r`Ser dividido por $2$.`,
            r`Ser multiplicado por $\sqrt{2}$.`
          ],
          correctIndex: 0,
          explanation: r`Como $E = z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$, para dividir $E$ por $2$ é necessário multiplicar $n$ por $2^2 = 4$.`
        },
        {
          id: 'interp_q3',
          source: 'Conceito · Dist. Amostral (GRE)',
          prompt: r`No GRE ($\mu=1050, \sigma=200$), qual evento é MAIS improvável sob amostragem aleatória?`,
          options: [
            r`A média de $25$ alunos ser $\ge 1200$ ($z = 3{,}75$).`,
            r`Um único aluno tirar $\ge 1200$ ($z = 0{,}75$).`,
            r`A média de $4$ alunos ser $\ge 1200$ ($z = 1{,}50$).`,
            r`Todos têm a mesma probabilidade.`
          ],
          correctIndex: 0,
          explanation: r`Quanto maior $n$, menor o erro padrão $\sigma/\sqrt{n}$, logo um mesmo desvio de $150$ pontos acima da média representa muito mais desvios padrões ($z=3{,}75$)!`
        },
        {
          id: 'interp_q4',
          source: 'Conceito · Razão F',
          prompt: r`Em uma comparação de variâncias de duas turmas, obtivemos $P(F_{14,19} \ge 2{,}5) \approx 0{,}032$ sob a hipótese $\sigma_A^2 = \sigma_B^2$. O que isso indica?`,
          options: [
            r`Que se as variâncias populacionais fossem iguais, uma razão $\ge 2{,}5$ seria incomum ($3{,}2\%$); logo há evidência contra $\sigma_A^2 = \sigma_B^2$.`,
            r`Que a probabilidade de $\sigma_A^2 = \sigma_B^2$ ser verdadeira é $3{,}2\%$.`,
            r`Que $\sigma_A^2$ é exatamente $2{,}5$ vezes maior que $\sigma_B^2$.`,
            r`Que devemos aumentar $n$ porque $3{,}2\%$ é inválido.`
          ],
          correctIndex: 0,
          explanation: r`A probabilidade calculada pressupõe $\sigma_A^2 = \sigma_B^2$ verdadeira; ser baixa ($3{,}2\%$) fornece evidência contra essa hipótese.`
        },
        {
          id: 'interp_q5',
          source: 'Conceito · Estimador vs Estimativa',
          prompt: r`Em um estudo de opinião, antes da coleta definimos $\hat{p} = \frac{1}{n}\sum Y_i$; após coletar $100$ respostas, calculamos $0{,}64$. Respectivamente, $\hat{p}$ e $0{,}64$ são:`,
          options: [
            r`Estimador (variável aleatória) e estimativa (valor numérico observado).`,
            r`Parâmetro e estimador.`,
            r`Estimativa e parâmetro.`,
            r`Distribuição amostral e viés.`
          ],
          correctIndex: 0,
          explanation: r`Estimador é a regra/variável aleatória; estimativa é o número específico resultante da amostra observada.`
        },
        {
          id: 'interp_q6',
          source: 'Conceito · Viés vs Consistência',
          prompt: r`Qual das afirmações abaixo é VERDADEIRA?`,
          options: [
            r`Um estimador pode ser viciado e consistente ao mesmo tempo (como $\hat{\sigma}_1^2$ na Normal ou $Y_{(n)}$ na Uniforme $U(0,\theta)$).`,
            r`Todo estimador não-viciado é necessariamente consistente.`,
            r`Todo estimador consistente é necessariamente não-viciado para todo $n$.`,
            r`Se o viés é zero, o EQM é zero.`
          ],
          correctIndex: 0,
          explanation: r`Consistência exige que tanto o viés quanto a variância tendam a $0$ quando $n \to \infty$ (não exige viés $= 0$ para $n$ finito). E $(Y_1+Y_2)/2$ mostra que não-viciado não implica consistente.`
        },
        {
          id: 'interp_q7',
          source: 'Conceito · EQM',
          prompt: r`Se dois estimadores $\hat{\theta}_1$ e $\hat{\theta}_2$ são ambos não-viciados para $\theta$, como decidimos qual tem menor EQM?`,
          options: [
            r`Comparando diretamente suas variâncias, pois para estimadores não-viciados $\text{EQM}(\hat{\theta}) = \text{Var}(\hat{\theta})$.`,
            r`Pelo Teorema Central do Limite.`,
            r`Ambos têm automaticamente o mesmo EQM.`,
            r`Pelo valor da estimativa em uma única amostra.`
          ],
          correctIndex: 0,
          explanation: r`Como $\text{EQM} = \text{Var} + \text{Viés}^2$, quando o viés é zero o EQM coincide exatamente com a variância.`
        },
        {
          id: 'interp_q8',
          source: 'Conceito · Invariância do EMV',
          prompt: r`Se $\hat{\lambda} = \bar{Y}$ é o EMV de $\lambda$ na $\text{Poisson}(\lambda)$, qual é o EMV da probabilidade $P(Y = 0) = e^{-\lambda}$?`,
          options: [
            r`$e^{-\bar{Y}}$, pela propriedade de invariância do EMV.`,
            r`Não é possível saber sem reescrever a função de verossimilhança em termos de $e^{-\lambda}$.`,
            r`$1 - \bar{Y}$.`,
            r`$\bar{Y} e^{-\bar{Y}}$.`
          ],
          correctIndex: 0,
          explanation: r`A propriedade de invariância garante que o EMV de $g(\theta)$ é $g(\hat{\theta})$ diretamente.`
        },
        {
          id: 'interp_q9',
          source: 'Conceito · EMV na Exponencial',
          prompt: r`Sabendo que $\hat{\theta} = 1/\bar{Y}$ é o EMV de $\theta$ na $\text{Exp}(\theta)$, é verdade que $E[\hat{\theta}] = \theta$?`,
          options: [
            r`Falso: $\hat{\theta}$ é viciado em amostras finitas ($E[1/\bar{Y}] > \theta$), embora seja consistente e assintoticamente não-viciado.`,
            r`Verdadeiro: porque $\bar{Y}$ é não-viciado para $1/\theta$.`,
            r`Verdadeiro: todo EMV é não-viciado.`,
            r`Falso: $\hat{\theta}$ é inconsistente.`
          ],
          correctIndex: 0,
          explanation: r`O não-viesamento não é invariante sob transformações não-lineares ($E[g(T)] \neq g(E[T])$ pela Desigualdade de Jensen).`
        },
        {
          id: 'interp_q10',
          source: 'Conceito · Fisher & LICR',
          prompt: r`Na distribuição assintótica do EMV ($\hat{\theta} \approx N(\theta, \frac{1}{n I(\theta)})$), o que acontece se dobrarmos o tamanho amostral de $n$ para $2n$?`,
          options: [
            r`A variância assintótica cai pela metade e o erro padrão assintótico cai por $\sqrt{2}$ (a curva de log-verossimilhança fica mais estreita).`,
            r`A variância assintótica cai por $4$.`,
            r`A Informação de Fisher $I(\theta)$ de 1 observação dobra.`,
            r`A variância assintótica não muda.`
          ],
          correctIndex: 0,
          explanation: r`A informação total $I_n(\theta) = n I(\theta)$ dobra para $2n I(\theta)$, logo seu inverso (a variância assintótica) cai pela metade.`
        }
      ]
    },
    summaries: {
      decisionTree: [
        { question: 'Preciso limitar probabilidade sem saber a distribuição exata?', answer: r`Só conhece $E[Y]$ ($Y\ge 0$): <strong>Markov</strong>. Conhece $E[Y]$ e $\text{Var}(Y)$: <strong>Chebyshev</strong>. Soma/média com $n$ grande: <strong>TCL</strong>.` },
        { question: 'Qual pivotal usar para média μ de população Normal?', answer: r`$\sigma$ conhecido $\to Z \sim N(0,1)$. $\sigma$ desconhecido $\to T \sim t_{n-1}$. ($n$ grande sem Normalidade $\to$ assintoticamente $N(0,1)$ via Slutsky).` },
        { question: 'Qual pivotal para variância ou razão de variâncias?', answer: r`1 amostra: $\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$. 2 amostras indep.: $\frac{S_A^2/\sigma_A^2}{S_B^2/\sigma_B^2} \sim F_{(n_A-1, n_B-1)}$.` },
        { question: 'Como comparar dois estimadores?', answer: r`Calcule Viés $= E[\hat{\theta}]-\theta$, $\text{Var}(\hat{\theta})$ e $\text{EQM} = \text{Var} + \text{Viés}^2$. Consistência MQ: $\text{EQM} \to 0$.` },
        { question: 'Como achar EMV e sua distribuição assintótica?', answer: r`Caso regular: $\ell'(\theta)=0$ (cheque suporte!). Para $\hat{\theta}$: $N(\theta, \frac{1}{n I(\theta)})$. Para $g(\hat{\theta})$: Método Delta $N(g(\theta), \frac{[g'(\theta)]^2}{n I(\theta)})$.` }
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
        { dist: r`$\text{Geo}(p)$ em $\{1,2,\dots\}$`, emv: r`$\hat{p} = 1/\bar{Y}$`, fisher: r`$I(p) = \frac{1}{p^2(1-p)}$`, asymp: r`$N\left(p,\; \frac{p^2(1-p)}{n}\right)$` },
        { dist: r`$N(\mu, \sigma^2)$`, emv: r`$\hat{\mu}=\bar{Y},\; \hat{\sigma}^2=\frac{1}{n}\sum(Y_i-\bar{Y})^2$`, fisher: r`$I(\mu)=1/\sigma^2,\; I(\sigma^2)=\frac{1}{2\sigma^4}$`, asymp: r`$\hat{\mu}\sim N(\mu,\frac{\sigma^2}{n}),\; \hat{\sigma}^2\sim N(\sigma^2,\frac{2\sigma^4}{n})$` },
        { dist: r`$\text{Cauchy}(\theta, 1)$`, emv: r`Numérico (sem forma fechada)`, fisher: r`$I(\theta) = 1/2$`, asymp: r`$N(\theta,\; 2/n)$` }
      ]
    }
  };
})();
