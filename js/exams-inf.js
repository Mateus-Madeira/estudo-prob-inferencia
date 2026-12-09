(function () {
  const r = String.raw;
  window.STAT_DATA = window.STAT_DATA || {};
  window.STAT_DATA.inf = window.STAT_DATA.inf || {};

  var svgTriade =
    '<div class="exam-svg-wrap">' +
      '<svg viewBox="0 0 560 220" width="100%" style="max-width:560px; display:block; margin:0.5rem auto;" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="560" height="220" rx="10" fill="#0f172a" stroke="rgba(148,163,184,0.28)"/>' +
        '<line x1="55" y1="185" x2="520" y2="185" stroke="#64748b" stroke-width="1.4"/>' +
        '<line x1="55" y1="25" x2="55" y2="185" stroke="#64748b" stroke-width="1.4"/>' +
        '<path d="M 85 165 Q 200 35 285 45 T 490 170" fill="none" stroke="#38bdf8" stroke-width="2.6"/>' +
        '<line x1="255" y1="44" x2="255" y2="185" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<circle cx="255" cy="44" r="4.5" fill="#22c55e"/>' +
        '<text x="255" y="202" fill="#4ade80" font-size="12" font-weight="700" text-anchor="middle">θ̂ (EMV)</text>' +
        '<line x1="150" y1="108" x2="150" y2="185" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<circle cx="150" cy="108" r="4.5" fill="#f59e0b"/>' +
        '<text x="150" y="202" fill="#fbbf24" font-size="12" font-weight="700" text-anchor="middle">θ₀ (H₀)</text>' +
        '<line x1="150" y1="44" x2="268" y2="44" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 2"/>' +
        '<line x1="150" y1="44" x2="150" y2="108" stroke="#a855f7" stroke-width="2.8"/>' +
        '<text x="144" y="66" fill="#d8b4fe" font-size="11.5" font-weight="700" text-anchor="end">TRV: 2[ℓ(θ̂)−ℓ(θ₀)]</text>' +
        '<line x1="150" y1="176" x2="255" y2="176" stroke="#22c55e" stroke-width="2.5"/>' +
        '<text x="202" y="168" fill="#86efac" font-size="11.5" font-weight="700" text-anchor="middle">Wald: (θ̂−θ₀)²·I(θ̂)</text>' +
        '<line x1="115" y1="142" x2="195" y2="64" stroke="#f59e0b" stroke-width="2.2"/>' +
        '<text x="202" y="106" fill="#fcd34d" font-size="11.5" font-weight="700">Escore: inclinação U(θ₀)</text>' +
        '<text x="64" y="36" fill="#cbd5e1" font-size="11">ℓ(θ)</text>' +
      '</svg>' +
      '<div class="viz-note">TRV mede a queda vertical em ℓ(θ); Wald mede a distância horizontal ponderada pela curvatura em θ̂; Escore mede a inclinação da tangente em θ₀.</div>' +
    '</div>';

  window.STAT_DATA.inf.solvedExams = {
    theoryBank: {
      lgn: {
        id: 'lgn',
        label: 'Lei Fraca dos Grandes Números (LFGN)',
        category: 'Convergências',
        formula: r`Para $Y_1, \dots, Y_n$ iid com $E[Y_i] = \mu$ finito (e na prova por Chebyshev, $\text{Var}(Y_i) = \sigma^2 < \infty$): $\bar{Y}_n \stackrel{P}{\longrightarrow} \mu$, isto é, $\forall \varepsilon > 0,\; \lim_{n\to\infty} P(|\bar{Y}_n - \mu| \ge \varepsilon) = 0$.`,
        conditions: r`Amostra iid, esperança finita $E|Y_1| < \infty$ (Khinchin) ou $\text{Var}(Y_1) = \sigma^2 < \infty$ (via Chebyshev).`,
        tip: r`Quando o enunciado pedir "usando a definição de convergência em probabilidade", escreva $P(|\bar{Y}_n - \mu| \ge \varepsilon)$ e limite por cima usando Chebyshev: $\frac{\sigma^2}{n\varepsilon^2} \to 0$.`
      },
      chebyshev: {
        id: 'chebyshev',
        label: 'Desigualdade de Chebyshev',
        category: 'Desigualdades',
        formula: r`Se $E[W] = \mu_W$ e $\text{Var}(W) = \sigma_W^2 < \infty$, então $\forall \varepsilon > 0$: $P(|W - \mu_W| \ge \varepsilon) \le \frac{\text{Var}(W)}{\varepsilon^2}$.`,
        conditions: r`Exige apenas existência do 2º momento (variância finita), sem assumir Normalidade.`,
        tip: r`Para $W = \bar{Y}_n$, lembre que $\text{Var}(\bar{Y}_n) = \sigma^2 / n$. Como $n$ vai para o denominador, o limite vai a $0$ quando $n \to \infty$.`
      },
      tcl: {
        id: 'tcl',
        label: 'Teorema Central do Limite (Lindeberg-Lévy)',
        category: 'Convergências',
        formula: r`Se $Y_1, \dots, Y_n$ são iid com $E[Y_i] = \mu$ e $0 < \text{Var}(Y_i) = \sigma^2 < \infty$, então $\frac{\bar{Y}_n - \mu}{\sigma / \sqrt{n}} \stackrel{D}{\longrightarrow} N(0, 1)$, ou assintoticamente $\bar{Y}_n \approx N(\mu,\; \sigma^2 / n)$.`,
        conditions: r`Independência, mesma distribuição (iid), variância finita $\sigma^2 < \infty$ e $n$ suficientemente grande.`,
        tip: r`Mesmo que a população seja Gama/Exponencial (assimétrica), o TCL garante aproximação Normal para $\bar{Y}_n$ com erro padrão $\sigma/\sqrt{n}$.`
      },
      estimacao_elementos: {
        id: 'estimacao_elementos',
        label: 'População, Parâmetro, Estimador e Estimativa',
        category: 'Fundamentos',
        formula: r`Parâmetro $\theta \in \Theta$ (fixo, desconhecido) $\to$ Amostra aleatória $(Y_1, \dots, Y_n)$ $\to$ Estimador $\hat{\theta} = T(Y_1,\dots,Y_n)$ (variável aleatória) $\to$ Estimativa $\hat{\theta}(\mathbf{y})$ (número observado).`,
        conditions: r`O estimador depende apenas da amostra (não pode conter parâmetros desconhecidos).`,
        tip: r`Na prova, diferencie sempre: estimador tem letra maiúscula $Y_i$ (tem distribuição amostral); estimativa é o número calculado com os dados observados $y_i$.`
      },
      ic_media_z_t: {
        id: 'ic_media_z_t',
        label: 'IC para Média (Z vs. t de Student)',
        category: 'Estimação Intervalar',
        formula: r`$\sigma$ conhecido (ou $n$ grande via TCL + Slutsky): $\bar{y} \pm z_{\alpha/2}\frac{\sigma \text{ ou } s}{\sqrt{n}}$. População Normal com $\sigma$ desconhecido: $\bar{y} \pm t_{n-1;\,\alpha/2}\frac{s}{\sqrt{n}}$.`,
        conditions: r`Para usar $t_{n-1}$ exato, exige-se Normalidade da população e amostra aleatória independente.`,
        tip: r`Em amostras grandes ($n \ge 30$) de populações não-Normais (como Exponencial/Gama), use $z_{\alpha/2}$ com $s/\sqrt{n}$ justificando por TCL + Slutsky!`
      },
      ic_proporcao: {
        id: 'ic_proporcao',
        label: 'IC para Proporção e Tamanho Amostral n',
        category: 'Estimação Intervalar',
        formula: r`$\text{IC}[p;\; 1-\alpha] = \hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$ e tamanho amostral mínimo $n = \left\lceil \frac{z_{\alpha/2}^2\,\hat{p}(1-\hat{p})}{E^2} \right\rceil$.`,
        conditions: r`Aproximação Normal (TCL) válida quando $n$ é grande ($n\hat{p} \ge 5$ e $n(1-\hat{p}) \ge 5$).`,
        tip: r`Sempre arredonde $n$ para cima (teto $\lceil \cdot \rceil$) para garantir que a margem de erro não ultrapasse o limite $E$.`
      },
      ic_diff_medias: {
        id: 'ic_diff_medias',
        label: 'IC para Diferença de Médias (Variâncias Iguais)',
        category: 'Estimação Intervalar',
        formula: r`$(\bar{x}_1 - \bar{x}_2) \pm t_{n_1+n_2-2;\,\alpha/2}\cdot s_p\sqrt{\frac{1}{n_1} + \frac{1}{n_2}}$, com variância combinada $s_p^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1 + n_2 - 2}$.`,
        conditions: r`Duas populações Normais, amostras independentes e homocedasticidade ($\sigma_1^2 = \sigma_2^2$).`,
        tip: r`Se o zero ($0$) ficar fora do IC e todo o intervalo for positivo ($> 0$), há evidência estatística de que $\mu_1 > \mu_2$.`
      },
      ic_variancia_chi2: {
        id: 'ic_variancia_chi2',
        label: 'IC e Distribuição Amostral para Variância (χ²)',
        category: 'Estimação Intervalar',
        formula: r`$\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1} \implies \text{IC}[\sigma^2;\; 1-\alpha] = \left[\frac{(n-1)s^2}{\chi^2_{n-1;\, 1-\alpha/2}};\; \frac{(n-1)s^2}{\chi^2_{n-1;\, \alpha/2}}\right]$. Se $\mu$ é conhecido, $\frac{n\sigma_n^2}{\sigma^2} = \sum \left(\frac{Y_i-\mu}{\sigma}\right)^2 \sim \chi^2_n$.`,
        conditions: r`População Normal (a Qui-quadrado é sensível à falta de Normalidade!).`,
        tip: r`O quantil MAIOR da $\chi^2$ vai sempre no denominador da ESQUERDA (limite inferior), e o quantil MENOR vai no denominador da DIREITA.`
      },
      ic_interpretacao: {
        id: 'ic_interpretacao',
        label: 'Interpretação Frequentista do IC e Decisão',
        category: 'Interpretação',
        formula: r`Em $1-\alpha$ das amostras repetidas de mesmo tamanho, o intervalo aleatório construído conterá o parâmetro fixo $\theta$.`,
        conditions: r`Nunca atribuir probabilidade ao parâmetro fixo após observar a amostra.`,
        tip: r`Para testar $H_0: \theta = \theta_0$ via IC bilateral: se $\theta_0 \notin \text{IC}$, rejeitamos $\theta_0$; se $\theta_0 \in \text{IC}$, não temos evidência para rejeitar $\theta_0$.`
      },
      suficiencia_neyman: {
        id: 'suficiencia_neyman',
        label: 'Estatística Suficiente e Fatoração de Neyman',
        category: 'Suficiência & Verossimilhança',
        formula: r`$T(\mathbf{Y})$ é suficiente para $\theta$ $\iff$ $L(\theta; \mathbf{y}) = g(T(\mathbf{y}), \theta)\cdot h(\mathbf{y})$, onde $h(\mathbf{y})$ não depende de $\theta$.`,
        conditions: r`A distribuição condicional $\mathbf{Y} \mid T(\mathbf{Y}) = t$ não depende de $\theta$.`,
        tip: r`Isole tudo que multiplica ou soma com $\theta$ em $g(T,\theta)$ e jogue constantes ou produtos puros de $y_i$ (como $\prod y_i^2$) para $h(\mathbf{y})$.`
      },
      verossimilhanca_emv: {
        id: 'verossimilhanca_emv',
        label: 'Verossimilhança, Log-Verossimilhança e EMV',
        category: 'Estimação Pontual',
        formula: r`$L(\theta; \mathbf{y}) = \prod_{i=1}^n f(y_i; \theta)$, $\ell(\theta) = \ln L(\theta)$. Caso regular: $\ell'(\hat{\theta}) = 0$ com $\ell''(\hat{\theta}) < 0$.`,
        conditions: r`Suporte de $Y$ independente de $\theta$ e derivabilidade em $\theta$ para usar cálculo; caso contrário, analise a fronteira.`,
        tip: r`Sempre cheque a 2ª derivada $\ell''(\hat{\theta}) < 0$ (ou matriz Hessiana negativa definida) para provar que é ponto de máximo!`
      },
      escore_fisher: {
        id: 'escore_fisher',
        label: 'Função Escore e Informação de Fisher (Observada e Esperada)',
        category: 'Teoria Assintótica',
        formula: r`$U(\theta) = \nabla \ell(\theta)$, $E[U(\theta)] = 0$, $\text{Var}(U(\theta)) = I_n(\theta) = -E[\ell''(\theta)]$. Observada: $J(\theta) = -\nabla^2 \ell(\theta)$.`,
        conditions: r`Condições de regularidade (troca da derivada pela integral).`,
        tip: r`Use $E[U(\theta)] = 0$ para achar esperanças complicadas (como $E[\ln Y] = \mu$ na Lognormal) em duas linhas!`
      },
      ortogonalidade: {
        id: 'ortogonalidade',
        label: 'Ortogonalidade de Parâmetros',
        category: 'Teoria Assintótica',
        formula: r`Dois parâmetros $\theta_1, \theta_2$ são ortogonais $\iff$ o elemento fora da diagonal da Informação Esperada é nulo: $I_{12}(\theta_1, \theta_2) = -E\left[\frac{\partial^2 \ell}{\partial \theta_1 \partial \theta_2}\right] = 0$.`,
        conditions: r`Verifica-se na Informação Esperada $I_n(\theta)$ (mesmo quando $J_{12}$ observada só zera em $\hat{\theta}$).`,
        tip: r`Quando são ortogonais, $\hat{\theta}_1$ e $\hat{\theta}_2$ são assintoticamente independentes (covariância assintótica nula)!`
      },
      vies_consistencia_eqm: {
        id: 'vies_consistencia_eqm',
        label: 'Viés, Consistência e EQM',
        category: 'Propriedades de Estimadores',
        formula: r`$B(\hat{\theta}) = E[\hat{\theta}] - \theta$; $\text{EQM}(\hat{\theta}) = \text{Var}(\hat{\theta}) + [B(\hat{\theta})]^2$. Consistência em MQ: $\lim_{n\to\infty}\text{EQM}(\hat{\theta}_n) = 0$.`,
        conditions: r`Consistência em média quadrática implica consistência em probabilidade ($\hat{\theta}_n \stackrel{P}{\to} \theta$).`,
        tip: r`Para comparar dois estimadores (como $2\bar{Y}$ e $Y_{(n)}$ na Uniforme), compare o EQM: $O(1/n^2)$ vence $O(1/n)$!`
      },
      emv_otimas: {
        id: 'emv_otimas',
        label: 'Condições de Regularidade & Propriedades Ótimas do EMV',
        category: 'Teoria Assintótica',
        formula: r`Sob regularidade: (1) Consistência ($\hat{\theta} \stackrel{P}{\to} \theta$); (2) Normalidade Assintótica; (3) Eficiência Assintótica (atinge LICR); (4) Invariância ($\widehat{g(\theta)} = g(\hat{\theta})$); (5) Função de estatística suficiente.`,
        conditions: r`Suporte independente de $\theta$, identificabilidade, $\theta_0$ ponto interior do espaço paramétrico, derivadas até 3ª ordem e troca de derivada com integral.`,
        tip: r`Atenção: o EMV NÃO é necessariamente não-viciado em amostra finita (ex: $\hat{\sigma}^2$ divide por $n$), mas é assintoticamente não-viciado.`
      },
      dist_assintotica_emv: {
        id: 'dist_assintotica_emv',
        label: 'Distribuição Assintótica do EMV e IC de Wald',
        category: 'Teoria Assintótica',
        formula: r`$\hat{\theta} \stackrel{\text{ass}}{\sim} N\!\left(\theta,\; I_n^{-1}(\theta)\right)$. IC de Wald $(1-\alpha)$: $\hat{\theta} \pm z_{\alpha/2}\sqrt{[I_n^{-1}(\hat{\theta})]_{jj}}$.`,
        conditions: r`Condições de regularidade e tamanho amostral grande.`,
        tip: r`Substitua os parâmetros desconhecidos na matriz $I_n^{-1}(\theta)$ pelos respectivos EMVs $\hat{\theta}$ para obter o erro padrão estimado.`
      },
      metodo_momentos: {
        id: 'metodo_momentos',
        label: 'Método dos Momentos (MM)',
        category: 'Estimação Pontual',
        formula: r`Iguale $E[Y^k] = \frac{1}{n}\sum_{i=1}^n Y_i^k$ para $k=1,\dots,p$ e resolva para o vetor de parâmetros.`,
        conditions: r`Existência dos momentos populacionais necessários.`,
        tip: r`Em $U(0,\theta)$, $E[Y] = \theta/2 \implies \hat{\theta}_{MM} = 2\bar{Y}$, que pode ficar menor que $\max Y_i$ (estimativa impossível!).`
      },
      caso_nao_regular: {
        id: 'caso_nao_regular',
        label: 'EMV em Caso Não-Regular (Suporte Depende de θ)',
        category: 'Estimação Pontual',
        formula: r`Use a função indicadora $\mathbb{I}_{[a(\theta),\, b(\theta)]}(y_i)$ no produto: $y_i \le \theta \;\forall i \iff \theta \ge Y_{(n)}$; $y_i \ge \theta \;\forall i \iff \theta \le Y_{(1)}$.`,
        conditions: r`Não derive em relação a $\theta$ quando $L(\theta)$ é monótona até a restrição da amostra!`,
        tip: r`Na $U(0,\theta)$, $L(\theta) = \theta^{-n}\mathbb{I}_{\{\theta \ge Y_{(n)}\}}$ é decrescente $\implies \hat{\theta} = Y_{(n)}$. Na Pareto($\theta, \alpha$), $L$ cresce em $\theta \le Y_{(1)} \implies \hat{\theta} = Y_{(1)}$.`
      },
      invariancia_delta: {
        id: 'invariancia_delta',
        label: 'Invariância do EMV, Monotonicidade e Método Delta',
        category: 'Estimação & Assintótica',
        formula: r`EMV de $\tau(\theta)$ é $\tau(\hat{\theta})$. IC exato (se $\tau$ é estritamente crescente): $[\tau(L),\; \tau(U)]$. IC via Método Delta: $\tau(\hat{\theta}) \pm z_{\alpha/2}\,|\tau'(\hat{\theta})|\,\text{EP}(\hat{\theta})$.`,
        conditions: r`$\tau$ bijetora para transformação direta de IC; $\tau'(\theta) \neq 0$ para o Método Delta.`,
        tip: r`Para $\tau(\mu) = e^\mu$, a função exponencial é estritamente crescente — logo $[e^{L_\mu};\; e^{U_\mu}]$ preserva exatamente o nível de confiança e nunca dá limite negativo!`
      },
      intervalo_verossimilhanca: {
        id: 'intervalo_verossimilhanca',
        label: 'Intervalo de Verossimilhança / Deviance',
        category: 'Estimação Intervalar',
        formula: r`$\{\theta : 2[\ell(\hat{\theta}) - \ell(\theta)] \le \chi^2_{1;\,1-\alpha}\}$ (ou via razão relativa $L(\theta)/L(\hat{\theta}) \ge c$).`,
        conditions: r`Sob regularidade, $D(\theta_0) = 2[\ell(\hat{\theta}) - \ell(\theta_0)] \stackrel{\text{ass}}{\sim} \chi^2_1$.`,
        tip: r`Diferente do IC de Wald (sempre simétrico), o intervalo de verossimilhança acompanha a assimetria da curva $\ell(\theta)$, é invariante a reparametrizações e respeita o espaço paramétrico.`
      },
      triade_testes: {
        id: 'triade_testes',
        label: 'Tríade Assintótica: TRV, Wald e Escore',
        category: 'Testes de Hipóteses',
        formula: r`Sob $H_0: \theta = \theta_0$ (ou $\psi = \psi_0$ com EMV restrito $\tilde{\theta}_0$): $D_{\text{TRV}} = 2[\ell(\hat{\theta}) - \ell(\tilde{\theta}_0)]$, $W = (\hat{\psi}-\psi_0)^2 / \widehat{\text{Var}}(\hat{\psi})$ e $S = U_\psi(\tilde{\theta}_0)^2 \cdot [I_n^{-1}(\tilde{\theta}_0)]_{\psi\psi}$, todos $\stackrel{D}{\to} \chi^2_1$.`,
        conditions: r`Equivalentes assintoticamente para $n \to \infty$, mas diferem em amostras finitas.`,
        tip: r`Em amostras normais com $H_0: \mu = \mu_0$, $\hat{\sigma}_0^2 = \frac{1}{n}\sum (y_i-\mu_0)^2$ (restrito!), então $D_{\text{TRV}} = n\ln(\hat{\sigma}_0^2/\hat{\sigma}^2)$, $S = \frac{n(\bar{y}-\mu_0)^2}{\hat{\sigma}_0^2}$ e $W = \frac{n(\bar{y}-\mu_0)^2}{\hat{\sigma}^2}$, sempre satisfazendo $S \le D_{\text{TRV}} \le W$!`
      },
      teste_variancia_chi2: {
        id: 'teste_variancia_chi2',
        label: 'Teste Unilateral para Variância (χ²)',
        category: 'Testes de Hipóteses',
        formula: r`Para $H_0: \sigma^2 \le \sigma_0^2$ vs $H_1: \sigma^2 > \sigma_0^2$, use $Q = \frac{(n-1)S^2}{\sigma_0^2} \sim \chi^2_{n-1}$ sob $\sigma^2 = \sigma_0^2$. Rejeita $H_0$ se $Q > \chi^2_{n-1;\,1-\alpha}$.`,
        conditions: r`População Normal (ou, assintoticamente para $n$ grande, teste de Wald $Z = (\hat{\sigma}^2 - \sigma_0^2)/\sqrt{2\hat{\sigma}^4/n}$).`,
        tip: r`Em amostras pequenas ($n=10$), o teste exato $\chi^2_{n-1}$ é muito mais confiável que a aproximação Normal assintótica.`
      }
    },
    booklets: [
      {
        id: 'cad1',
        shortTitle: 'Caderno 1 · LGN, TCL & ICs',
        title: 'Caderno 1 · Convergências, Distribuições Amostrais e ICs',
        subtitle: 'Lei Fraca, Teorema Central do Limite, distribuições amostrais e construção/interpretação de intervalos de confiança.',
        questions: [
          {
            id: 'c1_q1',
            number: 'Questão 1',
            title: 'Lei Fraca dos Grandes Números (LFGN)',
            statement: r`<p>Explique formalmente o que afirma a Lei Fraca dos Grandes Números e quais as condições necessárias. Apresente um exemplo prático da aplicação dessa Lei.</p>`,
            items: [
              {
                id: 'c1_q1_main',
                label: 'Resolução completa',
                prompt: r`Enunciado formal, condições e exemplo prático da LFGN.`,
                theoryIds: ['lgn', 'chebyshev'],
                finalAnswer: r`$\bar{Y}_n \stackrel{P}{\to} \mu$ quando $Y_i$ são iid com $E[Y_i] = \mu$ finito (e $\text{Var}(Y_i) = \sigma^2 < \infty$ na demonstração via Chebyshev).`,
                explanation: {
                  idea: r`A LFGN garante que a média amostral $\bar{Y}_n$ se concentra arbitrariamente perto da média populacional $\mu$ com probabilidade tendendo a $1$ quando $n$ cresce.`,
                  steps: [
                    r`<strong>Passo 1 (Enunciado formal):</strong> Seja $Y_1, Y_2, \dots, Y_n$ uma sequência de variáveis aleatórias independentes e identicamente distribuídas (iid) com média $E[Y_i] = \mu$ finita. Definindo $\bar{Y}_n = \frac{1}{n}\sum_{i=1}^n Y_i$, a LFGN afirma que $\bar{Y}_n \stackrel{P}{\longrightarrow} \mu$, isto é, para todo $\varepsilon > 0$: $$\lim_{n\to\infty} P(|\bar{Y}_n - \mu| \ge \varepsilon) = 0 \quad (\text{ou } \lim_{n\to\infty} P(|\bar{Y}_n - \mu| < \varepsilon) = 1).$$`,
                    r`<strong>Passo 2 (Condições necessárias e demonstração rápida):</strong> Na versão de Khinchin, basta amostra iid com $E|Y_1| < \infty$. Assumindo também variância finita $\text{Var}(Y_i) = \sigma^2 < \infty$, temos $E[\bar{Y}_n] = \mu$ e $\text{Var}(\bar{Y}_n) = \sigma^2/n$; pela Desigualdade de Chebyshev, $P(|\bar{Y}_n - \mu| \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2} \xrightarrow{n\to\infty} 0$.`,
                    r`<strong>Passo 3 (Exemplo prático):</strong> Ao lançar uma moeda honesta ($p = 0{,}5$, $\text{Ber}(0{,}5)$) $n$ vezes, a proporção amostral de caras $\hat{p}_n = \bar{Y}_n$ pode oscilar bastante para $n = 10$, mas converge em probabilidade para $0{,}5$ à medida que $n$ cresce (ex.: $n = 10.000$).`
                  ],
                  pitfalls: r`Não confundir a LFGN (convergência em probabilidade para a constante $\mu$) com o TCL (convergência em distribuição de $\sqrt{n}(\bar{Y}_n - \mu)$ para Normal). Também não aplicar na distribuição de Cauchy, pois ela não possui $E|Y_1| < \infty$.`,
                  shortcut: r`Memorize os 3 pilares: (1) iid + esperança finita, (2) $\forall \varepsilon > 0,\; P(|\bar{Y}_n-\mu|\ge\varepsilon)\to 0$, (3) justificativa via Chebyshev $\sigma^2/(n\varepsilon^2) \to 0$.`
                }
              }
            ]
          },
          {
            id: 'c1_q2',
            number: 'Questão 2',
            title: 'Conceito e Etapas do Processo de Estimação',
            statement: r`<p>A estimação é um dos pilares centrais da Inferência Estatística.</p>`,
            items: [
              {
                id: 'c1_q2_a',
                label: 'Item (a)',
                prompt: r`Defina o conceito de estimação e descreva como se dá o processo de estimação, definindo formalmente os elementos que dele fazem parte.`,
                theoryIds: ['estimacao_elementos'],
                finalAnswer: r`Estimação é o processo de inferir um parâmetro desconhecido $\theta \in \Theta$ da população a partir de uma amostra aleatória, via estimador $\hat{\theta}(\mathbf{Y})$ (pontual) ou intervalo aleatório $[L(\mathbf{Y}), U(\mathbf{Y})]$ (intervalar).`,
                explanation: {
                  idea: r`Organize a resposta em cadeia lógica: População $\to$ Parâmetro $\to$ Amostra Aleatória $\to$ Estimador $\to$ Estimativa.`,
                  steps: [
                    r`<strong>Passo 1 (Definição de estimação):</strong> Estimação é o procedimento estatístico que utiliza informações de uma amostra observada para atribuir um valor aproximado (estimação pontual) ou uma faixa de valores plausíveis (estimação intervalar) a um parâmetro populacional desconhecido.`,
                    r`<strong>Passo 2 (Elementos formais):</strong> <ul><li><strong>População e Modelo:</strong> conjunto de interesse descrito por uma variável aleatória $Y \sim f(y; \theta)$, com $\theta \in \Theta$.</li><li><strong>Parâmetro ($\theta$):</strong> característica numérica fixa e desconhecida da população (ex.: $\mu, p, \sigma^2$).</li><li><strong>Amostra Aleatória ($\mathbf{Y} = (Y_1,\dots,Y_n)$):</strong> variáveis aleatórias iid extraídas da população.</li><li><strong>Estimador ($\hat{\theta} = T(Y_1,\dots,Y_n)$):</strong> estatística (função apenas da amostra, sem parâmetros desconhecidos) usada para estimar $\theta$; antes da coleta, é variável aleatória.</li><li><strong>Estimativa ($\hat{\theta}(\mathbf{y})$):</strong> valor numérico obtido ao substituir os dados concretos $\mathbf{y} = (y_1,\dots,y_n)$ no estimador.</li></ul>`,
                    r`<strong>Passo 3 (Pontual vs. Intervalar):</strong> Na pontual fornecemos um único número $\hat{\theta}(\mathbf{y})$; na intervalar construímos $[L(\mathbf{y}), U(\mathbf{y})]$ com nível de confiança $1-\alpha$ associado à variabilidade amostral de $\hat{\theta}$.`
                  ],
                  pitfalls: r`Nunca escreva que o estimador depende de $\theta$, nem confunda estimador (variável aleatória) com estimativa (número observado).`,
                  shortcut: r`Checklist dos 5 nomes: População/Modelo, Parâmetro $\theta$, Amostra $(Y_1,\dots,Y_n)$, Estimador $T(\mathbf{Y})$ e Estimativa $T(\mathbf{y})$.`
                }
              },
              {
                id: 'c1_q2_b',
                label: 'Item (b)',
                prompt: r`Apresente um exemplo prático envolvendo um fenômeno aleatório e detalhe as etapas do processo de estimação (pontual e/ou intervalar) para esse caso.`,
                theoryIds: ['estimacao_elementos', 'ic_proporcao'],
                finalAnswer: r`Ex.: estimar a proporção $p$ de peças defeituosas em um lote usando $\hat{p} = \frac{1}{n}\sum Y_i$ (pontual) e $\hat{p} \pm z_{\alpha/2}\sqrt{\hat{p}(1-\hat{p})/n}$ (intervalar).`,
                explanation: {
                  idea: r`Escolha um experimento simples (Bernoulli ou Normal), nomeie todos os 5 elementos e calcule uma estimativa numérica ilustrativa.`,
                  steps: [
                    r`<strong>Passo 1 (Definir modelo e parâmetro):</strong> Uma fábrica quer estimar a proporção real $p \in (0,1)$ de baterias defeituosas produzidas diariamente (população: $Y_i \sim \text{Ber}(p)$, onde $Y_i=1$ indica defeito).`,
                    r`<strong>Passo 2 (Coleta e estimação pontual):</strong> Sorteia-se uma amostra aleatória de $n = 100$ baterias. O estimador pontual é $\hat{p} = \bar{Y} = \frac{1}{100}\sum_{i=1}^{100} Y_i$. Se observarmos $8$ baterias com defeito, a estimativa pontual é $\hat{p}(\mathbf{y}) = 0{,}08$ ($8\%$).`,
                    r`<strong>Passo 3 (Estimação intervalar):</strong> Para quantificar a incerteza a $95\%$ de confiança ($z_{0{,}025} = 1{,}96$), calculamos $EP = \sqrt{\frac{0{,}08\cdot 0{,}92}{100}} \approx 0{,}0271$, obtendo $\text{IC}[p;\; 0{,}95] = 0{,}08 \pm 1{,}96(0{,}0271) = [0{,}027;\; 0{,}133]$.`
                  ],
                  pitfalls: r`Evite dar um exemplo vago sem explicitar quem é $Y_i$, qual é a distribuição assumida e quem é o estimador $\hat{\theta}$.`,
                  shortcut: r`O exemplo de proporção ($Y_i \sim \text{Ber}(p)$) é o mais rápido e limpo para detalhar na prova sem contas pesadas.`
                }
              }
            ]
          },
          {
            id: 'c1_q3',
            number: 'Questão 3',
            title: 'Teorema Central do Limite (Lindeberg-Lévy)',
            statement: r`<p>Explique o que representa o Teorema Central do Limite (Teorema de Lindeberg-Lévy). Apresente sua definição formal, indicando as condições necessárias para sua aplicação e o resultado que ele garante. Descreva também, em termos práticos, o que esse resultado significa para a Inferência Estatística e como ele pode ser aplicado em situações reais de análise de dados.</p>`,
            items: [
              {
                id: 'c1_q3_main',
                label: 'Resolução completa',
                prompt: r`Definição formal, condições, resultado e importância prática do TCL.`,
                theoryIds: ['tcl'],
                finalAnswer: r`$\frac{\bar{Y}_n - \mu}{\sigma/\sqrt{n}} \stackrel{D}{\to} N(0, 1)$ para $Y_i$ iid com $0 < \sigma^2 < \infty$, permitindo inferência Normal aproximada sem conhecer o formato da população.`,
                explanation: {
                  idea: r`O TCL é a ponte que permite usar a distribuição Normal para médias e proporções mesmo quando a população original é assimétrica ou discreta.`,
                  steps: [
                    r`<strong>Passo 1 (Condições e definição formal):</strong> Seja $Y_1, \dots, Y_n$ uma amostra aleatória (iid) de uma população com média $E[Y_i] = \mu$ e variância finita $0 < \text{Var}(Y_i) = \sigma^2 < \infty$. Definindo $\bar{Y}_n = \frac{1}{n}\sum_{i=1}^n Y_i$, o Teorema de Lindeberg-Lévy garante que: $$Z_n = \frac{\bar{Y}_n - \mu}{\sigma / \sqrt{n}} = \frac{\sqrt{n}(\bar{Y}_n - \mu)}{\sigma} \stackrel{D}{\longrightarrow} N(0, 1) \quad \text{quando } n \to \infty.$$`,
                    r`<strong>Passo 2 (Resultado prático):</strong> Para $n$ grande (regra prática $n \ge 30$, ou mais em distribuições muito assimétricas), temos a aproximação $\bar{Y}_n \approx N\left(\mu,\; \frac{\sigma^2}{n}\right)$ e $S_n = \sum_{i=1}^n Y_i \approx N(n\mu,\; n\sigma^2)$, independentemente do formato da distribuição de $Y_i$.`,
                    r`<strong>Passo 3 (Importância e aplicação real):</strong> Na prática, raramente conhecemos a distribuição exata dos dados (tempo de atendimento, renda, falhas). O TCL permite calcular probabilidades aproximadas sobre médias amostrais, construir ICs ($z_{\alpha/2}$) e realizar testes de hipóteses em grandes amostras.`
                  ],
                  pitfalls: r`Não esquecer a condição de variância finita ($\sigma^2 < \infty$) e independência! Também lembrar que a convergência é em <em>distribuição</em> (não em probabilidade).`,
                  shortcut: r`Resumo de 3 linhas: Condições (iid + $\sigma^2 < \infty$) $\to$ Fórmula ($\frac{\bar{Y}_n-\mu}{\sigma/\sqrt{n}} \stackrel{D}{\to} N(0,1)$) $\to$ Uso (ICs e testes mesmo sem Normalidade exata).`
                }
              }
            ]
          },
          {
            id: 'c1_q4',
            number: 'Questão 4',
            title: 'Gama(α = 1, λ = 0,2) — Convergência, TCL e IC',
            statement: r`<p>O tempo até falha (em milhares de horas) de componentes de um servidor segue uma distribuição gama com parâmetros $\alpha = 1$ e $\lambda = 0{,}2$.</p>`,
            items: [
              {
                id: 'c1_q4_a',
                label: 'Item (a)',
                prompt: r`Usando a definição de convergência em probabilidade, mostre que a média amostral converge em probabilidade para $5$ quando $n \to \infty$.`,
                theoryIds: ['lgn', 'chebyshev'],
                finalAnswer: r`$P(|\bar{Y}_n - 5| \ge \varepsilon) \le \frac{25}{n\varepsilon^2} \xrightarrow{n\to\infty} 0$, logo $\bar{Y}_n \stackrel{P}{\to} 5$.`,
                explanation: {
                  idea: r`Calcule $\mu$ e $\sigma^2$ da $\text{Gama}(1, 0{,}2)$ e aplique a Desigualdade de Chebyshev na definição $\lim_{n\to\infty} P(|\bar{Y}_n - 5| \ge \varepsilon) = 0$.`,
                  steps: [
                    r`<strong>Passo 1 (Média e variância da população):</strong> Para $Y_i \sim \text{Gama}(\alpha=1, \lambda=0{,}2)$ (equivalente a $\text{Exp}(0{,}2)$), temos $E[Y_i] = \frac{\alpha}{\lambda} = \frac{1}{0{,}2} = 5$ e $\text{Var}(Y_i) = \frac{\alpha}{\lambda^2} = \frac{1}{0{,}2^2} = 25$.`,
                    r`<strong>Passo 2 (Momentos de $\bar{Y}_n$):</strong> Como $Y_1,\dots,Y_n$ são iid, $E[\bar{Y}_n] = 5$ e $\text{Var}(\bar{Y}_n) = \frac{\text{Var}(Y_1)}{n} = \frac{25}{n}$.`,
                    r`<strong>Passo 3 (Aplicar Chebyshev na definição):</strong> Seja $\varepsilon > 0$ arbitrário. Pela Desigualdade de Chebyshev: $$0 \le P(|\bar{Y}_n - 5| \ge \varepsilon) \le \frac{\text{Var}(\bar{Y}_n)}{\varepsilon^2} = \frac{25}{n\varepsilon^2}.$$ Fazendo $n \to \infty$, $\frac{25}{n\varepsilon^2} \to 0$, logo $\lim_{n\to\infty} P(|\bar{Y}_n - 5| \ge \varepsilon) = 0$, provando que $\bar{Y}_n \stackrel{P}{\longrightarrow} 5$.`
                  ],
                  pitfalls: r`Não cite apenas "pela LFGN vale $5$" quando o item pede explicitamente "usando a definição de convergência em probabilidade": é preciso escrever $P(|\bar{Y}_n - 5| \ge \varepsilon) \le \dots \to 0$.`,
                  shortcut: r`Em $\text{Gama}(\alpha, \lambda)$: $E[Y] = \alpha/\lambda$ e $\text{Var}(Y) = \alpha/\lambda^2$. Depois, Chebyshev em $\bar{Y}_n$ dá sempre $\frac{\sigma^2}{n\varepsilon^2} \to 0$.`
                }
              },
              {
                id: 'c1_q4_b',
                label: 'Item (b)',
                prompt: r`Identifique a distribuição limite da média amostral quando $n \to \infty$, obtenha a média e a variância dessa distribuição.`,
                theoryIds: ['tcl'],
                finalAnswer: r`Pelo TCL, $\frac{\bar{Y}_n - 5}{5/\sqrt{n}} \stackrel{D}{\to} N(0, 1)$, logo $\bar{Y}_n \stackrel{\text{ass}}{\sim} N\left(5,\; \frac{25}{n}\right)$ com média $5$ e variância $\frac{25}{n}$.`,
                explanation: {
                  idea: r`Como $Y_i$ são iid com $\mu = 5$ e $\sigma^2 = 25 < \infty$, o Teorema Central do Limite fornece imediatamente a distribuição assintótica de $\bar{Y}_n$.`,
                  steps: [
                    r`<strong>Passo 1 (Aplicar o TCL):</strong> Como $Y_1,\dots,Y_n$ são iid com $\mu = 5$ e $\sigma^2 = 25$ finita, pelo TCL de Lindeberg-Lévy: $$\sqrt{n}(\bar{Y}_n - 5) \stackrel{D}{\longrightarrow} N(0,\; 25) \quad \text{ou} \quad \frac{\bar{Y}_n - 5}{5/\sqrt{n}} \stackrel{D}{\longrightarrow} N(0,\; 1).$$`,
                    r`<strong>Passo 2 (Distribuição aproximada e parâmetros):</strong> Para $n$ grande, a aproximação é $\bar{Y}_n \approx N\left(5,\; \frac{25}{n}\right)$, cuja média é $\mu_{\bar{Y}} = 5$ e variância é $\text{Var}(\bar{Y}_n) = \frac{25}{n}$.`
                  ],
                  pitfalls: r`Não confundir a distribuição limite padronizada ($\sqrt{n}(\bar{Y}_n - 5) \stackrel{D}{\to} N(0,25)$) com a aproximação para $\bar{Y}_n$ em si (cuja variância $25/n$ diminui com $n$).`,
                  shortcut: r`Escreva sempre as duas formas: padronizada $\stackrel{D}{\to} N(0,1)$ e aproximada $\bar{Y}_n \approx N(\mu, \sigma^2/n)$.`
                }
              },
              {
                id: 'c1_q4_c',
                label: 'Item (c)',
                prompt: r`Considere uma amostra aleatória de tamanho $n = 100$ desses componentes. Calcule a probabilidade da média amostral ser inferior a $4{,}2$ milhares de horas. Interprete o resultado.`,
                theoryIds: ['tcl'],
                finalAnswer: r`$P(\bar{Y}_{100} < 4{,}2) \approx P(Z < -1{,}60) = 0{,}0548$ ($5{,}48\%$).`,
                explanation: {
                  idea: r`Com $n = 100$, usamos $\bar{Y}_{100} \approx N(5,\; 25/100) = N(5,\; 0{,}25)$, onde o erro padrão é $\sqrt{0{,}25} = 0{,}5$.`,
                  steps: [
                    r`<strong>Passo 1 (Erro padrão para $n = 100$):</strong> $EP = \frac{\sigma}{\sqrt{n}} = \frac{5}{\sqrt{100}} = \frac{5}{10} = 0{,}5$.`,
                    r`<strong>Passo 2 (Padronizar para $Z$):</strong> $$P(\bar{Y}_{100} < 4{,}2) \approx P\left(Z < \frac{4{,}2 - 5}{0{,}5}\right) = P(Z < -1{,}60) = \Phi(-1{,}60) = 0{,}0548.$$`,
                    r`<strong>Passo 3 (Interpretação):</strong> Sob o modelo $\text{Gama}(1, 0{,}2)$, há uma chance de aproximadamente $5{,}48\%$ de sortear $100$ componentes cujo tempo médio até falha seja inferior a $4{,}2$ mil horas (evento pouco frequente, mas não extremo ao nível de $5\%$).`
                  ],
                  pitfalls: r`Cuidado para não dividir por $n = 100$ em vez de $\sqrt{n} = 10$ na hora de calcular o erro padrão!`,
                  shortcut: r`$EP = 5/10 = 0{,}5 \implies z = -0{,}8 / 0{,}5 = -1{,}60 \implies 0{,}0548$.`
                }
              },
              {
                id: 'c1_q4_d',
                label: 'Item (d)',
                prompt: r`Admita agora que o parâmetro $\lambda$ é desconhecido e $\alpha = 1$. Considere que uma amostra aleatória de $n = 64$ componentes apresentou uma média amostral de $4{,}5$ e desvio padrão amostral igual a $4$. Construa um intervalo de confiança de $95\%$ para $\frac{1}{\lambda}$ e interprete-o. O que você conclui sobre a suposição inicial da questão (isto é, $\lambda = 0{,}2$)?`,
                theoryIds: ['ic_media_z_t', 'ic_interpretacao'],
                finalAnswer: r`$\text{IC}[1/\lambda;\; 0{,}95] = [3{,}52;\; 5{,}48]$ mil horas (usando $z=1{,}96$). Como $1/0{,}2 = 5 \in [3{,}52;\; 5{,}48]$, os dados não contradizem $\lambda = 0{,}2$.`,
                explanation: {
                  idea: r`Como $\alpha = 1$, a média populacional é $\mu = 1/\lambda$. Com $n = 64$ grande e população Exponencial (não Normal), aplicamos TCL + Slutsky usando $s = 4$ e $z_{0{,}025} = 1{,}96$.`,
                  steps: [
                    r`<strong>Passo 1 (Identificar o parâmetro e o erro padrão):</strong> Na $\text{Gama}(1, \lambda)$, $E[Y] = 1/\lambda = \mu$. Temos $\bar{y} = 4{,}5$, $s = 4$, $n = 64$, logo $EP = \frac{s}{\sqrt{n}} = \frac{4}{\sqrt{64}} = \frac{4}{8} = 0{,}5$.`,
                    r`<strong>Passo 2 (Construir o IC 95%):</strong> Por TCL + Slutsky ($n=64$ grande, $\frac{\bar{Y}-\mu}{S/\sqrt{n}} \approx N(0,1)$), com $z_{0{,}025} = 1{,}96$: $$\text{IC}\left[\frac{1}{\lambda};\; 0{,}95\right] = 4{,}5 \pm 1{,}96 \cdot 0{,}5 = 4{,}5 \pm 0{,}98 = [3{,}52;\; 5{,}48].$$ <em>(Obs.: caso se utilize $t_{63;\,0{,}025} \approx 1{,}998$, obtém-se $[3{,}50;\; 5{,}50]$, com a mesma conclusão.)</em>`,
                    r`<strong>Passo 3 (Interpretação e conclusão sobre $\lambda = 0{,}2$):</strong> Temos $95\%$ de confiança de que o verdadeiro tempo médio até falha $1/\lambda$ esteja entre $3{,}52$ e $5{,}48$ milhares de horas. Como a hipótese inicial $\lambda = 0{,}2$ corresponde a $\mu = 1/0{,}2 = 5$, e $5$ está contido no intervalo $[3{,}52;\; 5{,}48]$, os dados são compatíveis com $\lambda = 0{,}2$ (não há evidência contra a suposição inicial).`
                  ],
                  pitfalls: r`Não compare $\lambda = 0{,}2$ diretamente com $[3{,}52;\; 5{,}48]$! O IC é para $\mu = 1/\lambda$, então compare com $1/0{,}2 = 5$.`,
                  shortcut: r`$\bar{y} = 4{,}5$, $EP = 4/8 = 0{,}5$, margem $\approx 1{,}96 \cdot 0{,}5 = 0{,}98 \implies [3{,}52;\; 5{,}48]$; $5$ está dentro!`
                }
              }
            ]
          },
          {
            id: 'c1_q5',
            number: 'Questão 5',
            title: 'Proporção Populacional — IC 99%, Decisão e Tamanho Amostral',
            statement: r`<p>Uma plataforma de streaming pretende estimar a proporção de assinantes que utilizam a versão mobile. Em uma amostra aleatória de $n = 400$ usuários, $240$ acessam prioritariamente pelo celular.</p>`,
            items: [
              {
                id: 'c1_q5_a',
                label: 'Item (a)',
                prompt: r`Construa um intervalo de confiança de $99\%$ para a proporção populacional e interprete o resultado obtido.`,
                theoryIds: ['ic_proporcao', 'ic_interpretacao'],
                finalAnswer: r`$\text{IC}[p;\; 0{,}99] = [0{,}5369;\; 0{,}6631]$ ($53{,}69\%$ a $66{,}31\%$).`,
                explanation: {
                  idea: r`Calculamos $\hat{p} = 240/400 = 0{,}60$, o erro padrão $\sqrt{\hat{p}(1-\hat{p})/400}$ e multiplicamos por $z_{0{,}005} = 2{,}576$.`,
                  steps: [
                    r`<strong>Passo 1 (Estimativa pontual e erro padrão):</strong> $\hat{p} = \frac{240}{400} = 0{,}60$. Logo $EP = \sqrt{\frac{0{,}60 \cdot 0{,}40}{400}} = \sqrt{\frac{0{,}24}{400}} = \sqrt{0{,}0006} \approx 0{,}024495$.`,
                    r`<strong>Passo 2 (Margem de erro e IC 99%):</strong> Com $z_{0{,}005} = 2{,}576$, a margem é $E = 2{,}576 \times 0{,}024495 \approx 0{,}0631$. Portanto: $$\text{IC}[p;\; 0{,}99] = 0{,}60 \pm 0{,}0631 = [0{,}5369;\; 0{,}6631].$$`,
                    r`<strong>Passo 3 (Interpretação):</strong> Com $99\%$ de confiança, o método indica que a verdadeira proporção de assinantes que acessam prioritariamente pelo celular está entre $53{,}69\%$ e $66{,}31\%$.`
                  ],
                  pitfalls: r`Não use $z = 1{,}96$ por distração: para $99\%$ de confiança bilateral ($\alpha = 0{,}01$, cauda $0{,}005$), o quantil é $2{,}576$.`,
                  shortcut: r`$\hat{p} = 0{,}60$, $\sqrt{400} = 20 \implies EP = \sqrt{0{,}24}/20 \approx 0{,}4899/20 = 0{,}0245$.`
                }
              },
              {
                id: 'c1_q5_b',
                label: 'Item (b)',
                prompt: r`A diretoria da empresa afirma que mais de $55\%$ dos clientes usam a versão mobile. Com base no IC obtido no item (a), essa afirmação é suportada pelos dados? Justifique.`,
                theoryIds: ['ic_interpretacao'],
                finalAnswer: r`Não é suportada a $99\%$ de confiança, pois valores $\le 0{,}55$ (de $0{,}5369$ até $0{,}55$) pertencem ao IC $99\%$.`,
                explanation: {
                  idea: r`Para afirmar com $99\%$ de confiança que $p > 0{,}55$, todo o IC deveria estar estritamente acima de $0{,}55$ (limite inferior $> 0{,}55$).`,
                  steps: [
                    r`<strong>Passo 1 (Comparar $0{,}55$ com o IC):</strong> O IC $99\%$ obtido foi $[0{,}5369;\; 0{,}6631]$.`,
                    r`<strong>Passo 2 (Conclusão):</strong> Como $0{,}55$ está dentro do intervalo (o limite inferior $0{,}5369$ é menor que $0{,}55$), valores iguais ou inferiores a $55\%$ ainda são estatisticamente plausíveis ao nível de $99\%$ de confiança. Logo, a afirmação da diretoria <strong>não</strong> é suportada pelos dados com esse nível de confiança.`
                  ],
                  pitfalls: r`Não basta que $\hat{p} = 60\% > 55\%$: a decisão via IC olha se todo o intervalo está acima de $55\%$.`,
                  shortcut: r`Afirmação "$p > p_0$" só é suportada pelo IC se o limite INFERIOR do IC for maior que $p_0$.`
                }
              },
              {
                id: 'c1_q5_c',
                label: 'Item (c)',
                prompt: r`Caso a empresa exigisse uma margem de erro de no máximo $0{,}03$ com $95\%$ de confiança, qual deveria ser o tamanho amostral mínimo? Use a estimativa da proporção obtida na amostra atual como referência.`,
                theoryIds: ['ic_proporcao'],
                finalAnswer: r`$n_{\min} = 1025$ usuários (pois $1024{,}43$ arredonda para cima).`,
                explanation: {
                  idea: r`Isolamos $n$ na fórmula da margem de erro $E = z_{\alpha/2}\sqrt{\hat{p}(1-\hat{p})/n}$ usando $\hat{p} = 0{,}60$, $z_{0{,}025} = 1{,}96$ e $E = 0{,}03$.`,
                  steps: [
                    r`<strong>Passo 1 (Aplicar a fórmula de $n$):</strong> $$n \ge \frac{z_{0{,}025}^2\,\hat{p}(1-\hat{p})}{E^2} = \frac{(1{,}96)^2 \cdot 0{,}60 \cdot 0{,}40}{(0{,}03)^2}.$$`,
                    r`<strong>Passo 2 (Calcular e arredondar para cima):</strong> $$n \ge \frac{3{,}8416 \cdot 0{,}24}{0{,}0009} = \frac{0{,}921984}{0{,}0009} = 1024{,}43 \implies n_{\min} = 1025\text{ usuários}.$$`
                  ],
                  pitfalls: r`Nunca arredonde $1024{,}43$ para $1024$: com $1024$ a margem ficaria ligeiramente maior que $0{,}03$! Sempre use o teto $\lceil n \rceil$.`,
                  shortcut: r`$(1{,}96/0{,}03)^2 \cdot 0{,}24 \approx 4268{,}44 \cdot 0{,}24 = 1024{,}43 \implies 1025$.`
                }
              }
            ]
          },
          {
            id: 'c1_q6',
            number: 'Questão 6',
            title: 'Dedução da Distribuição Amostral de σₙ² (μ Conhecido)',
            statement: r`<p>Considere $Y_1, Y_2, \dots, Y_n$ como sendo uma amostra aleatória de tamanho $n$ de uma variável aleatória $Y \sim N(\mu, \sigma^2)$, suponha que $\mu$ é conhecido. Deduza a distribuição amostral de $$\sigma_n^2 = \frac{1}{n}\sum_{i=1}^n (Y_i - \mu)^2.$$</p>`,
            items: [
              {
                id: 'c1_q6_main',
                label: 'Resolução completa',
                prompt: r`Dedução formal da distribuição amostral de $\sigma_n^2$ quando $\mu$ é conhecido.`,
                theoryIds: ['ic_variancia_chi2'],
                finalAnswer: r`$\frac{n\sigma_n^2}{\sigma^2} \sim \chi^2_n$, portanto $\sigma_n^2 \sim \frac{\sigma^2}{n}\chi^2_n \equiv \text{Gama}\left(\frac{n}{2},\; \frac{n}{2\sigma^2}\right)$.`,
                explanation: {
                  idea: r`Padronize cada $(Y_i - \mu)/\sigma \sim N(0,1)$ e use o fato de que a soma dos quadrados de $n$ Normais padrão independentes segue $\chi^2_n$.`,
                  steps: [
                    r`<strong>Passo 1 (Padronização):</strong> Como $Y_1, \dots, Y_n \stackrel{\text{iid}}{\sim} N(\mu, \sigma^2)$ e $\mu$ é conhecido, definimos $Z_i = \frac{Y_i - \mu}{\sigma}$ para $i = 1, \dots, n$. Então $Z_1, \dots, Z_n \stackrel{\text{iid}}{\sim} N(0, 1)$.`,
                    r`<strong>Passo 2 (Soma de quadrados):</strong> Elevando ao quadrado e somando, temos $Z_i^2 \stackrel{\text{iid}}{\sim} \chi^2_1$. Pela aditividade da Qui-quadrado (ou via FGM), $\sum_{i=1}^n Z_i^2 \sim \chi^2_n$.`,
                    r`<strong>Passo 3 (Conectar com $\sigma_n^2$):</strong> Como $\frac{n\sigma_n^2}{\sigma^2} = \sum_{i=1}^n \left(\frac{Y_i - \mu}{\sigma}\right)^2 = \sum_{i=1}^n Z_i^2 \sim \chi^2_n$, segue que $\sigma_n^2 \sim \frac{\sigma^2}{n}\chi^2_n$. Lembrando que $\chi^2_n \equiv \text{Gama}(n/2,\; 1/2)$ e multiplicando pela constante $\sigma^2/n$, obtemos também $\sigma_n^2 \sim \text{Gama}\left(\alpha = \frac{n}{2},\; \lambda = \frac{n}{2\sigma^2}\right)$.`
                  ],
                  pitfalls: r`Atenção aos graus de liberdade: aqui $\mu$ é <strong>conhecido</strong>, então não se perde $1$ grau de liberdade! São $n$ graus de liberdade (e não $n-1$).`,
                  shortcut: r`$\mu$ conhecido $\implies$ divide por $n$ e tem $n$ gl ($\chi^2_n$); $\mu$ desconhecido ($\bar{Y}$) $\implies$ perde $1$ gl ($\chi^2_{n-1}$).`
                }
              }
            ]
          },
          {
            id: 'c1_q7',
            number: 'Questão 7',
            title: 'Diferença de Médias de Duas Ligas Metálicas (IC 95%)',
            statement: r`<p>Um experimento comparativo avaliou a resistência ao cisalhamento (em MPa) de duas ligas metálicas ($A$ e $B$). Dados de amostras independentes: Liga A ($n_1=12,\; \bar{x}_1=82,\; s_1^2=16$) e Liga B ($n_2=10,\; \bar{x}_2=76,\; s_2^2=20$).</p>`,
            items: [
              {
                id: 'c1_q7_a',
                label: 'Item (a)',
                prompt: r`Assumindo normalidade das populações e igualdade de variâncias, construa um intervalo de confiança de $95\%$ para a diferença entre as médias populacionais. Interprete-o.`,
                theoryIds: ['ic_diff_medias', 'ic_interpretacao'],
                finalAnswer: r`$\text{IC}[\mu_1 - \mu_2;\; 0{,}95] = [2{,}23;\; 9{,}77]\text{ MPa}$.`,
                explanation: {
                  idea: r`Com Normalidade, amostras independentes e $\sigma_1^2 = \sigma_2^2$ desconhecida, calculamos a variância combinada $s_p^2$ com $n_1 + n_2 - 2 = 20$ graus de liberdade.`,
                  steps: [
                    r`<strong>Passo 1 (Variância combinada $s_p^2$):</strong> $$s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \frac{11(16) + 9(20)}{12 + 10 - 2} = \frac{176 + 180}{20} = \frac{356}{20} = 17{,}80,$$ logo $s_p = \sqrt{17{,}80} \approx 4{,}2190$.`,
                    r`<strong>Passo 2 (Erro padrão e quantil $t_{20}$):</strong> $EP = s_p\sqrt{\frac{1}{12} + \frac{1}{10}} = 4{,}2190\sqrt{\frac{11}{60}} \approx 1{,}8065$. Para $95\%$ com $gl = 20$, $t_{20;\, 0{,}025} = 2{,}0860$.`,
                    r`<strong>Passo 3 (IC e interpretação):</strong> $(\bar{x}_1 - \bar{x}_2) = 82 - 76 = 6$. Margem $E = 2{,}0860 \times 1{,}8065 \approx 3{,}7682$. Assim: $$\text{IC}[\mu_1 - \mu_2;\; 0{,}95] = 6 \pm 3{,}7682 = [2{,}23;\; 9{,}77]\text{ MPa}.$$ Com $95\%$ de confiança, a resistência média da Liga A excede a da Liga B entre $2{,}23$ e $9{,}77\text{ MPa}$.`
                  ],
                  pitfalls: r`Não somar $s_1^2/n_1 + s_2^2/n_2$ com graus de liberdade de Welch quando o enunciado manda assumir igualdade de variâncias: use $s_p^2$ e $gl = 20$.`,
                  shortcut: r`$s_p^2 = (176+180)/20 = 17{,}80$, $t_{20;\,0{,}025} = 2{,}086 \implies 6 \pm 3{,}77 = [2{,}23;\; 9{,}77]$.`
                }
              },
              {
                id: 'c1_q7_b',
                label: 'Item (b)',
                prompt: r`Há evidência estatística de que a Liga A seja mais resistente que a Liga B? Justifique com base no intervalo construído.`,
                theoryIds: ['ic_interpretacao'],
                finalAnswer: r`Sim: todo o IC $95\%$ ($[2{,}23;\; 9{,}77]$) é estritamente positivo ($0$ está fora do intervalo), indicando $\mu_1 > \mu_2$.`,
                explanation: {
                  idea: r`Igualdade das médias equivale a $\mu_1 - \mu_2 = 0$; se $0$ não pertence ao IC e todos os valores são positivos, temos evidência de $\mu_1 > \mu_2$.`,
                  steps: [
                    r`<strong>Passo 1 (Checar se $0 \in \text{IC}$):</strong> O intervalo obtido é $[2{,}23;\; 9{,}77]$, cujo limite inferior ($2{,}23$) é maior que $0$.`,
                    r`<strong>Passo 2 (Conclusão):</strong> Como o valor $0$ está fora do intervalo e todos os valores plausíveis de $\mu_1 - \mu_2$ são positivos, há evidência estatística ao nível de $95\%$ de confiança de que a Liga A tem maior resistência média ao cisalhamento que a Liga B.`
                  ],
                  pitfalls: r`Sempre justifique citando o valor $0$ (referência para $\mu_1 = \mu_2$) e o sinal estritamente positivo do intervalo.`,
                  shortcut: r`IC para diferença todo $> 0 \implies \mu_1 > \mu_2$ com significância; contém o $0 \implies$ sem evidência de diferença.`
                }
              }
            ]
          },
          {
            id: 'c1_q8',
            number: 'Questão 8',
            title: 'IC 90% para Variância da Dosagem de Medicamento',
            statement: r`<p>Um laboratório farmacêutico monitora a dosagem do princípio ativo de um medicamento com valor nominal de $50\text{ mg}$. Uma amostra aleatória de $n = 15$ comprimidos apresentou média amostral $50{,}1\text{ mg}$ e variância amostral $s^2 = 0{,}36\text{ mg}^2$.</p>`,
            items: [
              {
                id: 'c1_q8_a',
                label: 'Item (a)',
                prompt: r`Assumindo que a dosagem segue distribuição normal, construa um intervalo de confiança de $90\%$ para a variância populacional.`,
                theoryIds: ['ic_variancia_chi2'],
                finalAnswer: r`$\text{IC}[\sigma^2;\; 0{,}90] = [0{,}2128;\; 0{,}7670]\text{ mg}^2$.`,
                explanation: {
                  idea: r`Com população Normal, usamos o pivotal $\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{14}$ e os quantis de $5\%$ e $95\%$ ($\alpha = 0{,}10 \implies \alpha/2 = 0{,}05$).`,
                  steps: [
                    r`<strong>Passo 1 (Numerador e quantis $\chi^2_{14}$):</strong> $gl = n - 1 = 14$, $(n-1)s^2 = 14 \times 0{,}36 = 5{,}04$. Na tabela da $\chi^2_{14}$ para $90\%$ ($\alpha/2 = 0{,}05$): $\chi^2_{14;\, 0{,}05} = 6{,}5706$ e $\chi^2_{14;\, 0{,}95} = 23{,}6848$.`,
                    r`<strong>Passo 2 (Calcular os extremos):</strong> $$\text{IC}[\sigma^2;\; 0{,}90] = \left[\frac{5{,}04}{23{,}6848};\; \frac{5{,}04}{6{,}5706}\right] = [0{,}2128;\; 0{,}7670]\text{ mg}^2.$$`
                  ],
                  pitfalls: r`Não inverter a ordem dos quantis nem esquecer de multiplicar $s^2 = 0{,}36$ por $n - 1 = 14$.`,
                  shortcut: r`$(14\times 0{,}36) = 5{,}04$; divida por $23{,}685$ à esquerda e por $6{,}571$ à direita.`
                }
              },
              {
                id: 'c1_q8_b',
                label: 'Item (b)',
                prompt: r`Se a especificação do órgão regulador exige que a variância populacional não ultrapasse $0{,}25\text{ mg}^2$, o processo de fabricação pode ser considerado adequado? Justifique com base no intervalo obtido.`,
                theoryIds: ['ic_interpretacao'],
                finalAnswer: r`Não pode ser considerado adequado: o IC $90\%$ ($[0{,}2128;\; 0{,}7670]$) contém valores muito acima de $0{,}25\text{ mg}^2$ (até $0{,}767$), não havendo garantia de conformidade.`,
                explanation: {
                  idea: r`Para garantir que $\sigma^2 \le 0{,}25$, todo o intervalo deveria estar abaixo de $0{,}25$. Como o limite superior chega a $0{,}767$, valores bem acima da especificação são plausíveis.`,
                  steps: [
                    r`<strong>Passo 1 (Comparar o IC com o teto $0{,}25$):</strong> O intervalo obtido é $[0{,}2128;\; 0{,}7670]$.`,
                    r`<strong>Passo 2 (Conclusão regulatória):</strong> Embora $0{,}25$ esteja contido no intervalo, a maior parte dos valores plausíveis para $\sigma^2$ (de $0{,}25$ até $0{,}7670\text{ mg}^2$) ultrapassa o teto de $0{,}25\text{ mg}^2$. Logo, não há evidência estatística de que o processo atenda à especificação; ele não pode ser considerado adequado.`
                  ],
                  pitfalls: r`Não concluir que o processo está adequado só porque $0{,}25$ está dentro do intervalo! Para aprovar um teto ($\sigma^2 \le 0{,}25$), o limite SUPERIOR precisaria ser $\le 0{,}25$.`,
                  shortcut: r`Regra de conformidade ($\theta \le \text{teto}$): só aprova se o limite SUPERIOR do IC ficar $\le \text{teto}$.`
                }
              }
            ]
          }
        ]
      },
      {
        id: 'cad2',
        shortTitle: 'Caderno 2 · EMV, Gama & Uniforme',
        title: 'Caderno 2 · Conceitos, Verossimilhança, Gama(3, 1/θ) e U(0, θ)',
        subtitle: 'Conceitos fundamentais, função de verossimilhança, estudo completo na Gama(3, 1/θ) e caso não-regular na Uniforme.',
        questions: [
          {
            id: 'c2_q1',
            number: 'Questão 1',
            title: 'Parâmetro, Estimador, Suficiência, Não-Viés e Consistência',
            statement: r`<p>Discuta os conceitos de parâmetro, estimador, estatística suficiente, não-viés e consistência.</p>`,
            items: [
              {
                id: 'c2_q1_main',
                label: 'Resolução completa',
                prompt: r`Definição formal e interpretação prática dos 5 conceitos.`,
                theoryIds: ['estimacao_elementos', 'suficiencia_neyman', 'vies_consistencia_eqm'],
                finalAnswer: r`Parâmetro (constante fixa da população), Estimador (V.A. $T(\mathbf{Y})$), Suficiente ($Y \mid T$ independe de $\theta$), Não-viesado ($E[\hat{\theta}]=\theta$), Consistente ($\hat{\theta}_n \stackrel{P}{\to} \theta$).`,
                explanation: {
                  idea: r`Defina cada termo com rigor matemático e diga em uma frase qual papel ele cumpre na inferência.`,
                  steps: [
                    r`<strong>Passo 1 (Parâmetro e Estimador):</strong> <ul><li><strong>Parâmetro ($\theta$):</strong> quantidade numérica fixa e desconhecida que indexa o modelo populacional $f(y;\theta)$.</li><li><strong>Estimador ($\hat{\theta} = T(Y_1,\dots,Y_n)$):</strong> estatística (variável aleatória calculada só com a amostra) usada para aproximar $\theta$.</li></ul>`,
                    r`<strong>Passo 2 (Estatística Suficiente):</strong> Uma estatística $T(\mathbf{Y})$ é <em>suficiente</em> para $\theta$ se a distribuição condicional da amostra $\mathbf{Y}$ dado $T(\mathbf{Y}) = t$ não depende de $\theta$ — ou seja, $T$ resume toda a informação sobre $\theta$ contida na amostra.`,
                    r`<strong>Passo 3 (Não-viés e Consistência):</strong> <ul><li><strong>Não-viés:</strong> propriedade em amostra finita de que $E[\hat{\theta}] = \theta$ para todo $\theta \in \Theta$ (em média, o estimador acerta o alvo).</li><li><strong>Consistência:</strong> propriedade assintótica ($n \to \infty$) de que $\hat{\theta}_n \stackrel{P}{\to} \theta$ (em média quadrática: $\text{EQM}(\hat{\theta}_n) = \text{Var}(\hat{\theta}_n) + B(\hat{\theta}_n)^2 \to 0$).</li></ul>`
                  ],
                  pitfalls: r`Não-viés é propriedade de $n$ finito; consistência é propriedade limite ($n\to\infty$). Um estimador pode ser viciado e consistente (como $\hat{\sigma}^2$ da Normal ou $Y_{(n)}$ na Uniforme).`,
                  shortcut: r`Resuma cada um por sua equação-chave: $T(\mathbf{Y})$ | $L = g(T,\theta)h(\mathbf{y})$ | $E[\hat{\theta}]=\theta$ | $\text{EQM}\to 0$.`
                }
              }
            ]
          },
          {
            id: 'c2_q2',
            number: 'Questão 2',
            title: 'Função de Verossimilhança e Como Usá-la na Inferência',
            statement: r`<p>Explique o que representa a função de verossimilhança, e descreva como a utilizamos para fazer inferência.</p>`,
            items: [
              {
                id: 'c2_q2_main',
                label: 'Resolução completa',
                prompt: r`Significado da verossimilhança e aplicações na inferência estatística.`,
                theoryIds: ['verossimilhanca_emv', 'escore_fisher', 'intervalo_verossimilhanca', 'triade_testes'],
                finalAnswer: r`$L(\theta;\mathbf{y}) = \prod f(y_i;\theta)$ vista como função de $\theta$ com $\mathbf{y}$ fixo; guia estimação pontual (EMV), curvatura/precisão (Fisher), ICs (Deviance/Wald) e testes (TRV, Wald, Escore).`,
                explanation: {
                  idea: r`Na f.d.p. $f(y;\theta)$, $\theta$ é fixo e $y$ varia; na verossimilhança $L(\theta;\mathbf{y})$, os dados $\mathbf{y}$ estão fixos e $\theta$ varia para medir o suporte relativo de cada valor de $\theta$.`,
                  steps: [
                    r`<strong>Passo 1 (Definição e significado):</strong> Dada uma amostra observada $\mathbf{y} = (y_1,\dots,y_n)$ de variáveis iid com f.d.p./f.m.p. $f(y;\theta)$, a função de verossimilhança é $L(\theta;\mathbf{y}) = \prod_{i=1}^n f(y_i;\theta)$ vista como função de $\theta \in \Theta$. Ela mede quão plausíveis são diferentes valores de $\theta$ à luz dos dados observados (<em>não</em> é uma densidade para $\theta$).`,
                    r`<strong>Passo 2 (Uso na Estimação Pontual e Precisão):</strong> Maximizando $L(\theta)$ (ou $\ell(\theta) = \ln L(\theta)$), obtemos o Estimador de Máxima Verossimilhança $\hat{\theta}$. A curvatura de $\ell(\theta)$ no máximo — medida pela Informação Observada $J(\hat{\theta}) = -\ell''(\hat{\theta})$ e pela Informação de Fisher $I_n(\theta)$ — quantifica a precisão assintótica de $\hat{\theta}$.`,
                    r`<strong>Passo 3 (Uso em ICs e Testes de Hipóteses):</strong> Pela razão $L(\theta)/L(\hat{\theta})$ (ou Deviance $D(\theta) = 2[\ell(\hat{\theta})-\ell(\theta)]$), construímos Intervalos de Verossimilhança e o Teste da Razão de Verossimilhanças (TRV), além dos testes equivalentes de Wald e Escore.`
                  ],
                  pitfalls: r`Nunca escreva que $L(\theta)$ é a "probabilidade de $\theta$ ser verdadeiro": na inferência frequentista, $\theta$ não é aleatório; $L(\theta)$ compara a plausibilidade relativa de parâmetros.`,
                  shortcut: r`Verossimilhança = dados fixos, $\theta$ livre $\to$ gera EMV ($\max \ell$), erro padrão ($-\ell''$), IC (Deviance) e testes (TRV/Wald/Escore).`
                }
              }
            ]
          },
          {
            id: 'c2_q3',
            number: 'Questão 3',
            title: 'Estudo Completo na Gama(3, 1/θ)',
            statement: r`<p>Seja $Y_1, \dots, Y_n$ uma amostra aleatória de tamanho $n$ da variável aleatória $Y \sim \text{gama}(3, 1/\theta)$, $\theta > 0$, com função densidade: $$f(y; \theta) = \frac{1}{2\theta^3} y^2 e^{-y/\theta}, \quad y > 0.$$</p>`,
            items: [
              {
                id: 'c2_q3_a',
                label: 'Item (a)',
                prompt: r`Mostre que $T = \sum_{i=1}^n Y_i$ é uma estatística suficiente para $\theta$.`,
                theoryIds: ['suficiencia_neyman'],
                finalAnswer: r`$L(\theta;\mathbf{y}) = \underbrace{\frac{1}{2^n \theta^{3n}} e^{-T/\theta}}_{g(T,\theta)} \cdot \underbrace{\prod_{i=1}^n y_i^2}_{h(\mathbf{y})}$, logo $T = \sum_{i=1}^n Y_i$ é suficiente pelo Critério da Fatoração de Neyman.`,
                explanation: {
                  idea: r`Escreva o produto das $n$ densidades e separe tudo que envolve $\theta$ de tudo que depende apenas de $\mathbf{y}$.`,
                  steps: [
                    r`<strong>Passo 1 (Escrever a verossimilhança):</strong> $$L(\theta; \mathbf{y}) = \prod_{i=1}^n \frac{1}{2\theta^3} y_i^2 e^{-y_i/\theta} = \frac{1}{2^n \theta^{3n}} \left(\prod_{i=1}^n y_i^2\right) \exp\left(-\frac{1}{\theta}\sum_{i=1}^n y_i\right).$$`,
                    r`<strong>Passo 2 (Aplicar a Fatoração de Neyman):</strong> Com $T(\mathbf{y}) = \sum_{i=1}^n y_i$, temos $L(\theta;\mathbf{y}) = g(T(\mathbf{y}), \theta) \cdot h(\mathbf{y})$, onde $g(T,\theta) = \frac{1}{2^n \theta^{3n}} e^{-T/\theta}$ depende de $\mathbf{y}$ somente via $T$, e $h(\mathbf{y}) = \prod_{i=1}^n y_i^2$ não depende de $\theta$. Logo, $T = \sum_{i=1}^n Y_i$ é suficiente para $\theta$.`
                  ],
                  pitfalls: r`Não esquecer que $y > 0$ não depende de $\theta$ (logo a indicadora fica em $h(\mathbf{y})$) e não perder o termo $\prod y_i^2$ ao copiar o produto.`,
                  shortcut: r`Na família exponencial, a estatística suficiente aparece colada com $\theta$ no expoente: aqui $-\frac{1}{\theta}\sum y_i \implies T = \sum Y_i$.`
                }
              },
              {
                id: 'c2_q3_b',
                label: 'Item (b)',
                prompt: r`Encontre $\hat{\theta}$, o estimador de máxima verossimilhança (EMV) de $\theta$.`,
                theoryIds: ['verossimilhanca_emv'],
                finalAnswer: r`$\hat{\theta} = \frac{\bar{Y}}{3} = \frac{1}{3n}\sum_{i=1}^n Y_i$.`,
                explanation: {
                  idea: r`Como o suporte $y > 0$ não depende de $\theta$, aplicamos $\ln$, derivamos em $\theta$, igualamos a $0$ e confirmamos que $\ell''(\hat{\theta}) < 0$.`,
                  steps: [
                    r`<strong>Passo 1 (Log-verossimilhança):</strong> $\ell(\theta) = -n\ln 2 - 3n\ln\theta + 2\sum_{i=1}^n \ln y_i - \frac{1}{\theta}\sum_{i=1}^n y_i$.`,
                    r`<strong>Passo 2 (Equação escore $\ell'(\theta) = 0$):</strong> $$\ell'(\theta) = -\frac{3n}{\theta} + \frac{\sum_{i=1}^n y_i}{\theta^2} = 0 \implies -3n\theta + \sum_{i=1}^n y_i = 0 \implies \hat{\theta} = \frac{\sum_{i=1}^n Y_i}{3n} = \frac{\bar{Y}}{3}.$$`,
                    r`<strong>Passo 3 (Verificar máximo pela 2ª derivada):</strong> $\ell''(\theta) = \frac{3n}{\theta^2} - \frac{2\sum y_i}{\theta^3}$. Avaliando em $\sum y_i = 3n\hat{\theta}$, temos $\ell''(\hat{\theta}) = \frac{3n}{\hat{\theta}^2} - \frac{6n}{\hat{\theta}^2} = -\frac{3n}{\hat{\theta}^2} < 0$, confirmando ponto de máximo global.`
                  ],
                  pitfalls: r`Na prova formal, não pare em $\hat{\theta} = \bar{Y}/3$: sempre avalie $\ell''(\hat{\theta}) < 0$ para justificar que é máximo!`,
                  shortcut: r`Como $E[Y] = 3\theta$, o EMV iguala $\bar{Y} = 3\hat{\theta} \implies \hat{\theta} = \bar{Y}/3$ (igual ao Método dos Momentos na família exponencial!).`
                }
              },
              {
                id: 'c2_q3_c',
                label: 'Item (c)',
                prompt: r`Mostre que a função escore obtida tem esperança zero e encontre sua variância.`,
                theoryIds: ['escore_fisher'],
                finalAnswer: r`$E[U(\theta)] = 0$ e $\text{Var}(U(\theta)) = I_n(\theta) = \frac{3n}{\theta^2}$.`,
                explanation: {
                  idea: r`Para $Y \sim \text{Gama}(3, 1/\theta)$, sabemos que $E[Y] = 3\theta$ e $\text{Var}(Y) = 3\theta^2$. Substituímos esses momentos diretamente em $U(\theta) = -\frac{3n}{\theta} + \frac{\sum Y_i}{\theta^2}$.`,
                  steps: [
                    r`<strong>Passo 1 (Esperança da função escore):</strong> Como $E[Y_i] = \frac{\alpha}{\lambda} = \frac{3}{1/\theta} = 3\theta$: $$E[U(\theta)] = E\left[-\frac{3n}{\theta} + \frac{1}{\theta^2}\sum_{i=1}^n Y_i\right] = -\frac{3n}{\theta} + \frac{n \cdot 3\theta}{\theta^2} = -\frac{3n}{\theta} + \frac{3n}{\theta} = 0.$$`,
                    r`<strong>Passo 2 (Variância de $U(\theta)$ — duas vias equivalentes):</strong> Como $\text{Var}(Y_i) = \frac{\alpha}{\lambda^2} = 3\theta^2$ e os $Y_i$ são independentes: $$\text{Var}(U(\theta)) = \text{Var}\left(\frac{1}{\theta^2}\sum_{i=1}^n Y_i\right) = \frac{1}{\theta^4}\cdot n\,(3\theta^2) = \frac{3n}{\theta^2}.$$ (Via alternativa: $-E[\ell''(\theta)] = -\left(\frac{3n}{\theta^2} - \frac{2n(3\theta)}{\theta^3}\right) = \frac{3n}{\theta^2}$.)`
                  ],
                  pitfalls: r`Atenção à parametrização da Gama: aqui a taxa é $\lambda = 1/\theta$ (escala $\theta$), então $E[Y] = 3\theta$ e $\text{Var}(Y) = 3\theta^2$, e NÃO $3/\theta$!`,
                  shortcut: r`$\text{Var}(U(\theta)) = I_n(\theta) = -E[\ell''(\theta)]$: em $-3n/\theta + \sum Y_i / \theta^2$, calcular $\text{Var}$ direta com $\text{Var}(\sum Y_i) = 3n\theta^2$ dá $\frac{3n}{\theta^2}$ em 1 linha!`
                }
              },
              {
                id: 'c2_q3_d',
                label: 'Item (d)',
                prompt: r`Mostre que o EMV $\hat{\theta}$ é não-viesado e consistente.`,
                theoryIds: ['vies_consistencia_eqm'],
                finalAnswer: r`$E[\hat{\theta}] = \theta$ (não-viesado) e $\text{EQM}(\hat{\theta}) = \text{Var}(\hat{\theta}) = \frac{\theta^2}{3n} \xrightarrow{n\to\infty} 0$ (consistente em MQ e em $P$).`,
                explanation: {
                  idea: r`Calcule $E[\hat{\theta}]$ para provar não-viés ($B(\hat{\theta}) = 0$) e mostre que $\text{Var}(\hat{\theta}) \to 0$ para provar consistência.`,
                  steps: [
                    r`<strong>Passo 1 (Não-viesamento):</strong> $$E[\hat{\theta}] = E\left[\frac{\bar{Y}}{3}\right] = \frac{1}{3}E[Y_1] = \frac{1}{3}(3\theta) = \theta \quad \forall \theta > 0.$$ Logo o viés é $B(\hat{\theta}) = E[\hat{\theta}] - \theta = 0$ ($\hat{\theta}$ é não-viesado).`,
                    r`<strong>Passo 2 (Variância e consistência):</strong> $$\text{Var}(\hat{\theta}) = \text{Var}\left(\frac{\bar{Y}}{3}\right) = \frac{1}{9}\cdot \frac{\text{Var}(Y_1)}{n} = \frac{1}{9}\cdot \frac{3\theta^2}{n} = \frac{\theta^2}{3n}.$$ Como $\text{EQM}(\hat{\theta}) = \text{Var}(\hat{\theta}) + 0^2 = \frac{\theta^2}{3n} \xrightarrow{n\to\infty} 0$, $\hat{\theta}$ é consistente em média quadrática e, consequentemente, consistente em probabilidade ($\hat{\theta} \stackrel{P}{\to} \theta$).`
                  ],
                  pitfalls: r`Não esquecer de elevar $1/3$ ao quadrado ($1/9$) ao tirar da variância!`,
                  shortcut: r`Note que $\frac{1}{I_n(\theta)} = \frac{\theta^2}{3n} = \text{Var}(\hat{\theta})$: $\hat{\theta}$ atinge exatamente o Limite de Cramér-Rao!`
                }
              },
              {
                id: 'c2_q3_e',
                label: 'Item (e)',
                prompt: r`Encontre a distribuição assintótica de $\hat{\theta}$.`,
                theoryIds: ['dist_assintotica_emv', 'tcl'],
                finalAnswer: r`$\hat{\theta} \stackrel{\text{ass}}{\sim} N\left(\theta,\; \frac{\theta^2}{3n}\right)$ (ou $\sqrt{n}(\hat{\theta} - \theta) \stackrel{D}{\to} N(0,\; \theta^2/3)$).`,
                explanation: {
                  idea: r`Como o modelo é regular, usamos $\hat{\theta} \stackrel{\text{ass}}{\sim} N(\theta,\; I_n(\theta)^{-1})$, e podemos confirmar diretamente pelo TCL em $\bar{Y}/3$.`,
                  steps: [
                    r`<strong>Passo 1 (Via Teorema Assintótico do EMV):</strong> Sob as condições de regularidade da $\text{Gama}(3, 1/\theta)$, sabemos que $\hat{\theta} \stackrel{\text{ass}}{\sim} N\left(\theta,\; \frac{1}{I_n(\theta)}\right)$.`,
                    r`<strong>Passo 2 (Substituir $I_n(\theta) = \frac{3n}{\theta^2}$):</strong> $$\hat{\theta} \stackrel{\text{ass}}{\sim} N\left(\theta,\; \frac{\theta^2}{3n}\right), \quad \text{ou equivalentemente } \sqrt{n}(\hat{\theta} - \theta) \stackrel{D}{\longrightarrow} N\left(0,\; \frac{\theta^2}{3}\right).$$`
                  ],
                  pitfalls: r`Se o item pedir formalidade, mencione as condições de regularidade (suporte $(0,\infty)$ independente de $\theta$, diferenciabilidade e $0 < I(\theta) < \infty$).`,
                  shortcut: r`Já achou $I_n(\theta) = 3n/\theta^2$ no item (c)? Basta inverter: $\text{Var}_{\text{ass}}(\hat{\theta}) = \theta^2/(3n)$!`
                }
              },
              {
                id: 'c2_q3_f',
                label: 'Item (f)',
                prompt: r`Considere que a média amostral de uma amostra de tamanho $20$ foi de $12{,}3$. Com base nesses dados, qual a estimativa de máxima verossimilhança para $\tau(\theta) = 2\theta + 3$?`,
                theoryIds: ['invariancia_delta'],
                finalAnswer: r`$\hat{\theta} = 4{,}1$, logo $\hat{\tau} = 2(4{,}1) + 3 = 11{,}2$ (pela invariância do EMV).`,
                explanation: {
                  idea: r`Calculamos $\hat{\theta} = \bar{y}/3 = 12{,}3/3 = 4{,}1$ e aplicamos diretamente a Propriedade de Invariância do EMV.`,
                  steps: [
                    r`<strong>Passo 1 (Estimativa de $\theta$):</strong> $\hat{\theta} = \frac{\bar{y}}{3} = \frac{12{,}3}{3} = 4{,}1$.`,
                    r`<strong>Passo 2 (Invariância do EMV):</strong> Pela propriedade de invariância, o EMV de $\tau(\theta) = 2\theta + 3$ é $\tau(\hat{\theta}) = 2\hat{\theta} + 3 = 2(4{,}1) + 3 = 8{,}2 + 3 = 11{,}2$.`
                  ],
                  pitfalls: r`Não substitua $\bar{y} = 12{,}3$ no lugar de $\hat{\theta}$! Primeiro divida por $3$ para achar $\hat{\theta} = 4{,}1$.`,
                  shortcut: r`$\hat{\theta} = 12{,}3 / 3 = 4{,}1 \implies 2(4{,}1) + 3 = 11{,}2$.`
                }
              }
            ]
          },
          {
            id: 'c2_q4',
            number: 'Questão 4',
            title: 'Uniforme U(0, θ) — Momentos vs. EMV (Caso Não-Regular)',
            statement: r`<p>Seja $Y_1, \dots, Y_n$ uma amostra aleatória da variável aleatória $Y \sim U(0, \theta)$, $\theta > 0$, com densidade $f(y; \theta) = \frac{1}{\theta}$, $0 < y \le \theta$.</p>`,
            items: [
              {
                id: 'c2_q4_a',
                label: 'Item (a)',
                prompt: r`Encontre o estimador pelo método dos momentos para $\theta$.`,
                theoryIds: ['metodo_momentos'],
                finalAnswer: r`$\hat{\theta}_{MM} = 2\bar{Y}$.`,
                explanation: {
                  idea: r`Igualamos o 1º momento populacional $E[Y] = \theta/2$ ao 1º momento amostral $\bar{Y}$.`,
                  steps: [
                    r`<strong>Passo 1 (1º Momento populacional):</strong> Para $Y \sim U(0, \theta)$, $E[Y] = \frac{0 + \theta}{2} = \frac{\theta}{2}$.`,
                    r`<strong>Passo 2 (Igualar ao momento amostral):</strong> $\frac{\theta}{2} = \bar{Y} \implies \hat{\theta}_{MM} = 2\bar{Y}$.`
                  ],
                  pitfalls: r`Não confundir com $\bar{Y}$: na $U(0,\theta)$ a média é metade do extremo superior $\theta$.`,
                  shortcut: r`$E[Y] = \theta/2 = \bar{Y} \implies \hat{\theta}_{MM} = 2\bar{Y}$.`
                }
              },
              {
                id: 'c2_q4_b',
                label: 'Item (b)',
                prompt: r`Encontre o estimador de máxima verossimilhança de $\theta$.`,
                theoryIds: ['caso_nao_regular'],
                finalAnswer: r`$\hat{\theta}_{EMV} = Y_{(n)} = \max(Y_1, \dots, Y_n)$.`,
                explanation: {
                  idea: r`O suporte $(0, \theta]$ depende de $\theta$, portanto o caso é <strong>não-regular</strong>: usamos a função indicadora e maximizamos na fronteira.`,
                  steps: [
                    r`<strong>Passo 1 (Escrever $L(\theta)$ com indicadora):</strong> $$L(\theta; \mathbf{y}) = \prod_{i=1}^n \frac{1}{\theta}\mathbb{I}_{(0,\theta]}(y_i) = \theta^{-n}\,\mathbb{I}_{\{\theta \ge y_{(n)}\}},$$ pois $y_i \le \theta$ para todo $i=1,\dots,n \iff \max_i y_i = y_{(n)} \le \theta$.`,
                    r`<strong>Passo 2 (Maximizar):</strong> Para $\theta \ge y_{(n)}$, a função $\theta^{-n}$ é estritamente decrescente em $\theta$ (para $\theta < y_{(n)}$, $L(\theta) = 0$). Logo, o máximo ocorre no menor valor possível de $\theta$: $\hat{\theta}_{EMV} = Y_{(n)} = \max(Y_1, \dots, Y_n)$.`
                  ],
                  pitfalls: r`Erro fatal: tentar derivar $\ell(\theta) = -n\ln\theta$, obter $-n/\theta = 0$ e concluir que "não existe EMV"!`,
                  shortcut: r`Suporte $(0, \theta]$: $\theta^{-n}$ cai quando $\theta$ sobe, então pegue o menor $\theta$ permitido: $\max Y_i$.`
                }
              },
              {
                id: 'c2_q4_c',
                label: 'Item (c)',
                prompt: r`Compare os estimadores encontrados, quanto ao viés e consistência. Qual dos estimadores você escolheria para estimar $\theta$? Justifique.`,
                theoryIds: ['vies_consistencia_eqm'],
                finalAnswer: r`Ambos são consistentes; $2\bar{Y}$ é não-viesado ($\text{EQM} = \frac{\theta^2}{3n}$), enquanto $Y_{(n)}$ é viciado ($\text{EQM} = \frac{2\theta^2}{(n+1)(n+2)}$). Escolhemos $Y_{(n)}$ (ou corrigido $\frac{n+1}{n}Y_{(n)}$) pelo EQM muito menor ($O(1/n^2)$ vs $O(1/n)$) e coerência com o suporte.`,
                explanation: {
                  idea: r`Compare viés, variância, EQM e coerência física: $2\bar{Y}$ pode produzir estimativas menores que $Y_{(n)}$ (impossíveis!).`,
                  steps: [
                    r`<strong>Passo 1 (Propriedades de $\hat{\theta}_{MM} = 2\bar{Y}$):</strong> $E[2\bar{Y}] = 2(\theta/2) = \theta$ (<strong>não-viesado</strong>). Sua variância e EQM valem $\text{EQM}(2\bar{Y}) = \text{Var}(2\bar{Y}) = 4\cdot\frac{\theta^2}{12n} = \frac{\theta^2}{3n} \xrightarrow{n\to\infty} 0$ (<strong>consistente</strong>).`,
                    r`<strong>Passo 2 (Propriedades de $\hat{\theta}_{EMV} = Y_{(n)}$):</strong> Sabendo que $f_{Y_{(n)}}(y) = \frac{n y^{n-1}}{\theta^n}$ em $(0,\theta]$, obtemos $E[Y_{(n)}] = \frac{n}{n+1}\theta$ (<strong>viciado</strong>, com viés $-\frac{\theta}{n+1} \to 0$) e $\text{Var}(Y_{(n)}) = \frac{n\theta^2}{(n+1)^2(n+2)}$, resultando em $\text{EQM}(Y_{(n)}) = \frac{2\theta^2}{(n+1)(n+2)} \to 0$ (<strong>consistente</strong>).`,
                    r`<strong>Passo 3 (Escolha e justificativa):</strong> Escolhemos o EMV $Y_{(n)}$ (ou sua versão corrigida não-viesada $\frac{n+1}{n}Y_{(n)}$) porque: (1) seu EQM decai muito mais rápido ($O(1/n^2)$ contra $O(1/n)$ do MM); (2) $2\bar{Y}$ pode gerar estimativas menores que uma observação já vista ($2\bar{y} < y_{(n)}$), o que é impossível.`
                  ],
                  pitfalls: r`Não escolha $2\bar{Y}$ apenas por ser não-viesado: um estimador com pequeno viés e EQM $O(1/n^2)$ é muito superior!`,
                  shortcut: r`$2\bar{Y}$: não-viesado, $\text{EQM} = \frac{\theta^2}{3n}$ ($O(1/n)$) | $Y_{(n)}$: viciado, $\text{EQM} = \frac{2\theta^2}{(n+1)(n+2)}$ ($O(1/n^2)$) $\implies$ vence $Y_{(n)}$!`
                }
              }
            ]
          }
        ]
      },
      {
        id: 'cad3',
        shortTitle: 'Caderno 3 · Lognormal(μ, σ²)',
        title: 'Caderno 3 · Estudo Completo na Lognormal(μ, σ²)',
        subtitle: 'Verossimilhança, EMVs, propriedades ótimas, E[ln Y], matrizes de informação, ortogonalidade, distribuição assintótica, ICs, testes e Método Delta.',
        questions: [
          {
            id: 'c3_q1',
            number: 'Questão 1',
            title: 'Análise Completa da Amostra Lognormal(μ, σ²)',
            statement: r`<p>Seja $Y_1, \dots, Y_n$ uma amostra aleatória da variável aleatória $Y \sim \text{Lognormal}(\mu, \sigma^2)$ com parâmetros desconhecidos, cuja função densidade de probabilidade é: $$f(y; \mu, \sigma^2) = \frac{1}{y\sigma\sqrt{2\pi}} \exp\left\{-\frac{(\ln(y) - \mu)^2}{2\sigma^2}\right\}, \quad y > 0,\; \mu \in \mathbb{R},\; \sigma > 0.$$</p>`,
            items: [
              {
                id: 'c3_q1_a',
                label: 'Item (a)',
                prompt: r`Escreva as funções de verossimilhança e log-verossimilhança.`,
                theoryIds: ['verossimilhanca_emv'],
                finalAnswer: r`$L(\mu,\sigma^2) = (2\pi\sigma^2)^{-n/2}\left(\prod_{i=1}^n \frac{1}{y_i}\right)\exp\left\{-\frac{1}{2\sigma^2}\sum_{i=1}^n (\ln y_i - \mu)^2\right\}$ e $\ell(\mu,\sigma^2) = -\frac{n}{2}\ln(2\pi) - \frac{n}{2}\ln(\sigma^2) - \sum_{i=1}^n \ln y_i - \frac{1}{2\sigma^2}\sum_{i=1}^n (\ln y_i - \mu)^2$.`,
                explanation: {
                  idea: r`Multiplique as $n$ densidades para formar $L(\mu,\sigma^2)$ e aplique $\ln$ para transformar produtos em somas.`,
                  steps: [
                    r`<strong>Passo 1 (Verossimilhança $L$):</strong> $$L(\mu, \sigma^2; \mathbf{y}) = \prod_{i=1}^n \frac{1}{y_i \sqrt{2\pi\sigma^2}}\exp\left\{-\frac{(\ln y_i - \mu)^2}{2\sigma^2}\right\} = (2\pi\sigma^2)^{-n/2}\left(\prod_{i=1}^n y_i^{-1}\right)\exp\left\{-\frac{1}{2\sigma^2}\sum_{i=1}^n (\ln y_i - \mu)^2\right\}.$$`,
                    r`<strong>Passo 2 (Log-verossimilhança $\ell$):</strong> Aplicando o logaritmo natural: $$\ell(\mu, \sigma^2) = -\frac{n}{2}\ln(2\pi) - \frac{n}{2}\ln(\sigma^2) - \sum_{i=1}^n \ln y_i - \frac{1}{2\sigma^2}\sum_{i=1}^n (\ln y_i - \mu)^2.$$`
                  ],
                  pitfalls: r`Não apagar o termo $-\sum \ln y_i$ na expressão da log-verossimilhança (ele só some quando derivamos em $\mu$ ou $\sigma^2$, mas faz parte da definição de $\ell$ e $L$).`,
                  shortcut: r`Escreva $\sigma^2$ como um parâmetro único $v = \sigma^2$ para derivar mais rápido sem regra da cadeia em $\sigma^2$!`
                }
              },
              {
                id: 'c3_q1_b',
                label: 'Item (b)',
                prompt: r`Encontre os estimadores de máxima verossimilhança para $\mu$ e $\sigma^2$.`,
                theoryIds: ['verossimilhanca_emv'],
                finalAnswer: r`$\hat{\mu} = \overline{\ln Y} = \frac{1}{n}\sum_{i=1}^n \ln Y_i$ e $\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (\ln Y_i - \hat{\mu})^2$.`,
                explanation: {
                  idea: r`Derivamos $\ell(\mu, \sigma^2)$ em relação a $\mu$ e a $v = \sigma^2$, igualamos o gradiente a zero e checamos a concavidade.`,
                  steps: [
                    r`<strong>Passo 1 (Derivar em $\mu$):</strong> $$\frac{\partial \ell}{\partial \mu} = \frac{1}{\sigma^2}\sum_{i=1}^n (\ln y_i - \mu) = 0 \implies \sum_{i=1}^n \ln y_i - n\mu = 0 \implies \hat{\mu} = \frac{1}{n}\sum_{i=1}^n \ln Y_i = \bar{W},$$ onde $W_i = \ln Y_i$.`,
                    r`<strong>Passo 2 (Derivar em $v = \sigma^2$):</strong> $$\frac{\partial \ell}{\partial (\sigma^2)} = -\frac{n}{2\sigma^2} + \frac{1}{2(\sigma^2)^2}\sum_{i=1}^n (\ln y_i - \mu)^2 = 0.$$ Substituindo $\mu = \hat{\mu}$ e isolando $\sigma^2$: $\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (\ln Y_i - \hat{\mu})^2$.`,
                    r`<strong>Passo 3 (Confirmar máximo):</strong> Em $(\hat{\mu}, \hat{\sigma}^2)$, as derivadas segundas puras são $-\frac{n}{\hat{\sigma}^2} < 0$ e $-\frac{n}{2\hat{\sigma}^4} < 0$, com termo cruzado nulo ($0$), logo a Hessiana é negativa definida (máximo global).`
                  ],
                  pitfalls: r`Não dividir $\hat{\sigma}^2$ por $n - 1$! O EMV divide sempre por $n$.`,
                  shortcut: r`Como $W_i = \ln Y_i \sim N(\mu, \sigma^2)$, os EMVs da Lognormal são literalmente os EMVs da Normal aplicados a $\ln Y_i$!`
                }
              },
              {
                id: 'c3_q1_c',
                label: 'Item (c)',
                prompt: r`Quais propriedades ótimas você pode atribuir aos estimadores do item anterior?`,
                theoryIds: ['emv_otimas', 'vies_consistencia_eqm'],
                finalAnswer: r`Consistência, Normalidade Assintótica, Eficiência Assintótica (atingem LICR assintoticamente), Invariância e dependência de estatísticas suficientes; em amostra finita, $\hat{\mu}$ é não-viesado e ENVVM, enquanto $\hat{\sigma}^2$ é viciado ($\frac{n-1}{n}\sigma^2$), mas assintoticamente não-viesado.`,
                explanation: {
                  idea: r`Como a Lognormal satisfaz todas as condições de regularidade, $(\hat{\mu}, \hat{\sigma}^2)$ herda todas as propriedades ótimas assintóticas do EMV, além das propriedades exatas herdadas da Normal em $W_i = \ln Y_i$.`,
                  steps: [
                    r`<strong>Passo 1 (Propriedades ótimas gerais do EMV regular):</strong> (1) <strong>Consistência:</strong> $(\hat{\mu}, \hat{\sigma}^2) \stackrel{P}{\to} (\mu, \sigma^2)$; (2) <strong>Normalidade Assintótica</strong>; (3) <strong>Eficiência Assintótica:</strong> atingem o Limite Inferior de Cramér-Rao para $n \to \infty$; (4) <strong>Invariância:</strong> o EMV de $g(\mu,\sigma^2)$ é $g(\hat{\mu},\hat{\sigma}^2)$; (5) São funções das estatísticas suficientes conjuntas $(\sum \ln Y_i,\; \sum (\ln Y_i)^2)$.`,
                    r`<strong>Passo 2 (Propriedades em amostra finita — detalhe importante):</strong> Como $\ln Y_i \sim N(\mu, \sigma^2)$, $\hat{\mu} = \bar{W}$ é exatamente <strong>não-viesado</strong> ($E[\hat{\mu}] = \mu$) e atinge o LICR $\sigma^2/n$ já para $n$ finito (ENVVM). Já $\hat{\sigma}^2$ é <strong>viciado</strong> em amostra finita ($E[\hat{\sigma}^2] = \frac{n-1}{n}\sigma^2$), mas é assintoticamente não-viesado e tem menor EQM que $S_W^2$.`
                  ],
                  pitfalls: r`Nunca afirmar que $\hat{\sigma}^2$ é não-viesado! Ele tem viés $-\sigma^2/n$ para $n$ finito.`,
                  shortcut: r`EMV regular garante: Consistência + Normalidade Assintótica + Eficiência Assintótica + Invariância + Suficiência.`
                }
              },
              {
                id: 'c3_q1_d',
                label: 'Item (d)',
                prompt: r`Use um resultado importante do curso para calcular $E[\ln(Y)]$.`,
                theoryIds: ['escore_fisher'],
                finalAnswer: r`Usando $E[U_\mu(\mu, \sigma^2)] = 0$, obtemos $E[\ln Y] = \mu$.`,
                explanation: {
                  idea: r`Sob condições de regularidade, o valor esperado de cada componente da função escore é nulo: $E\left[\frac{\partial \ell_1}{\partial \mu}\right] = 0$.`,
                  steps: [
                    r`<strong>Passo 1 (Escrever o escore de 1 observação em relação a $\mu$):</strong> Para uma observação $Y$, $\ell_1(\mu, \sigma^2) = -\frac{1}{2}\ln(2\pi\sigma^2) - \ln Y - \frac{(\ln Y - \mu)^2}{2\sigma^2}$. Derivando em $\mu$: $$U_\mu(\mu, \sigma^2) = \frac{\partial \ell_1}{\partial \mu} = \frac{\ln Y - \mu}{\sigma^2}.$$`,
                    r`<strong>Passo 2 (Aplicar a propriedade $E[U_\mu] = 0$):</strong> Pelo resultado fundamental de que a função escore tem esperança zero ($E\left[\frac{\partial \ell_1}{\partial \mu}\right] = 0$): $$E\left[\frac{\ln Y - \mu}{\sigma^2}\right] = 0 \implies \frac{E[\ln Y] - \mu}{\sigma^2} = 0 \implies E[\ln(Y)] = \mu.$$`
                  ],
                  pitfalls: r`Não tentar integrar $\int_0^\infty (\ln y) f(y)\,dy$ à mão quando o enunciado pede "use um resultado importante do curso" — o caminho esperado é $E[U_\mu] = 0$!`,
                  shortcut: r`$E[\partial \ell_1 / \partial \mu] = E[(\ln Y - \mu)/\sigma^2] = 0 \implies E[\ln Y] = \mu$ em 2 linhas!`
                }
              },
              {
                id: 'c3_q1_e',
                label: 'Item (e)',
                prompt: r`Encontre as matrizes de informação observada e esperada.`,
                theoryIds: ['escore_fisher'],
                finalAnswer: r`$J(\mu,\sigma^2) = \begin{pmatrix} \frac{n}{\sigma^2} & \frac{\sum(\ln y_i - \mu)}{(\sigma^2)^2} \\ \frac{\sum(\ln y_i - \mu)}{(\sigma^2)^2} & -\frac{n}{2(\sigma^2)^2} + \frac{\sum(\ln y_i - \mu)^2}{(\sigma^2)^3} \end{pmatrix}$ e $I_n(\mu,\sigma^2) = \begin{pmatrix} \frac{n}{\sigma^2} & 0 \\ 0 & \frac{n}{2\sigma^4} \end{pmatrix}$.`,
                explanation: {
                  idea: r`Parametrizamos por $(\mu, v)$ com $v = \sigma^2$, calculamos todas as 2ª derivadas de $\ell$ com sinal trocado para montar $J(\mu, \sigma^2)$ e tiramos a esperança usando $E[\ln Y_i - \mu] = 0$ e $E[(\ln Y_i - \mu)^2] = \sigma^2$ para montar $I_n(\mu, \sigma^2)$.`,
                  steps: [
                    r`<strong>Passo 1 (Derivadas segundas em $\mu$ e $v = \sigma^2$):</strong> Partindo de $\frac{\partial \ell}{\partial \mu} = \frac{\sum(\ln y_i - \mu)}{v}$ e $\frac{\partial \ell}{\partial v} = -\frac{n}{2v} + \frac{\sum(\ln y_i - \mu)^2}{2v^2}$: <ul><li>$\frac{\partial^2 \ell}{\partial \mu^2} = -\frac{n}{v}$</li><li>$\frac{\partial^2 \ell}{\partial \mu \partial v} = -\frac{\sum(\ln y_i - \mu)}{v^2}$</li><li>$\frac{\partial^2 \ell}{\partial v^2} = \frac{n}{2v^2} - \frac{\sum(\ln y_i - \mu)^2}{v^3}$</li></ul>`,
                    r`<strong>Passo 2 (Matriz de Informação Observada $J(\mu,\sigma^2) = -\nabla^2 \ell$):</strong> $$J(\mu, \sigma^2) = \begin{pmatrix} \frac{n}{\sigma^2} & \frac{\sum_{i=1}^n (\ln y_i - \mu)}{(\sigma^2)^2} \\ \frac{\sum_{i=1}^n (\ln y_i - \mu)}{(\sigma^2)^2} & -\frac{n}{2(\sigma^2)^2} + \frac{\sum_{i=1}^n (\ln y_i - \mu)^2}{(\sigma^2)^3} \end{pmatrix}.$$`,
                    r`<strong>Passo 3 (Matriz de Informação Esperada $I_n(\mu,\sigma^2) = E[J(\mu,\sigma^2)]$):</strong> Como $\ln Y_i \sim N(\mu,\sigma^2)$, temos $E[\ln Y_i - \mu] = 0$ e $E[(\ln Y_i - \mu)^2] = \sigma^2$. Substituindo: $$I_n(\mu, \sigma^2) = \begin{pmatrix} \frac{n}{\sigma^2} & 0 \\ 0 & -\frac{n}{2\sigma^4} + \frac{n\sigma^2}{\sigma^6} \end{pmatrix} = \begin{pmatrix} \frac{n}{\sigma^2} & 0 \\ 0 & \frac{n}{2\sigma^4} \end{pmatrix}.$$`
                  ],
                  pitfalls: r`Não esquecer o sinal negativo na definição $J(\theta) = -\nabla^2 \ell(\theta)$ e lembrar que a parametrização pedida é em $(\mu, \sigma^2)$ (e não $(\mu, \sigma)$!).`,
                  shortcut: r`Em $(\mu, \sigma^2)$, $I_n$ é diagonal idêntica à da Normal: $\text{diag}\left(\frac{n}{\sigma^2},\; \frac{n}{2\sigma^4}\right)$.`
                }
              },
              {
                id: 'c3_q1_f',
                label: 'Item (f)',
                prompt: r`Os parâmetros $\mu$ e $\sigma^2$ são ortogonais? Justifique.`,
                theoryIds: ['ortogonalidade'],
                finalAnswer: r`Sim, $\mu$ e $\sigma^2$ são ortogonais, pois $I_{\mu,\sigma^2} = -E\left[\frac{\partial^2 \ell}{\partial \mu \partial (\sigma^2)}\right] = 0$.`,
                explanation: {
                  idea: r`Basta checar o elemento fora da diagonal na matriz de Informação Esperada $I_n(\mu, \sigma^2)$ obtida no item (e).`,
                  steps: [
                    r`<strong>Passo 1 (Critério de ortogonalidade):</strong> Dois parâmetros $\mu$ e $\sigma^2$ são ortogonais se e somente se o termo misto da matriz de Informação de Fisher esperada for nulo: $I_{\mu,\sigma^2} = 0$.`,
                    r`<strong>Passo 2 (Conclusão):</strong> Pelo item (e), $I_{\mu,\sigma^2} = E\left[\frac{\sum(\ln Y_i - \mu)}{(\sigma^2)^2}\right] = 0$. Portanto, $\mu$ e $\sigma^2$ <strong>são ortogonais</strong> (o que implica que $\hat{\mu}$ e $\hat{\sigma}^2$ são assintoticamente independentes e o EMV de $\mu$ não depende de $\sigma^2$).`
                  ],
                  pitfalls: r`Cuidado: $J_{\mu,\sigma^2}$ só vale zero quando avaliada em $\mu = \hat{\mu}$; a ortogonalidade é definida na <strong>esperada</strong> $I_n$ para qualquer $(\mu,\sigma^2)$.`,
                  shortcut: r`Matriz $I_n$ diagonal ($0$ fora da diagonal) $\iff$ parâmetros ortogonais!`
                }
              },
              {
                id: 'c3_q1_g',
                label: 'Item (g)',
                prompt: r`Qual a distribuição assintótica dos estimadores encontrados? (Faça as justificativas necessárias).`,
                theoryIds: ['dist_assintotica_emv', 'ortogonalidade'],
                finalAnswer: r`$\begin{pmatrix}\hat{\mu} \\ \hat{\sigma}^2\end{pmatrix} \stackrel{\text{ass}}{\sim} N_2\!\left(\begin{pmatrix}\mu \\ \sigma^2\end{pmatrix},\; \begin{pmatrix}\frac{\sigma^2}{n} & 0 \\ 0 & \frac{2\sigma^4}{n}\end{pmatrix}\right)$, ou marginalmente $\hat{\mu} \stackrel{\text{ass}}{\sim} N(\mu, \frac{\sigma^2}{n})$ e $\hat{\sigma}^2 \stackrel{\text{ass}}{\sim} N(\sigma^2, \frac{2\sigma^4}{n})$ independentes assintoticamente.`,
                explanation: {
                  idea: r`Justificamos pelas condições de regularidade e invertemos a matriz $I_n(\mu, \sigma^2)$ para obter a matriz de covariâncias assintótica.`,
                  steps: [
                    r`<strong>Passo 1 (Justificativa teórica):</strong> O modelo Lognormal tem suporte $y > 0$ independente de $(\mu, \sigma^2)$, espaço paramétrico aberto $\mathbb{R} \times (0, \infty)$, log-verossimilhança infinitamente diferenciável, identificabilidade e informação de Fisher finita e positiva definida. Logo satisfaz todas as condições de regularidade.`,
                    r`<strong>Passo 2 (Inverter $I_n(\mu, \sigma^2)$):</strong> Como $I_n$ é diagonal, a inversa é obtida invertendo cada elemento da diagonal: $$I_n^{-1}(\mu, \sigma^2) = \begin{pmatrix} \frac{\sigma^2}{n} & 0 \\ 0 & \frac{2\sigma^4}{n} \end{pmatrix}.$$`,
                    r`<strong>Passo 3 (Resultado assintótico):</strong> Pelo Teorema da Normalidade Assintótica do EMV: $$\begin{pmatrix}\hat{\mu} \\ \hat{\sigma}^2\end{pmatrix} \stackrel{\text{ass}}{\sim} N_2\!\left(\begin{pmatrix}\mu \\ \sigma^2\end{pmatrix},\; \begin{pmatrix}\frac{\sigma^2}{n} & 0 \\ 0 & \frac{2\sigma^4}{n}\end{pmatrix}\right),$$ isto é, $\hat{\mu} \stackrel{\text{ass}}{\sim} N\left(\mu, \frac{\sigma^2}{n}\right)$ e $\hat{\sigma}^2 \stackrel{\text{ass}}{\sim} N\left(\sigma^2, \frac{2\sigma^4}{n}\right)$, assintoticamente independentes.`
                  ],
                  pitfalls: r`Não esquecer de justificar citando as condições de regularidade (suporte fixo, diferenciabilidade, identificabilidade e $I_n$ invertível).`,
                  shortcut: r`Matriz diagonal $\implies$ basta inverter cada entrada: $\frac{n}{\sigma^2} \to \frac{\sigma^2}{n}$ e $\frac{n}{2\sigma^4} \to \frac{2\sigma^4}{n}$.`
                }
              },
              {
                id: 'c3_q1_h',
                label: 'Item (h)',
                prompt: r`Construa um intervalo de confiança para cada um dos parâmetros. (Indique as suposições necessárias).`,
                theoryIds: ['ic_media_z_t', 'ic_variancia_chi2', 'dist_assintotica_emv'],
                finalAnswer: r`Exatos (usando $W_i = \ln Y_i \sim N(\mu,\sigma^2)$): $\text{IC}[\mu] = \bar{W} \pm t_{n-1;\,\alpha/2}\frac{S_W}{\sqrt{n}}$ e $\text{IC}[\sigma^2] = \left[\frac{(n-1)S_W^2}{\chi^2_{n-1;\,1-\alpha/2}};\; \frac{(n-1)S_W^2}{\chi^2_{n-1;\,\alpha/2}}\right]$. Assintóticos (Wald, para $n$ grande): $\hat{\mu} \pm z_{\alpha/2}\sqrt{\frac{\hat{\sigma}^2}{n}}$ e $\hat{\sigma}^2 \pm z_{\alpha/2}\sqrt{\frac{2\hat{\sigma}^4}{n}}$.`,
                explanation: {
                  idea: r`Como $W_i = \ln Y_i \stackrel{\text{iid}}{\sim} N(\mu,\sigma^2)$ exatamente, temos ICs exatos válidos para qualquer $n$ (ideal quando $n=5$!), além das fórmulas assintóticas de Wald do item (g) para $n$ grande.`,
                  steps: [
                    r`<strong>Passo 1 (ICs Exatos via transformação $W_i = \ln Y_i \stackrel{\text{iid}}{\sim} N(\mu,\sigma^2)$):</strong> Assumindo amostra aleatória Lognormal (o que torna $W_i$ exatamente Normal): <ul><li><strong>Para $\mu$:</strong> usando o pivotal $\frac{\bar{W} - \mu}{S_W/\sqrt{n}} \sim t_{n-1}$ (onde $S_W^2 = \frac{1}{n-1}\sum(W_i - \bar{W})^2$), temos $\text{IC}[\mu;\; 1-\alpha] = \bar{W} \pm t_{n-1;\,\alpha/2}\frac{S_W}{\sqrt{n}}$.</li><li><strong>Para $\sigma^2$:</strong> usando $\frac{(n-1)S_W^2}{\sigma^2} \sim \chi^2_{n-1}$, temos $\text{IC}[\sigma^2;\; 1-\alpha] = \left[\frac{(n-1)S_W^2}{\chi^2_{n-1;\, 1-\alpha/2}};\; \frac{(n-1)S_W^2}{\chi^2_{n-1;\, \alpha/2}}\right]$.</li></ul>`,
                    r`<strong>Passo 2 (ICs Assintóticos de Wald — do item (g)):</strong> Assumindo $n$ grande e condições de regularidade (substituindo $\sigma^2$ por $\hat{\sigma}^2$ via Slutsky): $$\text{IC}_{\text{Wald}}[\mu;\; 1-\alpha] = \hat{\mu} \pm z_{\alpha/2}\sqrt{\frac{\hat{\sigma}^2}{n}}, \qquad \text{IC}_{\text{Wald}}[\sigma^2;\; 1-\alpha] = \hat{\sigma}^2 \pm z_{\alpha/2}\sqrt{\frac{2\hat{\sigma}^4}{n}}.$$`
                  ],
                  pitfalls: r`Para amostras pequenas (como $n=5$ no próximo item), o IC assintótico de Wald para $\sigma^2$ pode produzir limite inferior negativo (impossível para $\sigma^2 > 0$)! Por isso é essencial conhecer a construção exata com $t_{n-1}$ e $\chi^2_{n-1}$.`,
                  shortcut: r`Sempre indique as suposições: $Y_i \stackrel{\text{iid}}{\sim} \text{Lognormal}$ dá $W_i \sim N(\mu,\sigma^2)$ exato ($t_{n-1}$ e $\chi^2_{n-1}$); Wald exige $n$ grande.`
                }
              },
              {
                id: 'c3_q1_i',
                label: 'Item (i)',
                prompt: r`Considere uma amostra aleatória de tamanho $5$, $\mathbf{y} = (1{,}1;\; 1{,}9;\; 2{,}1;\; 3{,}0;\; 5{,}0)$. Obtenha os intervalos de confiança do item anterior com $90\%$ de confiança e interprete.`,
                theoryIds: ['ic_media_z_t', 'ic_variancia_chi2', 'ic_interpretacao'],
                finalAnswer: r`Exatos ($90\%$, $n=5$): $\text{IC}[\mu] = [0{,}3018;\; 1{,}3730]$ e $\text{IC}[\sigma^2] = [0{,}1330;\; 1{,}7761]$. (Assintóticos Wald: $\mu \in [0{,}4678;\; 1{,}2070]$ e $\sigma^2 \in [-0{,}0102;\; 0{,}5151]$ — negativo à esquerda!).`,
                explanation: {
                  idea: r`Primeiro transformamos os dados para $w_i = \ln y_i$, calculamos as estatísticas suficientes ($\bar{w}$, $SQ$, $\hat{\sigma}^2$, $s_w^2$) e aplicamos os quantis para $90\%$ ($\alpha = 0{,}10 \implies \alpha/2 = 0{,}05$).`,
                  steps: [
                    r`<strong>Passo 1 (Transformar $\mathbf{y}$ em $w_i = \ln y_i$):</strong> $w_1 = \ln(1{,}1) = 0{,}0953$, $w_2 = \ln(1{,}9) = 0{,}6419$, $w_3 = \ln(2{,}1) = 0{,}7419$, $w_4 = \ln(3{,}0) = 1{,}0986$, $w_5 = \ln(5{,}0) = 1{,}6094$. Assim: $$\sum w_i = 4{,}1872 \implies \hat{\mu} = \bar{w} = 0{,}8374, \qquad SQ = \sum(w_i - \bar{w})^2 = 1{,}2623,$$ logo $\hat{\sigma}^2 = \frac{1{,}2623}{5} = 0{,}2525$, $s_w^2 = \frac{1{,}2623}{4} = 0{,}3156$ e $s_w = 0{,}5618$.`,
                    r`<strong>Passo 2 (ICs 90% Exatos — recomendados para $n = 5$):</strong> <ul><li><strong>Para $\mu$:</strong> $t_{4;\, 0{,}05} = 2{,}1318$, $EP = \frac{0{,}5618}{\sqrt{5}} = 0{,}2512 \implies 0{,}8374 \pm 2{,}1318(0{,}2512) = [0{,}3018;\; 1{,}3730]$.</li><li><strong>Para $\sigma^2$:</strong> $\chi^2_{4;\, 0{,}05} = 0{,}7107$ e $\chi^2_{4;\, 0{,}95} = 9{,}4877 \implies \left[\frac{1{,}2623}{9{,}4877};\; \frac{1{,}2623}{0{,}7107}\right] = [0{,}1330;\; 1{,}7761]$.</li></ul>`,
                    r`<strong>Passo 3 (Comparação com Wald e Interpretação):</strong> Usando a aproximação assintótica ($z_{0{,}05} = 1{,}6449$), obteríamos $\mu \in [0{,}4678;\; 1{,}2070]$ e $\sigma^2 \in [-0{,}0102;\; 0{,}5151]$ (limite negativo ilustra por que $n=5$ pede o método exato!). <strong>Interpretação:</strong> Temos $90\%$ de confiança de que $\mu$ (média de $\ln Y$) esteja entre $0{,}3018$ e $1{,}3730$ e de que $\sigma^2$ esteja entre $0{,}1330$ e $1{,}7761$.`
                  ],
                  pitfalls: r`Não aplicar as fórmulas diretamente sobre $y_i$ sem antes tirar $\ln y_i$!`,
                  shortcut: r`$\sum \ln y_i = 4{,}1872 \implies \bar{w} = 0{,}8374$; $SQ = 1{,}2623 \implies s_w^2 = 0{,}3156$ e $\hat{\sigma}^2 = 0{,}2525$.`
                }
              },
              {
                id: 'c3_q1_j',
                label: 'Item (j)',
                prompt: r`Considere que é de interesse testar a hipótese de que $\mu = 1$. Monte um teste de hipóteses e proceda com o teste usando os dados do item anterior, ao nível de $5\%$ de significância. Qual é a sua conclusão?`,
                theoryIds: ['ic_media_z_t', 'triade_testes'],
                finalAnswer: r`Não rejeitamos $H_0: \mu = 1$ ao nível de $5\%$ ($t_4 = -0{,}6471$, $p = 0{,}5528 > 0{,}05$; também pelos testes assintóticos $D_{\text{TRV}} = 0{,}4978$, $W = 0{,}5234$, $S = 0{,}4738$).`,
                explanation: {
                  idea: r`Testamos $H_0: \mu = 1$ contra $H_1: \mu \neq 1$ ao nível $\alpha = 0{,}05$ usando o teste $t$ exato (e conferimos que a tríade assintótica TRV/Wald/Escore dá a mesma decisão).`,
                  steps: [
                    r`<strong>Passo 1 (Hipóteses):</strong> $H_0: \mu = 1$ versus $H_1: \mu \neq 1$, com $\alpha = 0{,}05$.`,
                    r`<strong>Passo 2 (Teste $t$ exato — indicado para $n = 5$):</strong> $$t = \frac{\bar{w} - 1}{s_w / \sqrt{5}} = \frac{0{,}8374 - 1}{0{,}2512} = -0{,}6471.$$ Como $|t| = 0{,}6471 < t_{4;\, 0{,}025} = 2{,}7764$ (valor-$p = 0{,}5528 > 0{,}05$), não rejeitamos $H_0$.`,
                    r`<strong>Passo 3 (Via assintótica e conclusão):</strong> Pelo TRV, $\hat{\sigma}_0^2 = \frac{1}{5}\sum(w_i - 1)^2 = 0{,}2789 \implies D = 5\ln(0{,}2789/0{,}2525) = 0{,}4978 < 3{,}8415$ ($p = 0{,}4805$); por Wald, $W = \frac{5(0{,}8374-1)^2}{0{,}2525} = 0{,}5234$ ($p=0{,}4694$). Todos concordam: ao nível de $5\%$ de significância, <strong>não há evidência estatística para rejeitar $\mu = 1$</strong>.`
                  ],
                  pitfalls: r`Nunca diga "aceito $H_0$" ou "provei que $\mu = 1$": a conclusão correta é "não rejeitamos $H_0$" / "não há evidência contra $\mu = 1$".`,
                  shortcut: r`Veja que $1 \in [0{,}3018;\; 1{,}3730]$ já no IC $90\%$ — logo a $5\%$ (mais exigente) certamente não rejeita!`
                }
              },
              {
                id: 'c3_q1_k',
                label: 'Item (k)',
                prompt: r`Construa um intervalo de confiança para $\tau(\mu) = e^\mu$.`,
                theoryIds: ['invariancia_delta'],
                finalAnswer: r`Exato ($90\%$ por monotonicidade): $[e^{0{,}3018};\; e^{1{,}3730}] = [1{,}3524;\; 3{,}9472]$ (fórmula geral: $[e^{L_\mu};\; e^{U_\mu}]$). Via Método Delta ($90\%$): $[1{,}4564;\; 3{,}1644]$.`,
                explanation: {
                  idea: r`Como $\tau(\mu) = e^\mu$ é estritamente crescente (e representa a mediana da Lognormal), exponenciar os extremos do IC de $\mu$ gera um IC exato e estritamente positivo. Alternativamente, para $n$ grande, aplica-se o Método Delta.`,
                  steps: [
                    r`<strong>Passo 1 (Via exata por monotonicidade):</strong> Como $x \mapsto e^x$ é estritamente crescente, $P(L_\mu \le \mu \le U_\mu) = 1-\alpha \iff P(e^{L_\mu} \le e^\mu \le e^{U_\mu}) = 1-\alpha$. Assim, a fórmula geral é: $$\text{IC}[e^\mu;\; 1-\alpha] = \left[\exp\!\left(\bar{W} - t_{n-1;\,\alpha/2}\frac{S_W}{\sqrt{n}}\right);\;\; \exp\!\left(\bar{W} + t_{n-1;\,\alpha/2}\frac{S_W}{\sqrt{n}}\right)\right].$$ Com os dados do item (i) a $90\%$: $[e^{0{,}3018};\; e^{1{,}3730}] = [1{,}3524;\; 3{,}9472]$.`,
                    r`<strong>Passo 2 (Alternativa assintótica via Método Delta):</strong> $\tau'(\mu) = e^\mu$, logo $\widehat{\text{Var}}_{\text{ass}}(e^{\hat{\mu}}) = (e^{\hat{\mu}})^2\frac{\hat{\sigma}^2}{n}$. Para os dados ($e^{\hat{\mu}} = 2{,}3104$, $EP_{\Delta} = 2{,}3104\sqrt{0{,}2525/5} = 0{,}5192$), a $90\%$ ($z=1{,}6449$) resultaria em $2{,}3104 \pm 1{,}6449(0{,}5192) = [1{,}4564;\; 3{,}1644]$.`
                  ],
                  pitfalls: r`O método exato $[e^{L_\mu};\; e^{U_\mu}]$ é superior para $n$ pequeno e nunca gera limite inferior negativo (o Método Delta pode gerar extremos negativos se $\text{EP}$ for alto).`,
                  shortcut: r`Função monótona crescente $\tau(\mu) = e^\mu \implies$ basta aplicar $e^{(\cdot)}$ nos dois extremos do IC de $\mu$!`
                }
              },
              {
                id: 'c3_q1_l',
                label: 'Item (l)',
                prompt: r`Explique a diferença entre os testes de hipóteses da razão de verossimilhanças, de Wald e escore.`,
                theoryIds: ['triade_testes'],
                finalAnswer: r`TRV compara alturas da log-verossimilhança $2[\ell(\hat{\theta})-\ell(\tilde{\theta}_0)]$ (invariante); Wald mede distância padronizada em $\hat{\theta}$ (não invariante a reparametrizações não lineares); Escore usa só a inclinação $U(\theta_0)$ sob $H_0$ (não precisa estimar $\hat{\theta}$ irrestrito).`,
                explanation: {
                  idea: r`Todos os três testes convergem para $\chi^2_p$ sob $H_0$ quando $n\to\infty$, mas usam quantidades geométricas diferentes na curva $\ell(\theta)$.`,
                  steps: [
                    r`<strong>Passo 1 (Teste da Razão de Verossimilhanças — TRV):</strong> $D = 2[\ell(\hat{\theta}) - \ell(\tilde{\theta}_0)]$. Compara o máximo irrestrito com o máximo sob $H_0$ (queda vertical em $\ell$). <strong>Vantagem:</strong> é invariante a reparametrizações e acompanha a assimetria de $\ell$. <strong>Desvantagem:</strong> exige calcular $\hat{\theta}$ e $\tilde{\theta}_0$.`,
                    r`<strong>Passo 2 (Teste de Wald):</strong> $W = (\hat{\theta} - \theta_0)^T I_n(\hat{\theta})(\hat{\theta} - \theta_0)$ (ou no caso escalar, $(\hat{\theta}-\theta_0)^2 I_n(\hat{\theta})$). Mede a distância horizontal ponderada pela curvatura em $\hat{\theta}$. <strong>Desvantagem:</strong> exige $\hat{\theta}$ e <em>não é invariante</em> a reparametrizações não-lineares.`,
                    r`<strong>Passo 3 (Teste Escore de Rao):</strong> $S = U(\tilde{\theta}_0)^T I_n^{-1}(\tilde{\theta}_0) U(\tilde{\theta}_0)$. Mede a inclinação da curva avaliada apenas sob $H_0$. <strong>Vantagem:</strong> não exige encontrar o EMV irrestrito $\hat{\theta}$, sendo muito útil quando $\hat{\theta}$ não tem forma fechada.`
                  ],
                  pitfalls: r`Não afirmar que os três dão sempre o mesmo valor numérico! Eles são equivalentes apenas <em>assintoticamente</em> ($n\to\infty$); em amostras finitas, diferem (em modelos lineares/normais vale $S \le D_{\text{TRV}} \le W$).`,
                  shortcut: r`<strong>TRV:</strong> queda vertical (invariante) | <strong>Wald:</strong> distância em $\hat{\theta}$ (não invariante) | <strong>Escore:</strong> inclinação em $\theta_0$ (dispensa $\hat{\theta}$).`
                },
                svg: svgTriade
              }
            ]
          }
        ]
      },
      {
        id: 'cad4',
        shortTitle: 'Caderno 4 · Revisão Normal & Pareto',
        title: 'Caderno 4 · Revisão: Normal N(μ, σ²), Verossimilhança, Testes & Pareto',
        subtitle: 'Propriedades do EMV, estudo completo na Normal N(μ, σ²) com dados (n=10), intervalo de verossimilhança, comparação de testes e Pareto(θ, α).',
        questions: [
          {
            id: 'c4_q1',
            number: 'Questão 1',
            title: 'Condições de Regularidade e Propriedades Ótimas do EMV',
            statement: r`<p>Explique quais as condições necessárias e quais as propriedades ótimas que você pode atribuir ao estimador de máxima verossimilhança.</p>`,
            items: [
              {
                id: 'c4_q1_main',
                label: 'Resolução completa',
                prompt: r`Condições de regularidade e lista das propriedades ótimas do EMV.`,
                theoryIds: ['emv_otimas'],
                finalAnswer: r`Condições: suporte independente de $\theta$, identificabilidade, $\theta_0$ interior, derivabilidade até 3ª ordem, troca de $\int$ e $\partial$, $0 < I(\theta) < \infty$. Propriedades: consistência, normalidade e eficiência assintóticas (LICR), invariância e função de estatística suficiente.`,
                explanation: {
                  idea: r`Separe claramente (1) o que o modelo precisa satisfazer (condições de regularidade) e (2) o que o EMV ganha com isso (propriedades ótimas).`,
                  steps: [
                    r`<strong>Passo 1 (Condições necessárias — Regularidade):</strong> (a) Amostra iid de $f(y;\theta)$ com suporte que <em>não depende</em> de $\theta$; (b) Identificabilidade ($\theta_1 \neq \theta_2 \implies f(y;\theta_1) \neq f(y;\theta_2)$); (c) O verdadeiro $\theta_0$ é ponto interior de $\Theta$; (d) $\ell(\theta)$ possui derivadas contínuas até a 3ª ordem em torno de $\theta_0$; (e) Pode-se derivar sob o sinal da integral ($E[U(\theta)]=0$ e $I(\theta) = -E[\ell_1''(\theta)] = \text{Var}(U_1)$); (f) $0 < I(\theta) < \infty$.`,
                    r`<strong>Passo 2 (Propriedades ótimas do EMV):</strong> <ul><li><strong>Consistência:</strong> $\hat{\theta}_n \stackrel{P}{\to} \theta_0$.</li><li><strong>Normalidade Assintótica:</strong> $\sqrt{n}(\hat{\theta}_n - \theta_0) \stackrel{D}{\to} N(0, I(\theta_0)^{-1})$.</li><li><strong>Eficiência Assintótica:</strong> atinge o Limite Inferior de Cramér-Rao quando $n \to \infty$ (menor variância assintótica possível entre estimadores regulares).</li><li><strong>Invariância:</strong> para qualquer função $g$, o EMV de $g(\theta)$ é $g(\hat{\theta})$.</li><li><strong>Suficiência:</strong> se existe estatística suficiente $T(\mathbf{Y})$, o EMV é função de $T(\mathbf{Y})$.</li></ul>`
                  ],
                  pitfalls: r`Não citar "não-viesamento em amostra finita" como propriedade geral do EMV — muitos EMVs são viciados em $n$ finito (ex.: $\hat{\sigma}^2$ na Normal).`,
                  shortcut: r`Condições = suporte fixo + interior + derivadas + troca $\partial/\int$ + $0 < I(\theta) < \infty$. Propriedades = Consistente + Normal Assintótico + Eficiente (LICR) + Invariante + Suficiente.`
                }
              }
            ]
          },
          {
            id: 'c4_q2',
            number: 'Questão 2',
            title: 'Estudo Completo na Normal N(μ, σ²) + Amostra de 10 Alturas',
            statement: r`<p>Seja $Y_1, \dots, Y_n$ uma amostra aleatória de tamanho $n$ da variável aleatória $Y \sim N(\mu, \sigma^2)$, com densidade: $$f(y; \mu, \sigma^2) = \frac{1}{\sqrt{2\pi\sigma^2}}\exp\left\{-\frac{1}{2\sigma^2}(y - \mu)^2\right\}, \quad y \in \mathbb{R},\; \mu \in \mathbb{R},\; \sigma^2 > 0.$$</p>`,
            items: [
              {
                id: 'c4_q2_a',
                label: 'Item (a)',
                prompt: r`Escreva a função de verossimilhança e a função de log-verossimilhança.`,
                theoryIds: ['verossimilhanca_emv'],
                finalAnswer: r`$L(\mu,\sigma^2) = (2\pi\sigma^2)^{-n/2}\exp\left\{-\frac{1}{2\sigma^2}\sum_{i=1}^n (y_i - \mu)^2\right\}$ e $\ell(\mu,\sigma^2) = -\frac{n}{2}\ln(2\pi) - \frac{n}{2}\ln(\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n (y_i - \mu)^2$.`,
                explanation: {
                  idea: r`Multiplique as $n$ densidades Normais e aplique o logaritmo natural.`,
                  steps: [
                    r`<strong>Passo 1 (Verossimilhança $L$):</strong> $$L(\mu, \sigma^2; \mathbf{y}) = \prod_{i=1}^n \frac{1}{\sqrt{2\pi\sigma^2}}\exp\left\{-\frac{(y_i - \mu)^2}{2\sigma^2}\right\} = (2\pi\sigma^2)^{-n/2}\exp\left\{-\frac{1}{2\sigma^2}\sum_{i=1}^n (y_i - \mu)^2\right\}.$$`,
                    r`<strong>Passo 2 (Log-verossimilhança $\ell$):</strong> $$\ell(\mu, \sigma^2) = -\frac{n}{2}\ln(2\pi) - \frac{n}{2}\ln(\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n (y_i - \mu)^2.$$`
                  ],
                  pitfalls: r`Cuidado com o sinal negativo em $-\frac{n}{2}\ln(\sigma^2)$ (ou $-n\ln\sigma$) e com o fator $\frac{1}{2}$ no expoente.`,
                  shortcut: r`Trate $v = \sigma^2$ como parâmetro único para simplificar os próximos itens.`
                }
              },
              {
                id: 'c4_q2_b',
                label: 'Item (b)',
                prompt: r`Encontre os estimadores de máxima verossimilhança para $\mu$ e $\sigma^2$.`,
                theoryIds: ['verossimilhanca_emv'],
                finalAnswer: r`$\hat{\mu} = \bar{Y} = \frac{1}{n}\sum_{i=1}^n Y_i$ e $\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (Y_i - \bar{Y})^2$.`,
                explanation: {
                  idea: r`Iguale a zero as derivadas parciais em relação a $\mu$ e $v = \sigma^2$.`,
                  steps: [
                    r`<strong>Passo 1 (Derivar em $\mu$):</strong> $\frac{\partial \ell}{\partial \mu} = \frac{1}{\sigma^2}\sum_{i=1}^n (y_i - \mu) = 0 \implies \hat{\mu} = \bar{Y}$.`,
                    r`<strong>Passo 2 (Derivar em $v = \sigma^2$):</strong> $\frac{\partial \ell}{\partial v} = -\frac{n}{2v} + \frac{1}{2v^2}\sum_{i=1}^n (y_i - \mu)^2 = 0$. Substituindo $\mu = \bar{Y}$ e isolando $v$: $\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (Y_i - \bar{Y})^2$.`
                  ],
                  pitfalls: r`O EMV da variância divide por $n$ (não por $n-1$!).`,
                  shortcut: r`$\hat{\mu} = \bar{Y}$ e $\hat{\sigma}^2 = \frac{1}{n}\sum (Y_i - \bar{Y})^2$.`
                }
              },
              {
                id: 'c4_q2_c',
                label: 'Item (c)',
                prompt: r`Use um resultado importante do curso para calcular a $E(Y)$.`,
                theoryIds: ['escore_fisher'],
                finalAnswer: r`Usando $E[U_\mu(\mu, \sigma^2)] = 0$, obtemos $E[Y] = \mu$.`,
                explanation: {
                  idea: r`Aplicamos a propriedade fundamental de que o valor esperado da função escore vale zero: $E\left[\frac{\partial \ell_1}{\partial \mu}\right] = 0$.`,
                  steps: [
                    r`<strong>Passo 1 (Escore de 1 observação):</strong> $U_\mu(\mu, \sigma^2) = \frac{\partial \ell_1}{\partial \mu} = \frac{Y - \mu}{\sigma^2}$.`,
                    r`<strong>Passo 2 (Usar $E[U_\mu] = 0$):</strong> $E\left[\frac{Y - \mu}{\sigma^2}\right] = 0 \implies \frac{E[Y] - \mu}{\sigma^2} = 0 \implies E[Y] = \mu$.`
                  ],
                  pitfalls: r`Não tentar resolver a integral gaussiana $\int y f(y)\,dy$ quando o enunciado pede "use um resultado importante do curso".`,
                  shortcut: r`$E[(Y-\mu)/\sigma^2] = 0 \implies E[Y] = \mu$ em 1 linha.`
                }
              },
              {
                id: 'c4_q2_d',
                label: 'Item (d)',
                prompt: r`Encontre a matriz de informação observada e a matriz de informação esperada.`,
                theoryIds: ['escore_fisher'],
                finalAnswer: r`$J(\mu,\sigma^2) = \begin{pmatrix} \frac{n}{\sigma^2} & \frac{\sum(y_i - \mu)}{(\sigma^2)^2} \\ \frac{\sum(y_i - \mu)}{(\sigma^2)^2} & -\frac{n}{2(\sigma^2)^2} + \frac{\sum(y_i - \mu)^2}{(\sigma^2)^3} \end{pmatrix}$ e $I_n(\mu,\sigma^2) = \begin{pmatrix} \frac{n}{\sigma^2} & 0 \\ 0 & \frac{n}{2\sigma^4} \end{pmatrix}$.`,
                explanation: {
                  idea: r`Calculamos $-\nabla^2 \ell(\mu, \sigma^2)$ para a matriz observada $J$ e aplicamos $E[\cdot]$ usando $E[Y_i - \mu]=0$ e $E[(Y_i-\mu)^2]=\sigma^2$ para a esperada $I_n$.`,
                  steps: [
                    r`<strong>Passo 1 (Matriz Observada $J = -\nabla^2 \ell$):</strong> Com $v = \sigma^2$: $-\frac{\partial^2 \ell}{\partial \mu^2} = \frac{n}{\sigma^2}$, $-\frac{\partial^2 \ell}{\partial \mu\partial v} = \frac{\sum(y_i-\mu)}{(\sigma^2)^2}$, $-\frac{\partial^2 \ell}{\partial v^2} = -\frac{n}{2(\sigma^2)^2} + \frac{\sum(y_i-\mu)^2}{(\sigma^2)^3}$.`,
                    r`<strong>Passo 2 (Matriz Esperada $I_n = E[J]$):</strong> Como $E[Y_i - \mu] = 0$ e $E[(Y_i - \mu)^2] = \sigma^2$: $$I_n(\mu, \sigma^2) = \begin{pmatrix} \frac{n}{\sigma^2} & 0 \\ 0 & -\frac{n}{2\sigma^4} + \frac{n\sigma^2}{\sigma^6} \end{pmatrix} = \begin{pmatrix} \frac{n}{\sigma^2} & 0 \\ 0 & \frac{n}{2\sigma^4} \end{pmatrix}.$$`
                  ],
                  pitfalls: r`Não esquecer o sinal negativo de $J = -\nabla^2 \ell$.`,
                  shortcut: r`$I_n(\mu, \sigma^2) = \text{diag}\left(\frac{n}{\sigma^2},\; \frac{n}{2\sigma^4}\right)$.`
                }
              },
              {
                id: 'c4_q2_e',
                label: 'Item (e)',
                prompt: r`Os parâmetros $\mu$ e $\sigma^2$ são ortogonais? Justifique.`,
                theoryIds: ['ortogonalidade'],
                finalAnswer: r`Sim, porque o termo fora da diagonal da Informação Esperada é $I_{\mu,\sigma^2} = 0$.`,
                explanation: {
                  idea: r`Verificamos o elemento fora da diagonal na matriz $I_n(\mu, \sigma^2)$.`,
                  steps: [
                    r`<strong>Passo 1 (Critério):</strong> $\mu$ e $\sigma^2$ são ortogonais se $I_{\mu,\sigma^2} = -E\left[\frac{\partial^2 \ell}{\partial \mu \partial(\sigma^2)}\right] = 0$.`,
                    r`<strong>Passo 2 (Conclusão):</strong> Pelo item (d), $I_{\mu,\sigma^2} = 0$. Logo, $\mu$ e $\sigma^2$ são ortogonais (portanto $\hat{\mu}$ e $\hat{\sigma}^2$ são assintoticamente independentes — na Normal, até exatamente independentes).`
                  ],
                  pitfalls: r`A ortogonalidade é verificada em $I_n$ (esperada), não apenas em $J(\hat{\mu},\hat{\sigma}^2)$.`,
                  shortcut: r`$I_{\mu,\sigma^2} = 0 \implies$ ortogonais!`
                }
              },
              {
                id: 'c4_q2_f',
                label: 'Item (f)',
                prompt: r`Verifique se os estimadores encontrados em (b) são não-viesados e consistentes.`,
                theoryIds: ['vies_consistencia_eqm'],
                finalAnswer: r`$\hat{\mu} = \bar{Y}$ é não-viesado e consistente. $\hat{\sigma}^2$ é viciado ($E[\hat{\sigma}^2] = \frac{n-1}{n}\sigma^2$), mas assintoticamente não-viesado e consistente.`,
                explanation: {
                  idea: r`Calculamos esperança e variância/EQM exatos de $\bar{Y}$ e de $\hat{\sigma}^2 = \frac{n-1}{n}S^2$ (usando $\frac{n\hat{\sigma}^2}{\sigma^2} \sim \chi^2_{n-1}$).`,
                  steps: [
                    r`<strong>Passo 1 (Para $\hat{\mu} = \bar{Y}$):</strong> $E[\bar{Y}] = \mu \implies$ <strong>não-viesado</strong>. Como $\text{EQM}(\bar{Y}) = \text{Var}(\bar{Y}) = \frac{\sigma^2}{n} \xrightarrow{n\to\infty} 0$, $\bar{Y}$ é <strong>consistente</strong>.`,
                    r`<strong>Passo 2 (Para $\hat{\sigma}^2 = \frac{n-1}{n}S^2$):</strong> Como $\frac{n\hat{\sigma}^2}{\sigma^2} \sim \chi^2_{n-1}$ (média $n-1$, variância $2(n-1)$): $$E[\hat{\sigma}^2] = \frac{n-1}{n}\sigma^2 \neq \sigma^2 \quad (\text{viciado em } n \text{ finito, viés } = -\frac{\sigma^2}{n} \to 0).$$ Como $\text{Var}(\hat{\sigma}^2) = \frac{2(n-1)\sigma^4}{n^2} \to 0$ e o viés $\to 0$, temos $\text{EQM}(\hat{\sigma}^2) = \frac{2n-1}{n^2}\sigma^4 \xrightarrow{n\to\infty} 0$, logo $\hat{\sigma}^2$ é <strong>consistente</strong>.`
                  ],
                  pitfalls: r`Dizer que $\hat{\sigma}^2$ é não-viesado é erro clássico: ele subestima $\sigma^2$ pelo fator $(n-1)/n$, embora seja consistente.`,
                  shortcut: r`$\bar{Y}$: não-viesado e consistente | $\hat{\sigma}^2$: viciado ($\frac{n-1}{n}\sigma^2$), mas consistente ($\text{EQM} = O(1/n) \to 0$).`
                }
              },
              {
                id: 'c4_q2_g',
                label: 'Item (g)',
                prompt: r`Qual a distribuição assintótica dos estimadores encontrados em (b)?`,
                theoryIds: ['dist_assintotica_emv'],
                finalAnswer: r`$\begin{pmatrix}\hat{\mu} \\ \hat{\sigma}^2\end{pmatrix} \stackrel{\text{ass}}{\sim} N_2\!\left(\begin{pmatrix}\mu \\ \sigma^2\end{pmatrix},\; \begin{pmatrix}\frac{\sigma^2}{n} & 0 \\ 0 & \frac{2\sigma^4}{n}\end{pmatrix}\right)$ (marginalmente: $\hat{\mu} \approx N(\mu, \sigma^2/n)$ e $\hat{\sigma}^2 \approx N(\sigma^2, 2\sigma^4/n)$).`,
                explanation: {
                  idea: r`Invertemos a matriz $I_n(\mu, \sigma^2)$ do item (d) para obter a matriz de covariâncias assintótica.`,
                  steps: [
                    r`<strong>Passo 1 (Inverter $I_n$):</strong> Como $I_n(\mu, \sigma^2) = \text{diag}\left(\frac{n}{\sigma^2},\; \frac{n}{2\sigma^4}\right)$ e o modelo é regular: $$I_n^{-1}(\mu, \sigma^2) = \begin{pmatrix} \frac{\sigma^2}{n} & 0 \\ 0 & \frac{2\sigma^4}{n} \end{pmatrix}.$$`,
                    r`<strong>Passo 2 (Distribuição limite):</strong> $\hat{\mu} \stackrel{\text{ass}}{\sim} N\left(\mu,\; \frac{\sigma^2}{n}\right)$ e $\hat{\sigma}^2 \stackrel{\text{ass}}{\sim} N\left(\sigma^2,\; \frac{2\sigma^4}{n}\right)$, assintoticamente independentes.`
                  ],
                  pitfalls: r`Lembrar do fator $2$ no numerador de $\text{Var}_{\text{ass}}(\hat{\sigma}^2) = \frac{2\sigma^4}{n}$.`,
                  shortcut: r`$\hat{\mu} \approx N(\mu,\; \sigma^2/n)$ e $\hat{\sigma}^2 \approx N(\sigma^2,\; 2\sigma^4/n)$.`
                }
              },
              {
                id: 'c4_q2_h',
                label: 'Item (h)',
                prompt: r`Encontre um intervalo de confiança para cada um dos parâmetros.`,
                theoryIds: ['dist_assintotica_emv', 'ic_media_z_t', 'ic_variancia_chi2'],
                finalAnswer: r`Assintóticos (Wald, do item anterior): $\hat{\mu} \pm z_{\alpha/2}\sqrt{\frac{\hat{\sigma}^2}{n}}$ e $\hat{\sigma}^2 \pm z_{\alpha/2}\sqrt{\frac{2\hat{\sigma}^4}{n}}$. Exatos ($N(\mu,\sigma^2)$): $\bar{Y} \pm t_{n-1;\,\alpha/2}\frac{S}{\sqrt{n}}$ e $\left[\frac{(n-1)S^2}{\chi^2_{n-1;\,1-\alpha/2}};\; \frac{(n-1)S^2}{\chi^2_{n-1;\,\alpha/2}}\right]$.`,
                explanation: {
                  idea: r`Apresente tanto os ICs assintóticos de Wald (vindos diretamente do item (g)) quanto os ICs exatos da Normal ($t_{n-1}$ e $\chi^2_{n-1}$), recomendados quando $n$ é pequeno.`,
                  steps: [
                    r`<strong>Passo 1 (ICs Assintóticos de Wald — via item (g)):</strong> Substituindo $\sigma^2$ por $\hat{\sigma}^2$: $$\text{IC}_{\text{Wald}}[\mu;\; 1-\alpha] = \hat{\mu} \pm z_{\alpha/2}\sqrt{\frac{\hat{\sigma}^2}{n}}, \qquad \text{IC}_{\text{Wald}}[\sigma^2;\; 1-\alpha] = \hat{\sigma}^2 \pm z_{\alpha/2}\sqrt{\frac{2\hat{\sigma}^4}{n}}.$$`,
                    r`<strong>Passo 2 (ICs Exatos — válidos para qualquer $n$ na Normal):</strong> $$\text{IC}_{\text{exato}}[\mu;\; 1-\alpha] = \bar{Y} \pm t_{n-1;\,\alpha/2}\frac{S}{\sqrt{n}}, \qquad \text{IC}_{\text{exato}}[\sigma^2;\; 1-\alpha] = \left[\frac{(n-1)S^2}{\chi^2_{n-1;\,1-\alpha/2}};\; \frac{(n-1)S^2}{\chi^2_{n-1;\,\alpha/2}}\right].$$`
                  ],
                  pitfalls: r`Na prova, se o item (j) pedir "os intervalos encontrados acima", mostre ambos se $n$ for moderado ($n=10$), deixando claro qual usa a aproximação assintótica (g) e qual é o exato.`,
                  shortcut: r`Wald usa $z_{\alpha/2}$ com $\hat{\sigma}^2$; Exato usa $t_{n-1}$ e $\chi^2_{n-1}$ com $S^2$.`
                }
              },
              {
                id: 'c4_q2_i',
                label: 'Item (i)',
                prompt: r`Encontre um intervalo de confiança para $\tau(\mu) = e^\mu$.`,
                theoryIds: ['invariancia_delta'],
                finalAnswer: r`Exponenciando os extremos do IC de $\mu$: $[e^{L_\mu};\; e^{U_\mu}]$. Via Método Delta: $e^{\hat{\mu}} \pm z_{\alpha/2}\, e^{\hat{\mu}}\sqrt{\frac{\hat{\sigma}^2}{n}}$.`,
                explanation: {
                  idea: r`Como $e^\mu$ é estritamente crescente, aplicar $e^{(\cdot)}$ nos limites do IC de $\mu$ é exato; alternativamente, o Método Delta fornece o IC assintótico linearizado.`,
                  steps: [
                    r`<strong>Passo 1 (Por monotonicidade):</strong> Se $[L_\mu;\; U_\mu]$ é um $\text{IC}(1-\alpha)$ para $\mu$, então $[e^{L_\mu};\; e^{U_\mu}]$ é um $\text{IC}(1-\alpha)$ para $\tau(\mu) = e^\mu$.`,
                    r`<strong>Passo 2 (Por Método Delta assintótico):</strong> Com $\tau'(\mu) = e^\mu$, temos $\text{Var}_{\text{ass}}(e^{\hat{\mu}}) = (e^\mu)^2 \frac{\sigma^2}{n}$, gerando $e^{\hat{\mu}} \pm z_{\alpha/2}\, e^{\hat{\mu}}\sqrt{\frac{\hat{\sigma}^2}{n}}$.`
                  ],
                  pitfalls: r`Não usar Método Delta para $e^\mu$ se $\mu \approx 171$ em centímetros sem cuidado numérico — exponenciar $[L_\mu, U_\mu]$ sempre mantém o sinal positivo e a cobertura exata!`,
                  shortcut: r`$\tau(\mu)=e^\mu$ crescente $\implies [e^{L_\mu};\; e^{U_\mu}]$ direto.`
                }
              },
              {
                id: 'c4_q2_j',
                label: 'Item (j)',
                prompt: r`Considere que uma amostra aleatória de $10$ alturas de uma população de estudantes foi coletada, resultando em $\mathbf{y} = (168, 175, 162, 180, 171, 177, 165, 173, 169, 174)$. Obtenha os intervalos encontrados anteriormente, com $95\%$ de confiança, e interprete os resultados.`,
                theoryIds: ['dist_assintotica_emv', 'ic_media_z_t', 'ic_variancia_chi2', 'ic_interpretacao'],
                finalAnswer: r`$\hat{\mu} = 171{,}4\text{ cm}$, $\hat{\sigma}^2 = 27{,}44$, $s^2 = 30{,}49$. Assintóticos $95\%$ (Wald): $\mu \in [168{,}15;\; 174{,}65]\text{ cm}$ e $\sigma^2 \in [3{,}39;\; 51{,}49]\text{ cm}^2$. Exatos $95\%$: $\mu \in [167{,}45;\; 175{,}35]\text{ cm}$ e $\sigma^2 \in [14{,}42;\; 101{,}61]\text{ cm}^2$.`,
                explanation: {
                  idea: r`Calculamos primeiro $\bar{y}$, $SQ$, $\hat{\sigma}^2$ e $s^2$ da amostra de $n=10$ alturas e aplicamos os quantis de $95\%$ ($z = 1{,}96$, $t_9 = 2{,}2622$, $\chi^2_9 = 2{,}7004$ e $19{,}0228$).`,
                  steps: [
                    r`<strong>Passo 1 (Estatísticas amostrais para $n = 10$):</strong> $\sum_{i=1}^{10} y_i = 1714 \implies \hat{\mu} = \bar{y} = 171{,}4\text{ cm}$. Soma de quadrados: $SQ = \sum_{i=1}^{10}(y_i - 171{,}4)^2 = 274{,}4$, logo $\hat{\sigma}^2 = \frac{274{,}4}{10} = 27{,}44\text{ cm}^2$, $s^2 = \frac{274{,}4}{9} = 30{,}4889\text{ cm}^2$ e $s = 5{,}5217\text{ cm}$.`,
                    r`<strong>Passo 2 (ICs 95% Assintóticos de Wald — vindos de (g)/(h)):</strong> <ul><li><strong>Para $\mu$:</strong> $EP = \sqrt{27{,}44/10} = 1{,}6565 \implies 171{,}4 \pm 1{,}96(1{,}6565) = [168{,}15;\; 174{,}65]\text{ cm}$.</li><li><strong>Para $\sigma^2$:</strong> $EP = \sqrt{2(27{,}44)^2/10} = 12{,}2715 \implies 27{,}44 \pm 1{,}96(12{,}2715) = [3{,}39;\; 51{,}49]\text{ cm}^2$.</li></ul>`,
                    r`<strong>Passo 3 (ICs 95% Exatos e Interpretação):</strong> Usando $t_{9;\,0{,}025}=2{,}2622$: $171{,}4 \pm 2{,}2622(5{,}5217/\sqrt{10}) = [167{,}45;\; 175{,}35]\text{ cm}$. Para $\sigma^2$ com $\chi^2_{9;\,0{,}025}=2{,}7004$ e $\chi^2_{9;\,0{,}975}=19{,}0228$: $\left[\frac{274{,}4}{19{,}0228};\; \frac{274{,}4}{2{,}7004}\right] = [14{,}42;\; 101{,}61]\text{ cm}^2$. <strong>Interpretação:</strong> Temos $95\%$ de confiança de que a altura média populacional e a variância populacional estejam contidas nos respectivos intervalos construídos.`
                  ],
                  pitfalls: r`Note como $n=10$ é pequeno: o IC exato de $\sigma^2$ ($[14{,}42;\; 101{,}61]$) é bem assimétrico à direita em comparação com o de Wald ($[3{,}39;\; 51{,}49]$).`,
                  shortcut: r`$\sum y = 1714 \implies \bar{y}=171{,}4$; $SQ = 274{,}4 \implies \hat{\sigma}^2=27{,}44$ e $s^2=30{,}49$.`
                }
              },
              {
                id: 'c4_q2_k',
                label: 'Item (k)',
                prompt: r`Considere os mesmos dados do item anterior e teste a hipótese de que a altura média dos estudantes é $165\text{ cm}$ ao nível de $5\%$ de significância. Qual é a sua conclusão? Utilize o teste da razão de verossimilhanças.`,
                theoryIds: ['triade_testes'],
                finalAnswer: r`$\hat{\sigma}_0^2 = 68{,}40$, $D_{\text{TRV}} = 10\ln\left(\frac{68{,}40}{27{,}44}\right) = 9{,}1337 > \chi^2_{1;\,0{,}95} = 3{,}8415$ ($p = 0{,}0025$). Rejeitamos $H_0: \mu = 165\text{ cm}$!`,
                explanation: {
                  idea: r`Para o TRV de $H_0: \mu = \mu_0$ com $\sigma^2$ desconhecida, primeiro achamos o EMV restrito $\hat{\sigma}_0^2 = \frac{1}{n}\sum (y_i - \mu_0)^2$, depois calculamos $D = n\ln(\hat{\sigma}_0^2 / \hat{\sigma}^2)$.`,
                  steps: [
                    r`<strong>Passo 1 (Hipóteses e EMV restrito sob $H_0: \mu = 165$):</strong> Sob $H_0: \mu = 165$ (contra $H_1: \mu \neq 165$), o EMV restrito da variância é: $$\hat{\sigma}_0^2 = \frac{1}{10}\sum_{i=1}^{10} (y_i - 165)^2 = \frac{684{,}0}{10} = 68{,}40.$$ (Ou usando $\sum(y_i-165)^2 = SQ + n(\bar{y}-165)^2 = 274{,}4 + 10(6{,}4)^2 = 684{,}0$.)`,
                    r`<strong>Passo 2 (Estatística do TRV):</strong> Substituindo $(\hat{\mu}, \hat{\sigma}^2)$ e $(165, \hat{\sigma}_0^2)$ em $\ell$, os termos quadráticos igualam $-n/2$ e cancelam: $$D_{\text{TRV}} = 2[\ell(\hat{\mu}, \hat{\sigma}^2) - \ell(165, \hat{\sigma}_0^2)] = n\ln\left(\frac{\hat{\sigma}_0^2}{\hat{\sigma}^2}\right) = 10\ln\left(\frac{68{,}40}{27{,}44}\right) = 9{,}1337.$$`,
                    r`<strong>Passo 3 (Decisão a $\alpha = 5\%$):</strong> Sob $H_0$, $D_{\text{TRV}} \stackrel{\text{ass}}{\sim} \chi^2_1$, cujo valor crítico a $5\%$ é $\chi^2_{1;\,0{,}95} = 3{,}8415$. Como $9{,}1337 > 3{,}8415$ ($p = 0{,}0025 < 0{,}05$), <strong>rejeitamos $H_0$</strong>: há evidência estatística de que a altura média dos estudantes difere de $165\text{ cm}$.`
                  ],
                  pitfalls: r`Erro clássico: usar $\hat{\sigma}^2 = 27{,}44$ em $\ell(165, \sigma^2)$ em vez do EMV restrito $\hat{\sigma}_0^2 = 68{,}40$!`,
                  shortcut: r`Na Normal com $H_0: \mu = \mu_0$, $\sum(y_i-\mu_0)^2 = SQ + n(\bar{y}-\mu_0)^2$ e $D = n\ln(\hat{\sigma}_0^2 / \hat{\sigma}^2)$ sempre!`
                }
              },
              {
                id: 'c4_q2_l',
                label: 'Item (l)',
                prompt: r`Considere testar a hipótese de que a altura média dos estudantes é $165\text{ cm}$, utilizando os testes escore e Wald. Para ambos os testes, qual a conclusão baseada no valor-$p$?`,
                theoryIds: ['triade_testes'],
                finalAnswer: r`Escore: $S = 5{,}9883$ ($p = 0{,}0144 < 0{,}05$) $\implies$ rejeita $H_0$. Wald: $W = 14{,}9271$ ($p = 0{,}00011 < 0{,}05$) $\implies$ rejeita $H_0$.`,
                explanation: {
                  idea: r`Como $\mu$ e $\sigma^2$ são ortogonais ($I_{\mu,\sigma^2} = 0$), tanto o teste Escore quanto o de Wald ficam unidimensionais: o Escore avalia $U_\mu$ e $I_{\mu\mu}$ em $(165, \hat{\sigma}_0^2)$, enquanto o Wald avalia em $(\hat{\mu}, \hat{\sigma}^2)$.`,
                  steps: [
                    r`<strong>Passo 1 (Teste Escore de Rao — avaliado em $(165, \hat{\sigma}_0^2 = 68{,}40)$):</strong> $U_\mu(165, 68{,}40) = \frac{10(171{,}4 - 165)}{68{,}40} = \frac{64}{68{,}40}$ e $I_{\mu\mu}(165, 68{,}40) = \frac{10}{68{,}40}$. Logo: $$S = \frac{[U_\mu]^2}{I_{\mu\mu}} = \frac{n(\bar{y} - 165)^2}{\hat{\sigma}_0^2} = \frac{10(6{,}4)^2}{68{,}40} = \frac{409{,}6}{68{,}40} = 5{,}9883 \implies p\text{-valor} = P(\chi^2_1 \ge 5{,}9883) = 0{,}0144.$$`,
                    r`<strong>Passo 2 (Teste de Wald — avaliado em $(\hat{\mu}, \hat{\sigma}^2 = 27{,}44)$):</strong> $$W = (\hat{\mu} - 165)^2 I_{\mu\mu}(\hat{\mu}, \hat{\sigma}^2) = \frac{n(\bar{y} - 165)^2}{\hat{\sigma}^2} = \frac{409{,}6}{27{,}44} = 14{,}9271 \implies p\text{-valor} = P(\chi^2_1 \ge 14{,}9271) = 0{,}00011.$$`,
                    r`<strong>Passo 3 (Conclusão baseada no valor-$p$):</strong> Ambos os testes apresentam $p\text{-valor} < \alpha = 0{,}05$ ($0{,}0144 < 0{,}05$ no Escore e $0{,}00011 < 0{,}05$ em Wald). Logo, <strong>rejeitamos $H_0$ em ambos</strong> (note que $S = 5{,}99 < D = 9{,}13 < W = 14{,}93$, como previsto pela teoria!).`
                  ],
                  pitfalls: r`No Escore, não use $\hat{\sigma}^2 = 27{,}44$ no denominador! O Escore avalia tudo sob $H_0$, usando $\hat{\sigma}_0^2 = 68{,}40$.`,
                  shortcut: r`Fórmulas prontas na Normal: $S = \frac{n(\bar{y}-\mu_0)^2}{\hat{\sigma}_0^2}$ e $W = \frac{n(\bar{y}-\mu_0)^2}{\hat{\sigma}^2}$, sempre com $S \le D \le W$!`
                }
              },
              {
                id: 'c4_q2_m',
                label: 'Item (m)',
                prompt: r`Considerando os mesmos dados, teste a hipótese de que a variância das alturas é superior a $15\text{ cm}^2$ ao nível de $5\%$ de significância.`,
                theoryIds: ['teste_variancia_chi2', 'ic_variancia_chi2'],
                finalAnswer: r`Pelo teste exato $\chi^2_9$: $Q = \frac{274{,}4}{15} = 18{,}2933 > \chi^2_{9;\,0{,}95} = 16{,}9190$ ($p = 0{,}0319 < 0{,}05$). Rejeitamos $H_0$ — há evidência de que $\sigma^2 > 15\text{ cm}^2$.`,
                explanation: {
                  idea: r`Como os dados são Normais e $n=10$ é pequeno, o teste exato $\chi^2_{n-1}$ é o método adequado para $H_0: \sigma^2 \le 15$ vs $H_1: \sigma^2 > 15$.`,
                  steps: [
                    r`<strong>Passo 1 (Hipóteses):</strong> $H_0: \sigma^2 \le 15$ versus $H_1: \sigma^2 > 15$ (teste unilateral à direita com $\alpha = 0{,}05$).`,
                    r`<strong>Passo 2 (Estatística de teste exata $\chi^2_9$):</strong> Sob $\sigma^2 = 15$, $Q = \frac{(n-1)S^2}{15} = \frac{SQ}{15} \sim \chi^2_9$. Calculando com $SQ = 274{,}4$: $$Q = \frac{274{,}4}{15} = 18{,}2933.$$`,
                    r`<strong>Passo 3 (Decisão a 5%):</strong> O valor crítico na cauda superior é $\chi^2_{9;\,0{,}95} = 16{,}9190$. Como $Q = 18{,}2933 > 16{,}9190$ ($p = 0{,}0319 < 0{,}05$), <strong>rejeitamos $H_0$</strong> e concluímos que há evidência estatística de que a variância das alturas é superior a $15\text{ cm}^2$. <em>(Obs.: uma aproximação assintótica de Wald com $n=10$ perderia poder por ignorar a assimetria da $\chi^2_9$.)</em>`
                  ],
                  pitfalls: r`É um teste <strong>unilateral à direita</strong> ($\alpha = 0{,}05$ inteiro na cauda superior: $\chi^2_{9;\,0{,}95} = 16{,}919$, não $0{,}975$!).`,
                  shortcut: r`Numerador já está pronto do item (j): $(n-1)s^2 = 274{,}4 \implies Q = 274{,}4 / 15 = 18{,}29 > 16{,}92 \implies$ rejeita!`
                }
              }
            ]
          },
          {
            id: 'c4_q3',
            number: 'Questão 3',
            title: 'O que Significa um Intervalo de Verossimilhança',
            statement: r`<p>Explique o que significa um intervalo de verossimilhança.</p>`,
            items: [
              {
                id: 'c4_q3_main',
                label: 'Resolução completa',
                prompt: r`Definição, interpretação e vantagens do intervalo de verossimilhança (Deviance).`,
                theoryIds: ['intervalo_verossimilhanca'],
                finalAnswer: r`Conjunto dos valores de $\theta$ cuja verossimilhança relativa $L(\theta)/L(\hat{\theta}) \ge c$ (ou $2[\ell(\hat{\theta})-\ell(\theta)] \le \chi^2_{1;\,1-\alpha}$), respeitando assimetrias e fronteiras do espaço paramétrico.`,
                explanation: {
                  idea: r`Em vez de somar e subtrair um erro padrão simétrico ($\hat{\theta} \pm z\cdot EP$), cortamos horizontalmente a curva de log-verossimilhança a uma profundidade dada pelo quantil da $\chi^2_1$.`,
                  steps: [
                    r`<strong>Passo 1 (Definição formal):</strong> Um intervalo de verossimilhança para $\theta$ é o conjunto de todos os valores $\theta \in \Theta$ que não são "muito menos plausíveis" que o EMV $\hat{\theta}$ à luz dos dados observados: $$\left\{\theta \in \Theta : \frac{L(\theta)}{L(\hat{\theta})} \ge c\right\} \quad \Longleftrightarrow \quad \left\{\theta \in \Theta : D(\theta) = 2\big[\ell(\hat{\theta}) - \ell(\theta)\big] \le \chi^2_{1;\, 1-\alpha}\right\},$$ onde $c = \exp\left(-\frac{1}{2}\chi^2_{1;\,1-\alpha}\right)$ (ex.: a $95\%$, $\chi^2_{1;\,0{,}95} = 3{,}8415 \implies c \approx 0{,}1465$).`,
                    r`<strong>Passo 2 (Interpretação e vantagens):</strong> Por dualidade com o TRV, o intervalo reúne exatamente os valores $\theta_0$ que <em>não seriam rejeitados</em> pelo TRV ao nível $\alpha$. Diferente do IC de Wald, ele acompanha a assimetria real da curva $\ell(\theta)$, é invariante a reparametrizações e nunca sai do espaço paramétrico (ex.: $\sigma^2 > 0$).`
                  ],
                  pitfalls: r`Lembrar que ele nem sempre é simétrico em torno de $\hat{\theta}$ — e essa assimetria é justamente sua principal virtude em amostras pequenas/moderadas.`,
                  shortcut: r`Corte horizontal em $\ell(\theta)$: $\ell(\theta) \ge \ell(\hat{\theta}) - \frac{1}{2}\chi^2_{1;\,1-\alpha}$ = todos os $\theta$ não rejeitados pelo TRV!`
                }
              }
            ]
          },
          {
            id: 'c4_q4',
            number: 'Questão 4',
            title: 'Diferença Entre TRV, Wald e Escore (com Gráfico)',
            statement: r`<p>Explique a diferença entre os testes de hipóteses vistos no curso. (Você pode utilizar um gráfico para auxiliar na explicação).</p>`,
            items: [
              {
                id: 'c4_q4_main',
                label: 'Resolução completa',
                prompt: r`Comparação geométrica, computacional e de invariância entre TRV, Wald e Escore.`,
                theoryIds: ['triade_testes'],
                finalAnswer: r`TRV mede a diferença vertical $2[\ell(\hat{\theta})-\ell(\tilde{\theta}_0)]$; Wald mede a distância horizontal ponderada pela curvatura em $\hat{\theta}$; Escore mede a inclinação da tangente $U(\tilde{\theta}_0)$ em $\theta_0$.`,
                explanation: {
                  idea: r`Use a curva côncava $\ell(\theta)$ com máximo em $\hat{\theta}$ e ponto hipotético $\theta_0$ para ilustrar visualmente os três testes.`,
                  steps: [
                    r`<strong>Passo 1 (Interpretação geométrica no gráfico de $\ell(\theta)$):</strong> <ul><li><strong>TRV (vertical):</strong> mede a queda de altura entre o pico $\ell(\hat{\theta})$ e o ponto sob $H_0$, $\ell(\tilde{\theta}_0)$, multiplicada por $2$.</li><li><strong>Wald (horizontal em $\hat{\theta}$):</strong> aproxima $\ell(\theta)$ por uma parábola em $\hat{\theta}$ e mede a distância $(\hat{\theta} - \theta_0)^2$ ponderada pela curvatura $I_n(\hat{\theta})$.</li><li><strong>Escore (inclinação em $\theta_0$):</strong> mede quão inclinada está a reta tangente a $\ell(\theta)$ em $\theta_0$ ($U(\theta_0) = \ell'(\theta_0)$), padronizada por $I_n^{-1}(\theta_0)$.</li></ul>`,
                    r`<strong>Passo 2 (Comparação prática):</strong> Os três têm a mesma distribuição assintótica $\chi^2_p$ sob $H_0$, mas: o <strong>Escore</strong> não exige calcular $\hat{\theta}$ irrestrito; o <strong>TRV</strong> é invariante a reparametrizações e costuma ter melhor desempenho em amostras moderadas; e o <strong>Wald</strong> é o mais simples quando já temos $\hat{\theta}$ e seu erro padrão, porém não é invariante a transformações não-lineares.`
                  ],
                  pitfalls: r`Ao desenhar o gráfico na prova, marque claramente os três elementos: queda vertical (TRV), distância na base (Wald) e reta tangente em $\theta_0$ (Escore).`,
                  shortcut: r`TRV = altura | Wald = largura na base | Escore = inclinação da tangente em $\theta_0$.`
                },
                svg: svgTriade
              }
            ]
          },
          {
            id: 'c4_q5',
            number: 'Questão 5 (Extra)',
            title: 'EMVs na Pareto(θ, α) — Caso Misto (Fronteira + Regular)',
            statement: r`<p>Seja $Y_1, \dots, Y_n$ uma amostra aleatória de $Y \sim \text{Pareto}(\theta, \alpha)$, com função densidade de probabilidade dada por: $$f(y; \theta, \alpha) = \frac{\alpha \theta^\alpha}{y^{\alpha + 1}}, \quad \theta \le y < \infty,\; \theta > 0,\; \alpha > 0.$$ Encontre os estimadores de máxima verossimilhança para $\theta$ e $\alpha$.</p>`,
            items: [
              {
                id: 'c4_q5_main',
                label: 'Resolução completa',
                prompt: r`Dedução conjunta de $\hat{\theta}$ (fronteira) e $\hat{\alpha}$ (derivada em perfil).`,
                theoryIds: ['caso_nao_regular', 'verossimilhanca_emv'],
                finalAnswer: r`$\hat{\theta} = Y_{(1)} = \min(Y_1, \dots, Y_n)$ e $\hat{\alpha} = \frac{n}{\sum_{i=1}^n \ln(Y_i / Y_{(1)})}$.`,
                explanation: {
                  idea: r`Como o suporte $\theta \le y < \infty$ depende de $\theta$ (mas não de $\alpha$), maximizamos primeiro em $\theta$ pela monotonicidade da indicadora ($\hat{\theta} = Y_{(1)}$) e, substituindo $\hat{\theta}$, derivamos a log-verossimilhança perfilada em relação a $\alpha$.`,
                  steps: [
                    r`<strong>Passo 1 (Escrever $L(\theta, \alpha)$ com indicadora):</strong> $$L(\theta, \alpha; \mathbf{y}) = \prod_{i=1}^n \frac{\alpha\theta^\alpha}{y_i^{\alpha+1}}\mathbb{I}_{[\theta, \infty)}(y_i) = \alpha^n \theta^{n\alpha} \left(\prod_{i=1}^n y_i^{-(\alpha+1)}\right) \mathbb{I}_{\{\theta \le y_{(1)}\}},$$ pois $y_i \ge \theta$ para todo $i \iff \theta \le \min_i y_i = y_{(1)}$.`,
                    r`<strong>Passo 2 (Maximizar em $\theta$ para qualquer $\alpha > 0$ fixo):</strong> Para $\theta \in (0, y_{(1)}]$, a função $\theta^{n\alpha}$ é estritamente crescente em $\theta$ (pois $n\alpha > 0$). Logo, para qualquer $\alpha$, o máximo ocorre na maior fronteira permitida: $$\hat{\theta} = Y_{(1)} = \min(Y_1, \dots, Y_n).$$`,
                    r`<strong>Passo 3 (Maximizar a log-verossimilhança perfilada em $\alpha$):</strong> Substituindo $\theta = Y_{(1)}$ e aplicando $\ln$: $$\ell(Y_{(1)}, \alpha) = n\ln\alpha + n\alpha\ln Y_{(1)} - (\alpha + 1)\sum_{i=1}^n \ln y_i.$$ Derivando em $\alpha$ e igualando a $0$: $$\frac{\partial \ell}{\partial \alpha} = \frac{n}{\alpha} + n\ln Y_{(1)} - \sum_{i=1}^n \ln y_i = 0 \implies \frac{n}{\alpha} = \sum_{i=1}^n \ln\left(\frac{y_i}{Y_{(1)}}\right) \implies \hat{\alpha} = \frac{n}{\sum_{i=1}^n \ln(Y_i / Y_{(1)})}.$$ Como $\frac{\partial^2 \ell}{\partial \alpha^2} = -\frac{n}{\alpha^2} < 0$, $\hat{\alpha}$ é ponto de máximo global.`
                  ],
                  pitfalls: r`Nunca tente derivar $L$ em relação a $\theta$! A restrição $\theta \le Y_{(1)}$ obriga a usar a indicadora; e lembre de substituir $\theta = Y_{(1)}$ antes de resolver para $\alpha$.`,
                  shortcut: r`Na Pareto($\theta, \alpha$): $\theta$ é piso do suporte ($\theta^{n\alpha}$ cresce $\implies \hat{\theta} = Y_{(1)}$); depois $W_i = \ln(Y_i/Y_{(1)}) \sim \text{Exp}(\alpha)$, logo $\hat{\alpha} = 1/\bar{W}$!`
                }
              }
            ]
          }
        ]
      }
    ]
  };
})();
