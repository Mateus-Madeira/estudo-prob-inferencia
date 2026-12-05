(function () {
  var r = String.raw;
  window.STAT_DATA = window.STAT_DATA || {};

  window.STAT_DATA.prob = {
    key: 'prob',
    code: 'CE308',
    title: 'Probabilidade 2',
    subtitle: 'Vetores Aleatórios, Estatísticas de Ordem, Condicional, Função Característica e Teoremas Limite',
    modules: [
      {
        id: 'p1',
        title: 'Vetores Aleatórios: FDC, Marginais e Suportes',
        listRef: 'Vetores Contínuos e Discretos',
        description: 'Domine a passagem entre FDC e densidade conjunta, limites de integração em regiões não-retangulares e verificação de independência.',
        visualizer: { type: 'region2d', preset: 'q2' },
        concepts: [
          {
            title: '1. FDC Conjunta, Marginais e Independência',
            body: r`<p>A <strong>Função de Distribuição Conjunta (FDC)</strong> é definida por $F(x,y) = P(X \le x, Y \le y)$. Para ser uma FDC válida, precisa satisfazer: (i) limites nos extremos ($0$ quando $x \to -\infty$ ou $y \to -\infty$, e $1$ quando $x,y \to +\infty$); (ii) continuidade à direita; e (iii) <strong>condição do retângulo não-negativo</strong>: $\Delta F = F(x_2,y_2) - F(x_2,y_1) - F(x_1,y_2) + F(x_1,y_1) \ge 0$.</p>
            <p>A partir da FDC, obtemos as <strong>marginais</strong> fazendo a outra variável ir para $+\infty$: $F_X(x) = \lim_{y\to+\infty} F(x,y)$ e $F_Y(y) = \lim_{x\to+\infty} F(x,y)$. A densidade conjunta (quando $F$ é suave no suporte) sai por derivada mista: $f(x,y) = \frac{\partial^2 F(x,y)}{\partial x \partial y}$.</p>`,
            intuition: r`Dois testes rápidos de independência: (1) se $f(x,y) = g(x)h(y)$ <strong>e o suporte é um retângulo cartesiano</strong> $A \times B$, são independentes; (2) se o suporte tiver restrição cruzada (como $0 \le x < y$ ou $x+y \le 1$), <strong>nunca</strong> são independentes!`
          },
          {
            title: '2. Normalização e Suportes Não-Retangulares',
            body: r`<p>Em muitas questões (como em triângulos, parábolas ou retas inclinadas), é dada $f(x,y)$ com uma constante $k$ ou com suporte triangular/parabólico. Primeiro achamos $k$ impondo $\iint_R f(x,y)\,dx\,dy = 1$.</p>
            <p>Para achar a marginal $f_X(x)$, <strong>fixamos $x$</strong> e integramos em $y$ dentro dos limites que dependem de $x$ (fatia vertical no visualizador acima). Para $f_Y(y)$, <strong>fixamos $y$</strong> e integramos em $x$ (fatia horizontal).</p>`,
            warning: r`Fique atento à integrabilidade: densidades polinomiais em suportes ilimitados como $kx^2+y^2$ em $x,y \ge 30$ divergem para $+\infty$ qualquer que seja $k \ge 0$! Já para variáveis uniformes independentes em $[0,60]$, $P(|X-Y| < 10)$ é muito mais rápida usando área geométrica complementar do que integral dupla.`
          },
          {
            title: '3. Vetores Discretos: Tabela Conjunta e Somas',
            body: r`<p>No caso discreto, somamos $p(x,y)$ sobre todos os pares do suporte para achar a constante normalizadora. As marginais são obtidas somando linhas ou colunas: $p_X(x) = \sum_y p(x,y)$.</p>
            <p>Para eventos envolvendo duas variáveis iid $Geo(p)$ em $\{0,1,2,\dots\}$, usamos independência e soma de série geométrica: $P(X=Y) = \sum_{k=0}^\infty p^2(1-p)^{2k} = \frac{p}{2-p}$.</p>`
          }
        ],
        fixations: [
          {
            id: 'p1_fix1',
            source: 'FDC e Densidade',
            prompt: r`Considere $F(x,y) = \frac{x}{3}(1 - e^{-y})$ para $0 \le x < 3, y \ge 0$. Qual é a densidade conjunta $f(x,y)$ nesse suporte e o que concluímos sobre independência?`,
            options: [
              r`$f(x,y) = \frac{1}{3}e^{-y}$; $X$ e $Y$ são independentes ($X \sim U(0,3)$ e $Y \sim \text{Exp}(1)$).`,
              r`$f(x,y) = \frac{x}{3}e^{-y}$; $X$ e $Y$ não são independentes.`,
              r`$f(x,y) = \frac{1}{3}(1 - e^{-y})$; $X$ e $Y$ são independentes.`,
              r`$f(x,y) = e^{-y}$; $X$ e $Y$ são dependentes.`
            ],
            correctIndex: 0,
            explanation: r`Derivando em relação a $x$ e depois a $y$: $\frac{\partial}{\partial x}\left[\frac{x}{3}(1-e^{-y})\right] = \frac{1}{3}(1-e^{-y})$, e derivando em $y$ obtemos $f(x,y) = \frac{1}{3}e^{-y}$ para $0 \le x < 3, y \ge 0$. Como o suporte é retangular $[0,3) \times [0,\infty)$ e $f(x,y) = \frac{1}{3}\cdot e^{-y}$ fatora, $X \sim U(0,3)$ e $Y \sim \text{Exp}(1)$ são independentes.`
          },
          {
            id: 'p1_fix2',
            source: 'Suporte e Independência',
            prompt: r`Considere dois casos: no primeiro, $f(x,y) = 1/4$ em $[-2,0)\times[0,1]$ e em $[0,1]\times[-2,0)$ (e $0$ fora). No segundo, $f(x,y) = \frac{1}{2\pi^2} e^{-\frac{1}{\pi}\left(\frac{x^2}{4}+y\right)}$ para $x \in \mathbb{R}, y \ge 0$. Sobre independência, é correto afirmar:`,
            options: [
              r`No primeiro caso são independentes (densidade constante); no segundo são dependentes.`,
              r`No primeiro caso NÃO são independentes (suporte em dois quadrantes opostos não forma retângulo); no segundo são independentes.`,
              r`Ambas são independentes porque $f(x,y)$ fatora nos dois casos.`,
              r`Nenhuma das duas é independente.`
            ],
            correctIndex: 1,
            explanation: r`No primeiro caso, o suporte é a união de dois retângulos desconexos nos quadrantes II e IV: $f(0.5, 0.5) = 0$, mas $f_X(0.5) > 0$ e $f_Y(0.5) > 0$, logo $f \neq f_X f_Y$. No segundo, o suporte é $\mathbb{R} \times [0,\infty)$ (retângulo) e a exponencial fatora em $e^{-x^2/(4\pi)} \cdot e^{-y/\pi}$, logo são independentes.`
          },
          {
            id: 'p1_fix3',
            source: 'Normalização em Triângulo',
            prompt: r`Em um modelo de proporções de pesos em uma mistura, $f(x,y) = kxy$ no triângulo $x \ge 0, y \ge 0, x+y \le 1$. Qual é o valor da constante normalizadora $k$?`,
            options: [
              r`$k = 12$`,
              r`$k = 24$`,
              r`$k = 6$`,
              r`$k = 8$`
            ],
            correctIndex: 1,
            explanation: r`Integrando sobre o triângulo: $\int_0^1 \int_0^{1-x} kxy\,dy\,dx = k \int_0^1 x \frac{(1-x)^2}{2}\,dx = \frac{k}{2} \int_0^1 (x - 2x^2 + x^3)\,dx = \frac{k}{2}\left(\frac{1}{2}-\frac{2}{3}+\frac{1}{4}\right) = \frac{k}{24} = 1 \implies k = 24$.`
          },
          {
            id: 'p1_fix4',
            source: 'Vetor Discreto',
            prompt: r`Sejam $X, Y \in \{-2,-1,0,1,2\}$ com função de probabilidade conjunta $p(x,y) = c|x+y|$. Sabendo que $\sum_{x,y} |x+y| = 40$, qual é $c$ e $P(X < 0, Y \ge 0)$?`,
            options: [
              r`$c = 1/40$ e $P(X < 0, Y \ge 0) = 5/40 = 1/8$.`,
              r`$c = 1/20$ e $P(X < 0, Y \ge 0) = 9/20$.`,
              r`$c = 1/40$ e $P(X < 0, Y \ge 0) = 9/40$.`,
              r`$c = 1/32$ e $P(X < 0, Y \ge 0) = 5/32$.`
            ],
            correctIndex: 0,
            explanation: r`Como a soma total de $|x+y|$ nos $25$ pares é $40$, temos $c = 1/40$. Para $X \in \{-2,-1\}$ e $Y \in \{0,1,2\}$, os valores de $|x+y|$ são: para $x=-2$: $2, 1, 0$; para $x=-1$: $1, 0, 1$. Somando: $(2+1+0+1+0+1)/40 = 5/40 = 1/8$.`
          },
          {
            id: 'p1_fix5',
            source: 'Suporte Triangular Infinito',
            prompt: r`Considere $f(x,y) = \lambda^2 e^{-\lambda y}$ para $0 \le x \le y$. Qual é a densidade marginal $f_X(x)$ e $f_Y(y)$?`,
            options: [
              r`$f_X(x) = \lambda e^{-\lambda x}$ ($\text{Exp}(\lambda)$) e $f_Y(y) = \lambda^2 y e^{-\lambda y}$ ($\text{Gama}(2, \lambda)$).`,
              r`$f_X(x) = \lambda^2 x e^{-\lambda x}$ e $f_Y(y) = \lambda e^{-\lambda y}$.`,
              r`Ambas são $\text{Exp}(\lambda)$.`,
              r`$f_X(x) = e^{-\lambda x}$ e $f_Y(y) = \lambda y e^{-\lambda y}$.`
            ],
            correctIndex: 0,
            explanation: r`Para $f_X(x)$, integramos $y$ de $x$ até $\infty$: $\int_x^\infty \lambda^2 e^{-\lambda y}\,dy = \lambda e^{-\lambda x}$ (Gama$(1,\lambda)$). Para $f_Y(y)$, integramos $x$ de $0$ até $y$: $\int_0^y \lambda^2 e^{-\lambda y}\,dx = \lambda^2 y e^{-\lambda y}$ (Gama$(2,\lambda)$).`
          },
          {
            id: 'p1_fix6',
            source: 'Série Geométrica',
            prompt: r`Para $X, Y \stackrel{\text{iid}}{\sim} \text{Geo}(p)$ em $\{0,1,2,\dots\}$, quanto vale $P(X < Y)$?`,
            options: [
              r`$\frac{1-p}{2-p}$`,
              r`$\frac{p}{2-p}$`,
              r`$\frac{1}{2}$`,
              r`$\frac{1-p}{2}$`
            ],
            correctIndex: 0,
            explanation: r`Como $X, Y$ são iid, $P(X < Y) = P(Y < X)$. Logo $2P(X < Y) + P(X = Y) = 1$. Sabendo que $P(X = Y) = \sum_{k=0}^\infty p^2(1-p)^{2k} = \frac{p^2}{1-(1-p)^2} = \frac{p}{2-p}$, vem $P(X < Y) = \frac{1}{2}\left(1 - \frac{p}{2-p}\right) = \frac{1-p}{2-p}$.`
          },
          {
            id: 'p1_fix7',
            source: 'Probabilidade Geométrica',
            prompt: r`Se $X, Y \stackrel{\text{iid}}{\sim} U(0,60)$. Usando geometria no quadrado $[0,60]^2$, qual é $P(|X - Y| < 10)$?`,
            options: [
              r`$11/36$`,
              r`$25/36$`,
              r`$1/6$`,
              r`$5/36$`
            ],
            correctIndex: 0,
            explanation: r`Os dois triângulos fora da faixa $|X-Y|<10$ têm base e altura $60-10=50$. A área complementar é $2 \cdot \frac{50^2}{2} = 2500$. Assim $P(|X-Y|<10) = 1 - \frac{2500}{3600} = \frac{1100}{3600} = \frac{11}{36}$.`
          }
        ],
        complexes: [
          {
            id: 'p1_cx1',
            title: 'FDC Não-Retangular, Marginais e Densidade',
            represents: 'Arquétipo: FDC por partes → marginais e densidade',
            statement: r`Considere a FDC conjunta:
            $$F(x,y) = \begin{cases} 0, & x < 0 \text{ ou } y < 0 \text{ ou } x \ge y \\ \dfrac{2x^2y^2 - x^4}{16}, & 0 \le x < y,\; 0 \le y < 2 \\ \dfrac{8x^2 - x^4}{16}, & 0 \le x < 2,\; y \ge 2 \\ 1, & x \ge 2,\; y \ge 2,\; x < y \end{cases}$$
            (Observação: na região $x \ge 2, y \ge 2$, como todo o suporte da densidade está em $0 \le x < y < 2$, $F(x,y)=1$ para $x \ge 2, y \ge 2$.)`,
            checkpoints: [
              {
                id: 'p1_cx1_s1',
                title: 'Etapa 1: Como obter as FDCs marginais a partir de F(x,y)?',
                prompt: r`Qual é o procedimento correto para encontrar $F_X(x)$ e $F_Y(y)$ pela definição, e quais expressões você obtém no intervalo $[0, 2)$?`,
                hints: [
                  r`Lembre-se da definição: $F_X(x) = \lim_{y\to+\infty} F(x,y)$ e $F_Y(y) = \lim_{x\to+\infty} F(x,y)$.`,
                  r`Quando $y \to +\infty$ com $x \in [0,2)$ fixo, em qual ramo de $F(x,y)$ você cai? No terceiro ramo ($y \ge 2$)!`,
                  r`Para $F_Y(y)$ com $y \in [0,2)$ fixo, quando $x$ cresce ($x \to +\infty$), eventualmente $x \ge y$. Mas cuidado: no ramo $x \ge y$, o valor de $F(x,y)$ NÃO é $0$ quando $y \in [0,2)$ — na borda $x=y$ a FDC é contínua e vale $F(y,y) = \frac{2y^4 - y^4}{16} = \frac{y^4}{16}$!`
                ],
                options: [
                  r`$F_X(x) = \frac{8x^2 - x^4}{16}$ e $F_Y(y) = \frac{y^4}{16}$ para $x, y \in [0,2)$.`,
                  r`$F_X(x) = \frac{x^4}{16}$ e $F_Y(y) = \frac{8y^2 - y^4}{16}$ para $x, y \in [0,2)$.`,
                  r`$F_X(x) = \frac{8x^2 - x^4}{16}$ e $F_Y(y) = 0$ para $y \in [0,2)$.`,
                  r`$F_X(x) = \frac{2x^2 - x^4}{16}$ e $F_Y(y) = \frac{y^2}{4}$.`
                ],
                correctIndex: 0,
                explanation: r`Para $x \in [0,2)$, $y \to \infty$ leva ao ramo $y \ge 2$, dando $F_X(x) = \frac{8x^2-x^4}{16}$. Para $y \in [0,2)$, como toda a massa de probabilidade abaixo da reta vertical $y$ está contida em $0 \le x < y$, ao fazer $x \to \infty$ o valor acumulado estaciona em $F(y^-, y) = \frac{2y^2 \cdot y^2 - y^4}{16} = \frac{y^4}{16}$.`
              },
              {
                id: 'p1_cx1_s2',
                title: 'Etapa 2: Densidade conjunta f(x,y)',
                prompt: r`Derivando $F(x,y)$ na região ativa $0 \le x < y < 2$, qual é a densidade conjunta $f(x,y)$?`,
                hints: [
                  r`Calcule $f(x,y) = \frac{\partial^2}{\partial x \partial y}\left(\frac{2x^2y^2 - x^4}{16}\right)$.`,
                  r`O termo $-x^4/16$ depende só de $x$: ao derivar primeiro em $y$, ele desaparece!`,
                  r`$\frac{\partial}{\partial y}(2x^2y^2/16) = \frac{4x^2y}{16} = \frac{x^2y}{4}$. Agora derive em $x$.`
                ],
                options: [
                  r`$f(x,y) = \frac{xy}{2}$ para $0 \le x < y < 2$.`,
                  r`$f(x,y) = \frac{x^2y}{4}$ para $0 \le x < y < 2$.`,
                  r`$f(x,y) = \frac{xy - x^3}{4}$ para $0 \le x < y < 2$.`,
                  r`$f(x,y) = \frac{x+y}{8}$ para $0 \le x < y < 2$.`
                ],
                correctIndex: 0,
                explanation: r`$\frac{\partial}{\partial x}\left(\frac{x^2 y}{4}\right) = \frac{2xy}{4} = \frac{xy}{2}$ para $0 \le x < y < 2$, e $0$ caso contrário. Note que $\int_0^2 \int_0^y \frac{xy}{2}\,dx\,dy = \int_0^2 \frac{y^3}{4}\,dy = 1$.`
              },
              {
                id: 'p1_cx1_s3',
                title: 'Etapa 3: Marginais de duas formas e Independência',
                prompt: r`Calculando $f_X(x)$ e $f_Y(y)$ (seja derivando $F_X, F_Y$ ou integrando $f(x,y)$), o que obtemos e $X, Y$ são independentes?`,
                hints: [
                  r`Use a fatia vertical no visualizador: $\int_x^2 \frac{xy}{2}\,dy$ para $f_X(x)$ e a fatia horizontal $\int_0^y \frac{xy}{2}\,dx$ para $f_Y(y)$.`,
                  r`Confira derivando as FDCs da Etapa 1: $F_X'(x) = \frac{16x - 4x^3}{16}$ e $F_Y'(y) = \frac{4y^3}{16}$.`,
                  r`Para independência, olhe para o suporte $0 \le x < y < 2$.`
                ],
                options: [
                  r`$f_X(x) = x - \frac{x^3}{4}$, $f_Y(y) = \frac{y^3}{4}$ em $(0,2)$; NÃO são independentes.`,
                  r`$f_X(x) = \frac{x^3}{4}$, $f_Y(y) = y - \frac{y^3}{4}$ em $(0,2)$; NÃO são independentes.`,
                  r`$f_X(x) = x - \frac{x^3}{4}$, $f_Y(y) = \frac{y^3}{4}$; SÃO independentes porque $f(x,y)$ é um produto.`,
                  r`$f_X(x) = \frac{x}{2}$, $f_Y(y) = \frac{y}{2}$; SÃO independentes.`
                ],
                correctIndex: 0,
                explanation: r`Ambas as formas concordam: $f_X(x) = x - x^3/4$ e $f_Y(y) = y^3/4$ para $x, y \in (0,2)$. Como o suporte é triangular ($x < y$) e $f_X(x)f_Y(y) \neq \frac{xy}{2}$, $X$ e $Y$ NÃO são independentes.`
              }
            ]
          },
          {
            id: 'p1_cx2',
            title: 'Suporte Parabólico 0 <= y <= 1 - x^2',
            represents: 'Arquétipo: Normalização e marginais em suporte curvo',
            statement: r`Suponha que a densidade conjunta de $(X,Y)$ seja:
            $$f(x,y) = \begin{cases} k(x^2 + y), & 0 \le y \le 1 - x^2 \\ 0, & \text{caso contrário.} \end{cases}$$
            (Você pode explorar essa região no visualizador acima selecionando o preset da parábola!)`,
            checkpoints: [
              {
                id: 'p1_cx2_s1',
                title: 'Etapa 1: Encontrar a constante k',
                prompt: r`Para $0 \le y \le 1 - x^2$, os limites de $x$ vão de $-1$ a $1$. Qual é o valor exato de $k$?`,
                hints: [
                  r`Monte $\int_{-1}^{1} \int_0^{1-x^2} k(x^2 + y)\,dy\,dx = 1$.`,
                  r`A integral interna em $y$ dá $k\left[x^2(1-x^2) + \frac{(1-x^2)^2}{2}\right]$.`,
                  r`Simplificando o integrando par: $x^2 - x^4 + \frac{1 - 2x^2 + x^4}{2} = \frac{1 - x^4}{2}$. Agora integre de $-1$ a $1$ (ou $2\int_0^1$).`
                ],
                options: [
                  r`$k = 5/4$`,
                  r`$k = 15/16$`,
                  r`$k = 5/8$`,
                  r`$k = 3/4$`
                ],
                correctIndex: 0,
                explanation: r`$\int_{-1}^1 \frac{k}{2}(1-x^4)\,dx = k \int_0^1 (1-x^4)\,dx = k\left(1 - \frac{1}{5}\right) = \frac{4k}{5} = 1 \implies k = \frac{5}{4}$.`
              },
              {
                id: 'p1_cx2_s2',
                title: 'Etapa 2: Densidades marginais f_X(x) e f_Y(y)',
                prompt: r`Substituindo $k = 5/4$, quais são as densidades marginais $f_X(x)$ (em $[-1,1]$) e $f_Y(y)$ (em $[0,1]$)?`,
                hints: [
                  r`Você já calculou a integral interna em $y$ na Etapa 1! Basta multiplicar por $k = 5/4$.`,
                  r`Para $f_Y(y)$, use a fatia horizontal: $x$ varia de $-\sqrt{1-y}$ até $+\sqrt{1-y}$.`,
                  r`Como $x^2+y$ é função par de $x$, $f_Y(y) = 2 \cdot \frac{5}{4} \int_0^{\sqrt{1-y}} (x^2+y)\,dx$.`
                ],
                options: [
                  r`$f_X(x) = \frac{5}{8}(1-x^4)$ e $f_Y(y) = \frac{5}{6}(1+2y)\sqrt{1-y}$.`,
                  r`$f_X(x) = \frac{5}{4}(1-x^4)$ e $f_Y(y) = \frac{5}{3}(1+y)\sqrt{1-y}$.`,
                  r`$f_X(x) = \frac{5}{8}(1-x^2)^2$ e $f_Y(y) = \frac{5}{6}(1-y)^{3/2}$.`,
                  r`$f_X(x) = \frac{3}{4}(1-x^2)$ e $f_Y(y) = \frac{5}{6}(1+2y)\sqrt{1-y}$.`
                ],
                correctIndex: 0,
                explanation: r`$f_X(x) = \frac{5}{4}\cdot\frac{1-x^4}{2} = \frac{5}{8}(1-x^4)$ em $[-1,1]$. Para $f_Y(y)$: $\frac{5}{2}\left[\frac{(1-y)^{3/2}}{3} + y(1-y)^{1/2}\right] = \frac{5}{6}\sqrt{1-y}(1-y+3y) = \frac{5}{6}(1+2y)\sqrt{1-y}$ em $[0,1]$.`
              },
              {
                id: 'p1_cx2_s3',
                title: 'Etapa 3: Probabilidade P(0 <= X < 1/2)',
                prompt: r`Usando a marginal $f_X(x)$ obtida na Etapa 2, quanto vale $P(0 \le X < 1/2)$?`,
                hints: [
                  r`Basta integrar $f_X(x) = \frac{5}{8}(1-x^4)$ de $0$ até $1/2$.`,
                  r`A primitiva de $1 - x^4$ é $x - x^5/5$.`,
                  r`Avalie em $x = 1/2$: $\frac{5}{8}\left(\frac{1}{2} - \frac{1}{5\cdot 32}\right) = \frac{5}{8}\left(\frac{1}{2} - \frac{1}{160}\right)$.`
                ],
                options: [
                  r`$79/256$`,
                  r`$31/64$`,
                  r`$15/32$`,
                  r`$81/256$`
                ],
                correctIndex: 0,
                explanation: r`$\frac{5}{8}\left(\frac{80 - 1}{160}\right) = \frac{5}{8}\cdot\frac{79}{160} = \frac{79}{256} \approx 0{,}3086$.`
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
                prompt: r`Qual das alternativas descreve CORRETAMENTE o suporte e as probabilidades conjuntas $p(x,y)$?`,
                hints: [
                  r`Liste os 8 resultados: $\{CCC, CCK, CKC, KCC, CKK, KCK, KKC, KKK\}$.`,
                  r`Se $Y = 0$ (nenhuma cara), só existe $KKK$, logo $X=0$ com prob. $1/8$. Se $Y=1$ (1ª cara no 1º lance), sobram 2 lances livres ($C\_\_$).`,
                  r`Para $Y=1$, $(X,Y)$ pode ser $(1,1)$ ($CKK \to 1/8$), $(2,1)$ ($CCK, CKC \to 2/8$), $(3,1)$ ($CCC \to 1/8$).`
                ],
                options: [
                  r`$p(0,0)=1/8$; para $Y=1$: $p(1,1)=1/8, p(2,1)=2/8, p(3,1)=1/8$; para $Y=2$: $p(1,2)=1/8, p(2,2)=1/8$; para $Y=3$: $p(1,3)=1/8$.`,
                  r`Todos os pares $(x,y)$ com $x \in \{0,1,2,3\}$ e $y \in \{0,1,2,3\}$ têm probabilidade $1/16$.`,
                  r`$p(0,0)=1/8$ e $p(3,3)=1/8$ porque 3 caras significa $Y=3$.`,
                  r`Para $Y=2$, $p(1,2)=1/8$ e $p(2,2)=2/8$.`
                ],
                correctIndex: 0,
                explanation: r`Contando os 8 casos: $KKK \to (0,0)$; $CKK \to (1,1)$; $CCK, CKC \to (2,1)$; $CCC \to (3,1)$; $KCK \to (1,2)$; $KCC \to (2,2)$; $KKC \to (1,3)$. Soma: $(1+1+2+1+1+1+1)/8 = 1$.`
              },
              {
                id: 'p1_cx3_s2',
                title: 'Etapa 2: Marginais de X e Y',
                prompt: r`Somando a tabela conjunta, quais são as marginais de $X$ (para $x=0,1,2,3$) e de $Y$ (para $y=0,1,2,3$)?`,
                hints: [
                  r`$X$ é simplesmente o número de caras em 3 lances de moeda honesta: $\text{Bin}(3, 1/2)$.`,
                  r`Para $Y$: $p_Y(1) = p(1,1)+p(2,1)+p(3,1) = 4/8 = 1/2$.`,
                  r`$p_Y(2) = p(1,2)+p(2,2) = 2/8 = 1/4$, e $p_Y(3) = 1/8$, $p_Y(0) = 1/8$.`
                ],
                options: [
                  r`$p_X = (1/8, 3/8, 3/8, 1/8)$ e $p_Y = (1/8, 1/2, 1/4, 1/8)$.`,
                  r`$p_X = (1/8, 1/2, 1/4, 1/8)$ e $p_Y = (1/8, 3/8, 3/8, 1/8)$.`,
                  r`Ambas são uniformes $(1/4, 1/4, 1/4, 1/4)$.`,
                  r`$p_X = (1/8, 3/8, 3/8, 1/8)$ e $p_Y = (0, 1/2, 1/4, 1/4)$.`
                ],
                correctIndex: 0,
                explanation: r`$X \sim \text{Bin}(3, 1/2)$ dá $(1/8, 3/8, 3/8, 1/8)$. Para $Y$: $p_Y(0)=1/8$, $p_Y(1)=4/8=1/2$, $p_Y(2)=2/8=1/4$, $p_Y(3)=1/8$.`
              },
              {
                id: 'p1_cx3_s3',
                title: 'Etapa 3: Probabilidades combinadas',
                prompt: r`Quanto valem respectivamente $P(X \le 2, Y = 1)$, $P(X \le 2, Y \le 1)$ e $P(X \le 2 \text{ ou } Y \le 1)$?`,
                hints: [
                  r`$P(X \le 2, Y = 1) = p(1,1) + p(2,1) = 1/8 + 2/8 = 3/8$.`,
                  r`Para $Y \le 1$, inclua também $Y=0$: $(0,0)$ satisfaz $X \le 2$, logo soma $+1/8$.`,
                  r`Para $P(X \le 2 \text{ ou } Y \le 1)$, use o complementar! Qual único par NÃO satisfaz $X \le 2$ nem $Y \le 1$? Se $X=3$, então $Y=1$ (já satisfaz $Y \le 1$!).`
                ],
                options: [
                  r`$3/8,\; 1/2,\; 1$.`,
                  r`$3/8,\; 3/8,\; 7/8$.`,
                  r`$1/2,\; 5/8,\; 7/8$.`,
                  r`$3/8,\; 1/2,\; 7/8$.`
                ],
                correctIndex: 0,
                explanation: r`$P(X \le 2, Y=1) = 3/8$. Com $Y \le 1$ incluímos $(0,0)$, dando $4/8 = 1/2$. Na união, todo resultado com $X \le 2$ entra, e o único caso com $X > 2$ é $CCC = (3,1)$, que tem $Y = 1 \le 1$! Logo a união cobre $100\%$ do espaço amostral: $1$.`
              }
            ]
          }
        ]
      },
      {
        id: 'p2',
        title: 'Funções de VAs e Método do Jacobiano',
        listRef: 'Transformações e Jacobiano',
        description: 'Transformações 1D e 2D, determinante Jacobiano, definição do novo suporte, variável auxiliar e FGM para somas.',
        concepts: [
          {
            title: '1. Caso 1D: FDC vs. Jacobiano Unidimensional',
            body: r`<p>Se $Y = g(X)$ é estritamente monótona e diferenciável, podemos usar a <strong>técnica da FDC</strong> ($F_Y(y) = P(g(X) \le y)$ e derivar) ou direto o <strong>Jacobiano 1D</strong>: $f_Y(y) = f_X(g^{-1}(y))\left|\frac{d}{dy}g^{-1}(y)\right|$, lembrando sempre de atualizar o suporte de $y$!</p>`,
            intuition: r`Por exemplo, em $Y = X^{1/2}$ com $X \sim \text{Exp}(1/2)$ (Weibull) ou $Y = e^X$ com $X \sim N(0,1)$ (Lognormal), a função é crescente no suporte: $x = y^2$ no primeiro caso e $x = \ln y$ no segundo.`
          },
          {
            title: '2. Caso 2D: Receita do Jacobiano em 4 Passos',
            body: r`<p>Para transformar $(X,Y)$ em $(U,V) = (g_1(X,Y), g_2(X,Y))$:</p>
            <ol>
              <li><strong>Inverter</strong>: isole $x = h_1(u,v)$ e $y = h_2(u,v)$.</li>
              <li><strong>Jacobiano</strong>: calcule $J = \det \begin{pmatrix} \partial x/\partial u & \partial x/\partial v \\ \partial y/\partial u & \partial y/\partial v \end{pmatrix}$ (ou $1/|\det \frac{\partial(u,v)}{\partial(x,y)}|$).</li>
              <li><strong>Novo suporte</strong>: traduza TODAS as desigualdades de $(x,y)$ para $(u,v)$. Este é o passo onde mais se erra!</li>
              <li><strong>Densidade</strong>: $f_{U,V}(u,v) = f_{X,Y}(h_1(u,v), h_2(u,v)) \cdot |J|$ no novo suporte.</li>
            </ol>`,
            warning: r`Se o exercício pede apenas 1 variável nova (ex: $Z = X+Y$ ou $Z = X/(X+Y)$), crie uma <strong>variável auxiliar</strong> conveniente (como $W = Y$ ou $W = X+Y$), aplique o Jacobiano 2D e depois integre $W$ fora para achar a marginal!`
          }
        ],
        fixations: [
          {
            id: 'p2_fix1',
            source: 'Transformação 1D',
            prompt: r`Se $X \sim \text{Exp}(1/2)$, qual é a densidade da variável Weibull $Y = X^{1/2}$ para $y > 0$?`,
            options: [
              r`$f_Y(y) = y e^{-y^2/2}$, $y > 0$.`,
              r`$f_Y(y) = \frac{1}{2} e^{-y^2/2}$, $y > 0$.`,
              r`$f_Y(y) = 2y e^{-y^2}$, $y > 0$.`,
              r`$f_Y(y) = \frac{1}{2\sqrt{y}} e^{-\sqrt{y}/2}$, $y > 0$.`
            ],
            correctIndex: 0,
            explanation: r`Temos $x = y^2$, $\frac{dx}{dy} = 2y$. Logo $f_Y(y) = f_X(y^2)\cdot 2y = \frac{1}{2}e^{-y^2/2}\cdot 2y = y e^{-y^2/2}$ para $y > 0$.`
          },
          {
            id: 'p2_fix2',
            source: 'Dependência Funcional',
            prompt: r`Sejam $X, Y$ são iid com $P(-1) = P(1) = 1/2$. Definimos $U = X$ e $V = XY$. Podem $U$ e $V$ ser independentes mesmo ambas dependendo de $X$?`,
            options: [
              r`NÃO, porque $V$ contém $X$, então saber $U$ sempre altera a distribuição de $V$.`,
              r`SIM! Para todo $u,v \in \{-1,1\}$, $P(U=u, V=v) = P(X=u)P(Y=v/u) = \frac{1}{2}\cdot\frac{1}{2} = \frac{1}{4} = P(U=u)P(V=v)$.`,
              r`SIM, mas apenas se $U$ e $V$ tiverem média diferente de zero.`,
              r`NÃO, pois $\text{Cov}(U,V) \neq 0$.`
            ],
            correctIndex: 1,
            explanation: r`Clássica pegadinha! Saber $U=X=1$ ou $X=-1$ apenas permuta o papel de $Y=1$ e $Y=-1$, que têm a mesma probabilidade $1/2$. Assim $P(U=u, V=v) = 1/4 = P(U=u)P(V=v)$ para todos os 4 pares.`
          },
          {
            id: 'p2_fix3',
            source: 'Soma de Uniformes',
            prompt: r`Se $X, Y \stackrel{\text{iid}}{\sim} U(0,1)$, qual é a densidade de $Z = X + Y$?`,
            options: [
              r`Distribuição Triangular: $f_Z(z) = z$ para $0 < z \le 1$, e $f_Z(z) = 2 - z$ para $1 < z < 2$.`,
              r`Uniforme $U(0,2)$: $f_Z(z) = 1/2$ para $0 < z < 2$.`,
              r`$f_Z(z) = z$ para $0 < z < 2$.`,
              r`$f_Z(z) = 1 - |z|$ para $-1 < z < 1$.`
            ],
            correctIndex: 0,
            explanation: r`Usando $Z = X+Y$ e $W = X$ ($|J|=1$), o suporte $0 < W < 1$ e $0 < Z - W < 1$ dá $\max(0, Z-1) < W < \min(1, Z)$. Integrando $1$ em $W$, obtemos $z$ em $(0,1]$ e $2-z$ em $(1,2)$.`
          },
          {
            id: 'p2_fix4',
            source: 'FGM de Somas',
            prompt: r`Em um sistema com reserva (standby), $X_1, X_2, X_3 \stackrel{\text{iid}}{\sim} \text{Exp}(\lambda)$ e $T = X_1 + X_2 + X_3$. Usando a Função Geradora de Momentos (FGM), qual é a distribuição de $T$?`,
            options: [
              r`$\text{Gama}(3, \lambda)$, pois $M_T(t) = \left(\frac{\lambda}{\lambda - t}\right)^3$ para $t < \lambda$.`,
              r`$\text{Exp}(3\lambda)$, pois as taxas se somam.`,
              r`$\text{Exp}(\lambda/3)$, pois os tempos médios se somam.`,
              r`Normal com média $3/\lambda$.`
            ],
            correctIndex: 0,
            explanation: r`Pela independência, $M_T(t) = M_{X_1}(t)M_{X_2}(t)M_{X_3}(t) = \left(\frac{\lambda}{\lambda-t}\right)^3$, que é exatamente a FGM da distribuição $\text{Gama}(\alpha=3, \lambda)$ (também chamada Erlang$(3,\lambda)$).`
          }
        ],
        complexes: [
          {
            id: 'p2_cx1',
            title: 'Independência de X+Y e X/Y na Exponencial',
            represents: 'Arquétipo: Jacobiano 2D e fatoração em produto',
            statement: r`Sejam $X, Y \stackrel{\text{iid}}{\sim} \text{Exp}(\theta)$, isto é, $f(x,y) = \theta^2 e^{-\theta(x+y)}$ para $x > 0, y > 0$. Prove que $U = X + Y$ e $V = X/Y$ são independentes (e veja também o que ocorre com $Z = \frac{X}{X+Y} = \frac{V}{1+V}$!).`,
            checkpoints: [
              {
                id: 'p2_cx1_s1',
                title: 'Etapa 1: Inversão e Suporte de (U, V)',
                prompt: r`Resolvendo o sistema $U = X + Y$ e $V = X/Y$, quais são as inversas $x(u,v), y(u,v)$ e o novo suporte?`,
                hints: [
                  r`Substitua $x = vy$ em $u = x + y$: $u = y(v + 1)$.`,
                  r`Logo $y = \frac{u}{1+v}$ e $x = \frac{uv}{1+v}$.`,
                  r`Como $x > 0$ e $y > 0$, a razão $v = x/y$ e a soma $u = x+y$ variam em todo $(0, \infty)$.`
                ],
                options: [
                  r`$x = \frac{uv}{1+v}$, $y = \frac{u}{1+v}$, com suporte $u > 0, v > 0$.`,
                  r`$x = \frac{u}{1+v}$, $y = \frac{uv}{1+v}$, com suporte $0 < u < 1, v > 0$.`,
                  r`$x = u - v$, $y = v$, com suporte $u > v > 0$.`,
                  r`$x = \frac{uv}{1+v}$, $y = \frac{u}{1+v}$, com suporte $0 < v < 1, u > 0$.`
                ],
                correctIndex: 0,
                explanation: r`De $x = vy$ e $u = y(1+v)$ tiramos $y = \frac{u}{1+v}$ e $x = \frac{uv}{1+v}$. O mapeamento é bijetor entre $(0,\infty)^2$ e $(0,\infty)^2$.`
              },
              {
                id: 'p2_cx1_s2',
                title: 'Etapa 2: Cálculo do determinante Jacobiano |J|',
                prompt: r`Calculando $J = \det \frac{\partial(x,y)}{\partial(u,v)}$, qual é o valor de $|J|$?`,
                hints: [
                  r`Monte a matriz: $\partial x/\partial u = \frac{v}{1+v}$, $\partial x/\partial v = \frac{u}{(1+v)^2}$; $\partial y/\partial u = \frac{1}{1+v}$, $\partial y/\partial v = \frac{-u}{(1+v)^2}$.`,
                  r`Multiplique a diagonal principal e subtraia a secundária.`,
                  r`$\frac{-uv}{(1+v)^3} - \frac{u}{(1+v)^3} = -\frac{u(1+v)}{(1+v)^3} = -\frac{u}{(1+v)^2}$.`
                ],
                options: [
                  r`$|J| = \frac{u}{(1+v)^2}$`,
                  r`$|J| = \frac{u}{1+v}$`,
                  r`$|J| = \frac{uv}{(1+v)^2}$`,
                  r`$|J| = u(1+v)^2$`
                ],
                correctIndex: 0,
                explanation: r`$J = -\frac{u}{(1+v)^2}$, portanto $|J| = \frac{u}{(1+v)^2}$.`
              },
              {
                id: 'p2_cx1_s3',
                title: 'Etapa 3: Densidade conjunta e conclusão',
                prompt: r`Substituindo $x+y = u$ em $f_{X,Y}(x,y)\cdot |J|$, o que obtemos para $f_{U,V}(u,v)$?`,
                hints: [
                  r`Note que $f_{X,Y}(x,y) = \theta^2 e^{-\theta(x+y)} = \theta^2 e^{-\theta u}$!`,
                  r`Multiplique por $|J| = \frac{u}{(1+v)^2}$: os termos de $u$ e $v$ ficam separados!`,
                  r`O suporte é retangular $(0,\infty) \times (0,\infty)$ e $f_{U,V}(u,v) = (\theta^2 u e^{-\theta u}) \cdot \frac{1}{(1+v)^2}$.`
                ],
                options: [
                  r`$f_{U,V}(u,v) = (\theta^2 u e^{-\theta u}) \cdot \frac{1}{(1+v)^2}$ para $u>0, v>0$; fatora em suporte retangular, logo $U \sim \text{Gama}(2,\theta)$ e $V$ são independentes!`,
                  r`$f_{U,V}(u,v) = \theta^2 u e^{-\theta u v}$, logo dependem uma da outra.`,
                  r`$f_{U,V}(u,v) = \frac{\theta^2 e^{-\theta u}}{(1+v)^2}$, logo $U \sim \text{Exp}(\theta)$.`,
                  r`Não é possível concluir independência sem integrar em $u$ e $v$.`
                ],
                correctIndex: 0,
                explanation: r`Como $f_{U,V}(u,v) = \underbrace{\theta^2 u e^{-\theta u}}_{\text{Gama}(2,\theta)} \cdot \underbrace{\frac{1}{(1+v)^2}}_{f_V(v)}$ sobre o retângulo $(0,\infty)\times(0,\infty)$, $U$ e $V$ são independentes! (Logo, $Z = \frac{V}{1+V}$ tem $f_Z(z) = 1$ em $(0,1)$, ou seja, $U[0,1]$.)`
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
                title: 'Etapa 1: Estratégia de transformação (Polares ou Direta)',
                prompt: r`Como $W = X/Y$ e $Z = X^2+Y^2$ não são bijetoras em $\mathbb{R}^2$ (pois $(-x,-y)$ dá o mesmo $(z,w)$!), qual é a melhor forma de montar a transformação?`,
                hints: [
                  r`Passar por coordenadas polares $(R, \Theta)$ ou dividir $\mathbb{R}^2$ em dois semiplanos ($Y>0$ e $Y<0$) somando os dois ramos.`,
                  r`Em coordenadas polares: $X = R\cos\Theta, Y = R\sin\Theta$ com $R > 0, \Theta \in (-\pi, \pi)$ e Jacobiano $R$.`,
                  r`Então $Z = R^2$ e $W = \cot\Theta$ (ou $\tan\Theta$ se inverter $X,Y$), ou diretamente pelo ramo duplo: $y = \pm\sqrt{\frac{z}{1+w^2}}$.`
                ],
                options: [
                  r`Usar coordenadas polares ($Z = R^2, \Theta$ uniforme em $(-\pi,\pi)$) ou somar os dois ramos simétricos ($y > 0$ e $y < 0$) ao inverter $(Z, W)$.`,
                  r`Aplicar o Jacobiano ignorando o sinal de $Y$, pois $X^2+Y^2 > 0$.`,
                  r`Calcular a FGM conjunta de $(Z, W)$.`,
                  r`Derivar diretamente a FDC conjunta sem mudança de variáveis.`
                ],
                correctIndex: 0,
                explanation: r`Como $(x,y)$ e $(-x,-y)$ produzem o mesmo $(z,w)$, há 2 pré-imagens. Tanto via polares quanto somando os 2 ramos, evita-se perder um fator $2$ na densidade!`
              },
              {
                id: 'p2_cx2_s2',
                title: 'Etapa 2: Densidade conjunta e independência',
                prompt: r`Fazendo os cálculos (por polares: $f_{Z,\Theta}(z,\theta) = \frac{1}{2\pi}\cdot \frac{1}{2}e^{-z/2}$, e depois $W = \cot\Theta$), qual densidade conjunta $f_{Z,W}(z,w)$ obtemos?`,
                hints: [
                  r`Lembre que $f_{X,Y}(x,y) = \frac{1}{2\pi} e^{-(x^2+y^2)/2} = \frac{1}{2\pi} e^{-z/2}$.`,
                  r`Nos dois ramos de $y = \pm \sqrt{z/(1+w^2)}$, $|J|$ de cada ramo vale $\frac{1}{2(1+w^2)}$. Somando os dois ramos, o $1/2$ dobra para $1$? Espere: confira a constante de $\frac{1}{2\pi}e^{-z/2} \cdot 2 \cdot \frac{1}{2(1+w^2)}$!`,
                  r`Fica $\left(\frac{1}{2}e^{-z/2}\right) \cdot \frac{1}{\pi(1+w^2)}$ para $z > 0, w \in \mathbb{R}$.`
                ],
                options: [
                  r`$f_{Z,W}(z,w) = \left(\frac{1}{2}e^{-z/2}\right) \cdot \frac{1}{\pi(1+w^2)}$ para $z > 0, w \in \mathbb{R}$; logo são independentes!`,
                  r`$f_{Z,W}(z,w) = e^{-z/2} \cdot \frac{1}{2\pi(1+w^2)}$ para $z > 0, w > 0$.`,
                  r`$f_{Z,W}(z,w) = \frac{1}{2\pi} e^{-z(1+w^2)/2}$, logo são dependentes.`,
                  r`$f_{Z,W}(z,w) = \frac{z}{2}e^{-z/2} \cdot \frac{1}{\pi(1+w^2)}$.`
                ],
                correctIndex: 0,
                explanation: r`O suporte é o retângulo $(0,\infty) \times \mathbb{R}$ e a densidade fatora perfeitamente em função de $z$ e função de $w$, provando independência.`
              },
              {
                id: 'p2_cx2_s3',
                title: 'Etapa 3: Identificar as distribuições marginais',
                prompt: r`Quais são os nomes das distribuições de $Z = X^2+Y^2$ e $W = X/Y$?`,
                hints: [
                  r`Compare $\frac{1}{2}e^{-z/2}$ ($z>0$) com $\text{Exp}(\lambda)$ ou $\chi^2_\nu$.`,
                  r`Compare $\frac{1}{\pi(1+w^2)}$ ($w \in \mathbb{R}$) com as distribuições contínuas clássicas.`
                ],
                options: [
                  r`$Z \sim \text{Exp}(1/2) \equiv \chi^2_2$ e $W \sim \text{Cauchy}(0, 1)$.`,
                  r`$Z \sim \text{Exp}(2)$ e $W \sim t_2$.`,
                  r`$Z \sim \chi^2_1$ e $W \sim N(0,1)$.`,
                  r`$Z \sim \text{Gama}(2, 1/2)$ e $W \sim \text{Cauchy}(0,1)$.`
                ],
                correctIndex: 0,
                explanation: r`$\frac{1}{2}e^{-z/2}$ é $\text{Exp}(1/2)$, que equivale a $\chi^2_2$ (como esperado pela soma de quadrados de 2 Normais padrão). E $\frac{1}{\pi(1+w^2)}$ é a Cauchy padrão.`
              }
            ]
          }
        ]
      },
      {
        id: 'p3',
        title: 'Estatísticas de Ordem',
        listRef: 'Mínimo, Máximo e Conjunta',
        description: 'Distribuição do mínimo Y₁, do máximo Yₙ e da conjunta (Y₁, Yₙ) — aplicações em confiabilidade e covariância.',
        concepts: [
          {
            title: '1. Fórmulas Gerais para Mínimo, Máximo e Conjunta',
            body: r`<p>Para uma amostra iid $X_1, \dots, X_n$ com FDC $F(x)$ e densidade $f(x)$:</p>
            <ul>
              <li><strong>Máximo $Y_n = \max X_i$</strong>: $F_{Y_n}(y) = [F(y)]^n \implies f_{Y_n}(y) = n [F(y)]^{n-1} f(y)$.</li>
              <li><strong>Mínimo $Y_1 = \min X_i$</strong>: $1 - F_{Y_1}(y) = [1 - F(y)]^n \implies f_{Y_1}(y) = n [1 - F(y)]^{n-1} f(y)$.</li>
              <li><strong>Conjunta $(Y_1, Y_n)$</strong> para $y_1 < y_n$:
                $$f_{Y_1, Y_n}(y_1, y_n) = n(n-1)\, [F(y_n) - F(y_1)]^{n-2}\, f(y_1) f(y_n).$$</li>
            </ul>`,
            intuition: r`Por que $n(n-1)$ e $[F(y_n)-F(y_1)]^{n-2}$? Porque escolhemos 1 observação para ser o mínimo ($n$ opções), 1 para ser o máximo ($n-1$ opções), e as outras $n-2$ precisam cair todas entre $y_1$ e $y_n$!`
          }
        ],
        fixations: [
          {
            id: 'p3_fix1',
            source: 'Mínimo da Pareto',
            prompt: r`Se $X_1, \dots, X_n \stackrel{\text{iid}}{\sim} \text{Pareto}(1,c)$ com $f(x) = \frac{c}{x^{c+1}}$ ($x \ge 1$), então $F(x) = 1 - x^{-c}$. Qual é a distribuição do mínimo $Y_1$?`,
            options: [
              r`$Y_1 \sim \text{Pareto}(1, nc)$, com $F_{Y_1}(y) = 1 - y^{-nc}$ para $y \ge 1$.`,
              r`$Y_1 \sim \text{Pareto}(1, c/n)$.`,
              r`$Y_1 \sim \text{Pareto}(n, c)$.`,
              r`$Y_1 \sim \text{Exp}(nc)$.`
            ],
            correctIndex: 0,
            explanation: r`$P(Y_1 > y) = [P(X_1 > y)]^n = (y^{-c})^n = y^{-nc}$ para $y \ge 1$, logo $F_{Y_1}(y) = 1 - y^{-nc}$, que é exatamente $\text{Pareto}(1, nc)$!`
          },
          {
            id: 'p3_fix2',
            source: 'Sistema em Série',
            prompt: r`Duas baterias com vidas iid $\text{Exp}(\lambda)$ estão ligadas em <strong>série</strong> (o sistema falha quando a primeira falha: $T = \min(X_1, X_2)$). Se $\lambda = 1/3$, qual é $P(T > t)$ e o tempo de vida esperado $E[T]$?`,
            options: [
              r`$P(T > t) = e^{-2t/3}$ e $E[T] = 3/2 = 1{,}5$ horas.`,
              r`$P(T > t) = e^{-t/3}$ e $E[T] = 3$ horas.`,
              r`$P(T > t) = 1 - (1 - e^{-t/3})^2$ e $E[T] = 4{,}5$ horas.`,
              r`$P(T > t) = e^{-t/6}$ e $E[T] = 6$ horas.`
            ],
            correctIndex: 0,
            explanation: r`O mínimo de exponenciais independentes soma as taxas: $T \sim \text{Exp}(\lambda + \lambda) = \text{Exp}(2\lambda)$. Com $\lambda = 1/3$, $T \sim \text{Exp}(2/3)$, logo $P(T > t) = e^{-2t/3}$ e $E[T] = \frac{1}{2/3} = 1{,}5$ h.`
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
                  r`Substitua $F(y_n) - F(y_1) = \frac{y_n - y_1}{b-a}$ e $f(y_1)f(y_n) = \frac{1}{(b-a)^2}$.`,
                  r`Multiplique por $n(n-1)$ e junte as potências de $(b-a)$: $(b-a)^{n-2} \cdot (b-a)^2 = (b-a)^n$.`
                ],
                options: [
                  r`$f(y_1, y_n) = \frac{n(n-1)}{(b-a)^n}(y_n - y_1)^{n-2}$ para $a < y_1 < y_n < b$ (para $n=3$ dá $\frac{6}{(b-a)^3}(y_n-y_1)$).`,
                  r`$f(y_1, y_n) = \frac{n}{(b-a)^n}(y_n - y_1)^{n-1}$.`,
                  r`$f(y_1, y_n) = \frac{n(n-1)}{(b-a)^{n-2}}(y_n - y_1)^n$.`,
                  r`$f(y_1, y_n) = \frac{6}{(b-a)^2}(y_n - y_1)^{n-2}$.`
                ],
                correctIndex: 0,
                explanation: r`Exatamente: $n(n-1)\left(\frac{y_n-y_1}{b-a}\right)^{n-2}\frac{1}{(b-a)^2} = \frac{n(n-1)}{(b-a)^n}(y_n-y_1)^{n-2}$.`
              },
              {
                id: 'p3_cx1_s2',
                title: 'Etapa 2: Esperanças marginais em U(0,1)',
                prompt: r`Para o caso $U(0,1)$, usando $f_{Y_1}(y) = n(1-y)^{n-1}$ e $f_{Y_n}(y) = n y^{n-1}$ (ou distribuição Beta), quanto valem $E[Y_1]$ e $E[Y_n]$?`,
                hints: [
                  r`$Y_n \sim \text{Beta}(n, 1)$ e $Y_1 \sim \text{Beta}(1, n)$.`,
                  r`Para $\text{Beta}(\alpha,\beta)$, a média é $\frac{\alpha}{\alpha+\beta}$.`
                ],
                options: [
                  r`$E[Y_1] = \frac{1}{n+1}$ e $E[Y_n] = \frac{n}{n+1}$.`,
                  r`$E[Y_1] = \frac{1}{n}$ e $E[Y_n] = \frac{n-1}{n}$.`,
                  r`$E[Y_1] = \frac{1}{n+2}$ e $E[Y_n] = \frac{n+1}{n+2}$.`,
                  r`$E[Y_1] = \frac{1}{2}$ e $E[Y_n] = \frac{1}{2}$.`
                ],
                correctIndex: 0,
                explanation: r`$E[Y_n] = \int_0^1 n y^n\,dy = \frac{n}{n+1}$ e por simetria $E[Y_1] = 1 - \frac{n}{n+1} = \frac{1}{n+1}$.`
              },
              {
                id: 'p3_cx1_s3',
                title: 'Etapa 3: Calcular E[Y₁ Yₙ] e Cov(Y₁, Yₙ)',
                prompt: r`Integrando com a substituição $u = y_n - y_1$, obtemos $E[Y_1 Y_n] = \frac{1}{n+2}$. Subtraindo $E[Y_1]E[Y_n]$, quanto vale $\text{Cov}(Y_1, Y_n)$?`,
                hints: [
                  r`Calcule $\text{Cov}(Y_1, Y_n) = E[Y_1 Y_n] - E[Y_1]E[Y_n] = \frac{1}{n+2} - \frac{1}{n+1}\cdot\frac{n}{n+1}$.`,
                  r`Reduza ao denominador comum $(n+1)^2(n+2)$: o numerador fica $(n+1)^2 - n(n+2) = (n^2+2n+1) - (n^2+2n) = 1$.`
                ],
                options: [
                  r`$\text{Cov}(Y_1, Y_n) = \frac{1}{n+2} - \frac{n}{(n+1)^2} = \frac{1}{(n+1)^2(n+2)}$.`,
                  r`$\text{Cov}(Y_1, Y_n) = \frac{n}{(n+1)(n+2)} - \frac{n}{(n+1)^2}$.`,
                  r`$\text{Cov}(Y_1, Y_n) = 0$ porque máximo e mínimo são independentes.`,
                  r`$\text{Cov}(Y_1, Y_n) = -\frac{1}{(n+1)^2(n+2)}$.`
                ],
                correctIndex: 0,
                explanation: r`Integrando $y_1 = y_n - u$ na integral interna: $\int_0^{y_n} (y_n - u)u^{n-2}\,du = \frac{y_n^n}{n(n-1)}$, logo $E[Y_1 Y_n] = \int_0^1 y_n^{n+1}\,dy_n = \frac{1}{n+2}$. Daí $\frac{1}{n+2} - \frac{n}{(n+1)^2} = \frac{(n+1)^2 - n(n+2)}{(n+1)^2(n+2)} = \frac{1}{(n+1)^2(n+2)} > 0$.`
              }
            ]
          }
        ]
      },
      {
        id: 'p4',
        title: 'Condicional, Lei da Torre, EVA e Covariância',
        listRef: 'Condicional, Torre e EVA',
        description: 'Distribuições condicionais f(y|x), experimentos em 2 etapas, afinamento de Poisson, E[Y]=E[E[Y|X]], Fórmula EVA e covariância.',
        visualizer: { type: 'region2d', preset: 'q9_l2' },
        concepts: [
          {
            title: '1. Distribuição Condicional e Reconhecimento de Modelos',
            body: r`<p>Definimos $f(y|x) = \frac{f(x,y)}{f_X(x)}$ (para $f_X(x) > 0$). <strong>Dica de ouro</strong>: ao fixar $x$, olhe apenas para a dependência em $y$ e para o suporte de $y$! Muitas vezes você reconhece na hora uma Uniforme, Exponencial deslocada ou Binomial sem precisar decorar nada.</p>
            <ul>
              <li>No <strong>Afinamento de Poisson</strong>: se $Y \sim \text{Poisson}(\lambda)$ e $X|Y=n \sim \text{Bin}(n,p)$, então $X \sim \text{Poisson}(\lambda p)$!</li>
              <li>Para $X \sim \text{Bin}(m,p)$ e $Y \sim \text{Bin}(n,p)$ independentes: $X | (X+Y=k) \sim \text{Hipergeométrica}(m+n, m, k)$, logo $E[X|X+Y] = \frac{m}{m+n}(X+Y)$.</li>
            </ul>`
          },
          {
            title: '2. Lei da Esperança Iterada (Torre) e Lei da Variância Total (EVA)',
            body: r`<p>Duas fórmulas fundamentais para experimentos em etapas e somas aleatórias:</p>
            $$E[Y] = E\big[E[Y|X]\big] \qquad \text{e} \qquad \text{Var}(Y) = E\big[\text{Var}(Y|X)\big] + \text{Var}\big(E[Y|X]\big).$$`,
            intuition: r`Na <strong>Fórmula EVA</strong> ($\text{Var}(Y) = E[\text{Var}(Y|X)] + \text{Var}(E[Y|X])$), a variabilidade total de $Y$ é a soma da variabilidade <em>dentro</em> dos grupos ($E[\text{Var}]$) com a variabilidade <em>entre</em> as médias dos grupos ($\text{Var}(E)$).`
          }
        ],
        fixations: [
          {
            id: 'p4_fix1',
            source: 'Condicional Contínua',
            prompt: r`Considere $f(x,y) = \lambda^2 e^{-\lambda y}$ para $0 \le x \le y$. Sabendo que $f_X(x) = \lambda e^{-\lambda x}$ ($x \ge 0$), qual é $f(y|x)$ e que distribuição ela representa?`,
            options: [
              r`$f(y|x) = \lambda e^{-\lambda(y-x)}$ para $y \ge x$: é uma Exponencial($\lambda$) deslocada para $x$ (ou seja, $Y - x \mid X=x \sim \text{Exp}(\lambda)$).`,
              r`$f(y|x) = \lambda e^{-\lambda y}$ para $y \ge 0$: $Y$ e $X$ são independentes.`,
              r`$f(y|x) = \frac{1}{x}$ para $0 \le y \le x$: Uniforme$(0,x)$.`,
              r`$f(y|x) = \lambda^2 y e^{-\lambda y}$: Gama$(2,\lambda)$.`
            ],
            correctIndex: 0,
            explanation: r`$f(y|x) = \frac{\lambda^2 e^{-\lambda y}}{\lambda e^{-\lambda x}} = \lambda e^{-\lambda(y-x)}$ para $y \ge x$. Isso reflete a falta de memória da Exponencial.`
          },
          {
            id: 'p4_fix2',
            source: 'Afinamento de Poisson',
            prompt: r`Em um bolo inglês, o número de passas é $Y \sim \text{Poisson}(60)$ e cada passa vai para você com probabilidade $1/2$ (cara). Qual a distribuição e esperança do número $X$ de passas que você recebe?`,
            options: [
              r`$X \sim \text{Poisson}(30)$, com $E[X] = 30$.`,
              r`$X \sim \text{Bin}(60, 1/2)$, com $E[X] = 30$.`,
              r`$X \sim \text{Poisson}(60)$, com $E[X] = 60$.`,
              r`$X \sim \text{Poisson}(120)$, com $E[X] = 120$.`
            ],
            correctIndex: 0,
            explanation: r`Pelo afinamento de Poisson (resultado geral do afinamento), $X \sim \text{Poisson}(\lambda p) = \text{Poisson}(60 \cdot 0{,}5) = \text{Poisson}(30)$, e $E[X] = 30$.`
          },
          {
            id: 'p4_fix3',
            source: 'Condicional dada a Soma',
            prompt: r`Se $X_1, X_2 \stackrel{\text{iid}}{\sim} \text{Geo}(p)$ em $\{0,1,2,\dots\}$, qual é a distribuição condicional de $X_1$ dado $X_1 + X_2 = k$?`,
            options: [
              r`Uniforme Discreta em $\{0, 1, \dots, k\}$, isto é, $P(X_1 = j \mid X_1 + X_2 = k) = \frac{1}{k+1}$.`,
              r`$\text{Bin}(k, p)$.`,
              r`$\text{Bin}(k, 1-p)$.`,
              r`$\text{Geo}(p)$ truncada em $k$.`
            ],
            correctIndex: 0,
            explanation: r`$\frac{p(1-p)^j \cdot p(1-p)^{k-j}}{\sum_{r=0}^k p^2(1-p)^k} = \frac{p^2(1-p)^k}{(k+1)p^2(1-p)^k} = \frac{1}{k+1}$ para todo $j \in \{0,\dots,k\}$!`
          },
          {
            id: 'p4_fix4',
            source: 'Esperança Iterada',
            prompt: r`Seja $Y \sim N(0,4)$ e $E[X|Y] = aY + b$. Se $E[X] = 1$ e $E[XY] = 2$, quanto valem $a$ e $b$?`,
            options: [
              r`$b = 1$ e $a = 1/2$.`,
              r`$b = 1$ e $a = 2$.`,
              r`$b = 0$ e $a = 1/2$.`,
              r`$b = 1$ e $a = 1/4$.`
            ],
            correctIndex: 0,
            explanation: r`Pela Torre: $E[X] = E[E[X|Y]] = a E[Y] + b = 0 + b = 1 \implies b = 1$. Ainda: $E[XY] = E[Y E[X|Y]] = E[aY^2 + bY] = a \cdot \text{Var}(Y) + 0 = 4a = 2 \implies a = 1/2$.`
          },
          {
            id: 'p4_fix5',
            source: 'Correlação Extrema',
            prompt: r`Se $\text{Var}(X + Y) = 0$ (com variâncias positivas). Qual é o coeficiente de correlação $\rho_{X,Y}$?`,
            options: [
              r`$\rho_{X,Y} = -1$.`,
              r`$\rho_{X,Y} = 0$.`,
              r`$\rho_{X,Y} = +1$.`,
              r`Não é possível determinar sem saber as médias.`
            ],
            correctIndex: 0,
            explanation: r`$\text{Var}(X+Y) = 0 \implies X + Y = c$ (quase certamente), logo $Y = -X + c$ é uma relação linear perfeita com inclinação negativa, donde $\rho_{X,Y} = -1$.`
          }
        ],
        complexes: [
          {
            id: 'p4_cx1',
            title: 'Experimento em 2 Etapas no Cone |y| < x < 1',
            represents: 'Arquétipo: Modelo hierárquico contínuo em 2 etapas',
            statement: r`Escolhe-se $x \sim U(0,1)$ e, dado $X=x$, escolhe-se $Y \sim U(-x, x)$. (Veja a região no visualizador acima!)`,
            checkpoints: [
              {
                id: 'p4_cx1_s1',
                title: 'Etapa 1: Densidade conjunta f(x,y)',
                prompt: r`Multiplicando $f_X(x) \cdot f_{Y|X}(y|x)$, qual é a densidade conjunta $f(x,y)$ e seu suporte?`,
                hints: [
                  r`$f_X(x) = 1$ em $(0,1)$.`,
                  r`O intervalo $(-x, x)$ tem comprimento $2x$, logo $f_{Y|X}(y|x) = \frac{1}{2x}$.`
                ],
                options: [
                  r`$f(x,y) = \frac{1}{2x}$ para $0 < x < 1$ e $-x < y < x$ (ou $|y| < x < 1$).`,
                  r`$f(x,y) = \frac{1}{x}$ para $0 < x < 1$ e $-x < y < x$.`,
                  r`$f(x,y) = 2x$ para $0 < x < 1, -1 < y < 1$.`,
                  r`$f(x,y) = \frac{1}{2}$ para $|y| < x < 1$.`
                ],
                correctIndex: 0,
                explanation: r`$f(x,y) = 1 \cdot \frac{1}{2x} = \frac{1}{2x}$ sobre o triângulo/cone $-x < y < x$, $0 < x < 1$.`
              },
              {
                id: 'p4_cx1_s2',
                title: 'Etapa 2: Densidade marginal de Y',
                prompt: r`Integrando $f(x,y)$ em $x$ (fatia horizontal no visualizador!), qual é $f_Y(y)$ para $y \in (-1, 1)$?`,
                hints: [
                  r`Para $y$ fixo em $(-1,1)$, a condição $|y| < x < 1$ diz que $x$ vai de $|y|$ até $1$.`,
                  r`Calcule $\int_{|y|}^1 \frac{1}{2x}\,dx = \frac{1}{2}[\ln x]_{|y|}^1$.`
                ],
                options: [
                  r`$f_Y(y) = -\frac{1}{2}\ln|y| = \frac{1}{2}\ln\left(\frac{1}{|y|}\right)$ para $-1 < y < 1, y \neq 0$.`,
                  r`$f_Y(y) = \frac{1}{2}(1 - |y|)$ para $-1 < y < 1$.`,
                  r`$f_Y(y) = -\ln y$ para $0 < y < 1$.`,
                  r`$f_Y(y) = \frac{1}{2}\ln(1+y)$ para $-1 < y < 1$.`
                ],
                correctIndex: 0,
                explanation: r`$\int_{|y|}^1 \frac{1}{2x}\,dx = -\frac{1}{2}\ln|y|$ para $y \in (-1,1)\setminus\{0\}$.`
              },
              {
                id: 'p4_cx1_s3',
                title: 'Etapa 3: Densidade condicional f(x|y)',
                prompt: r`Dividindo $f(x,y)$ por $f_Y(y)$, qual é a condicional $f_{X|Y}(x|y)$ e seu suporte?`,
                hints: [
                  r`Divida $\frac{1}{2x}$ por $-\frac{1}{2}\ln|y|$.`,
                  r`O suporte de $x$ dado $y$ continua sendo $|y| < x < 1$.`
                ],
                options: [
                  r`$f_{X|Y}(x|y) = \frac{1}{-x \ln|y|}$ para $|y| < x < 1$.`,
                  r`$f_{X|Y}(x|y) = \frac{-\ln|y|}{x}$ para $0 < x < 1$.`,
                  r`$f_{X|Y}(x|y) = \frac{1}{1 - |y|}$ para $|y| < x < 1$.`,
                  r`$f_{X|Y}(x|y) = \frac{1}{2x\ln|y|}$ para $-1 < x < 1$.`
                ],
                correctIndex: 0,
                explanation: r`$\frac{1/(2x)}{-\frac{1}{2}\ln|y|} = \frac{1}{-x\ln|y|}$ para $|y| < x < 1$ (com $0 < |y| < 1$).`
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
                  r`Na $\text{Bin}(n,x)$, a média é $nx$ e a variância é $nx(1-x)$.`
                ],
                options: [
                  r`$Y|X=x \sim \text{Bin}(n, x)$, logo $E[Y|X] = nX$ e $\text{Var}(Y|X) = nX(1-X)$.`,
                  r`$Y|X=x \sim \text{Poisson}(nx)$, logo $E[Y|X] = \text{Var}(Y|X) = nX$.`,
                  r`$Y|X=x \sim \text{Bin}(n, 1/2)$, logo $E[Y|X] = n/2$.`,
                  r`$Y|X=x \sim \text{Geo}(x)$, logo $E[Y|X] = 1/X$.`
                ],
                correctIndex: 0,
                explanation: r`Com $X=x$ fixo, $Y \sim \text{Bin}(n,x)$, portanto $E[Y|X] = nX$ e $\text{Var}(Y|X) = nX(1-X)$.`
              },
              {
                id: 'p4_cx2_s2',
                title: 'Etapa 2: Calcular E[Y] pela Lei da Torre',
                prompt: r`Aplicando $E[Y] = E[E[Y|X]]$ com $X \sim U(0,1)$, quanto vale $E[Y]$?`,
                hints: [
                  r`$E[X] = 1/2$ para $X \sim U(0,1)$.`
                ],
                options: [
                  r`$E[Y] = n/2$.`,
                  r`$E[Y] = n/4$.`,
                  r`$E[Y] = n/3$.`,
                  r`$E[Y] = n$.`
                ],
                correctIndex: 0,
                explanation: r`$E[Y] = E[nX] = n E[X] = n/2$.`
              },
              {
                id: 'p4_cx2_s3',
                title: 'Etapa 3: Calcular Var(Y) pela Fórmula EVA',
                prompt: r`Usando $\text{Var}(Y) = E[\text{Var}(Y|X)] + \text{Var}(E[Y|X])$ com $E[X^2] = 1/3$ e $\text{Var}(X) = 1/12$, quanto vale $\text{Var}(Y)$?`,
                hints: [
                  r`$E[nX(1-X)] = n(E[X] - E[X^2]) = n(1/2 - 1/3) = n/6$.`,
                  r`$\text{Var}(nX) = n^2 \text{Var}(X) = n^2/12$.`,
                  r`Some os dois termos: $\frac{n}{6} + \frac{n^2}{12} = \frac{n(n+2)}{12}$.`
                ],
                options: [
                  r`$\text{Var}(Y) = \frac{n}{6} + \frac{n^2}{12} = \frac{n(n+2)}{12}$.`,
                  r`$\text{Var}(Y) = \frac{n}{4}$ (como numa $\text{Bin}(n, 1/2)$).`,
                  r`$\text{Var}(Y) = \frac{n^2}{12}$.`,
                  r`$\text{Var}(Y) = \frac{n(n+1)}{6}$.`
                ],
                correctIndex: 0,
                explanation: r`Observe como a incerteza aleatória sobre $X$ adiciona um termo quadrático $n^2/12$ à variância: $\text{Var}(Y) = \frac{n}{6} + \frac{n^2}{12} = \frac{n(n+2)}{12}$.`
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
                  r`Divida $f(x,y)$ por $f_Y(y) = e^{-y}$: sobra $f(x|y) = \frac{1}{y} e^{-x/y}$ para $x > 0$.`,
                  r`Essa é uma Exponencial de taxa $\lambda = 1/y$, cuja média é $1/\lambda = y$.`
                ],
                options: [
                  r`$X|Y=y \sim \text{Exp}(1/y)$, logo $E[X|Y] = Y$.`,
                  r`$X|Y=y \sim \text{Exp}(y)$, logo $E[X|Y] = 1/Y$.`,
                  r`$X|Y=y \sim \text{Gama}(2, y)$, logo $E[X|Y] = 2/Y$.`,
                  r`$X|Y=y \sim \text{Exp}(1)$, logo $E[X|Y] = 1$.`
                ],
                correctIndex: 0,
                explanation: r`$f(x|y) = \frac{1}{y}e^{-x/y}$ é $\text{Exp}(\text{taxa}=1/y)$, cuja esperança é $y$. Portanto $E[X|Y] = Y$.`
              },
              {
                id: 'p4_cx3_s2',
                title: 'Etapa 2: Calcular E[X], E[Y] e E[XY]',
                prompt: r`Pela Torre, $E[X] = E[E[X|Y]] = E[Y] = 1$. Mas qual é o valor de $E[XY]$?`,
                hints: [
                  r`Use a Torre em $E[XY]$: $E[XY] = E\big[Y \cdot E[X|Y]\big] = E[Y^2]$.`,
                  r`Para $Y \sim \text{Exp}(1)$, $E[Y^2] = \text{Var}(Y) + (E[Y])^2 = 1 + 1 = 2$.`
                ],
                options: [
                  r`$E[XY] = E[Y^2] = 2$.`,
                  r`$E[XY] = E[X]E[Y] = 1$.`,
                  r`$E[XY] = 0$.`,
                  r`$E[XY] = 3$.`
                ],
                correctIndex: 0,
                explanation: r`$E[XY] = E[Y E[X|Y]] = E[Y^2] = 2$. Como $E[X]E[Y] = 1$, temos $\text{Cov}(X,Y) = 2 - 1 = 1 \neq 0$! (Atenção: na Q22d, elas SÃO correlacionadas, apesar da pergunta perguntar "são não correlacionadas?").`
              },
              {
                id: 'p4_cx3_s3',
                title: 'Etapa 3: Independência e Correlação',
                prompt: r`Com base nas etapas anteriores, o que concluímos sobre independência e correlação entre $X$ e $Y$?`,
                hints: [
                  r`$f(x|y) = \frac{1}{y}e^{-x/y}$ depende de $y$, e $\text{Cov}(X,Y) = 1 \neq 0$.`
                ],
                options: [
                  r`$X$ e $Y$ NÃO são independentes e NÃO são não-correlacionadas (pois $\text{Cov}(X,Y) = 1 \neq 0$).`,
                  r`$X$ e $Y$ são dependentes, mas são não-correlacionadas ($\text{Cov} = 0$).`,
                  r`$X$ e $Y$ são independentes e não-correlacionadas.`,
                  r`$X$ e $Y$ são independentes, mas correlacionadas.`
                ],
                correctIndex: 0,
                explanation: r`Como $\text{Cov}(X,Y) = 1 \neq 0$, elas têm correlação positiva (e portanto também não são independentes).`
              }
            ]
          }
        ]
      },
      {
        id: 'p5',
        title: 'Função Característica (FC)',
        listRef: 'Função Característica',
        description: 'Critérios de validade de φ(t), unicidade, momentos pela derivada na origem, somas independentes e o contraexemplo da Cauchy.',
        concepts: [
          {
            title: '1. Definição e Propriedades Essenciais',
            body: r`<p>Para qualquer VA $X$, a Função Característica sempre existe e vale $\varphi_X(t) = E[e^{itX}]$.</p>
            <ul>
              <li>$\varphi_X(0) = 1$ e $|\varphi_X(t)| \le 1$ para todo $t \in \mathbb{R}$.</li>
              <li><strong>Simetria conjugada</strong>: $\varphi_X(-t) = \overline{\varphi_X(t)}$. Se $X$ é simétrica em torno de $0$, $\varphi_X(t)$ é real e par!</li>
              <li><strong>Momentos</strong>: se $E[|X|^k] < \infty$, então $E[X^k] = \frac{\varphi_X^{(k)}(0)}{i^k}$.</li>
              <li><strong>Somas independentes</strong>: $X \perp Y \implies \varphi_{X+Y}(t) = \varphi_X(t)\varphi_Y(t)$. (A recíproca NÃO vale em geral!)</li>
            </ul>`,
            warning: r`Armadilha clássica: se $X \sim \text{Cauchy}(0,1)$, então $\varphi_X(t) = e^{-|t|}$ não é diferenciável em $t=0$ — exatamente porque $E[|X|] = \infty$ (a média não existe!).`
          }
        ],
        fixations: [
          {
            id: 'p5_fix1',
            source: 'Validade de FC',
            prompt: r`Considere as 4 funções: (i) $e^{-t/2}$, (ii) $e^{-ita}$, (iii) $\frac{e^{-t^2/2}}{4}(e^{it}+1)^2$, (iv) $-1 + \frac{\lambda}{\lambda - it}$, quais SÃO Funções Características válidas?`,
            options: [
              r`Apenas (ii) e (iii). Em (i) $|\varphi(t)| > 1$ para $t < 0$; em (iv) $\varphi(0) = 0 \neq 1$.`,
              r`Apenas (i) e (ii).`,
              r`Todas exceto (iv).`,
              r`Apenas (ii), (iii) e (iv).`
            ],
            correctIndex: 0,
            explanation: r`(i) explode quando $t \to -\infty$ (viola $|\varphi(t)| \le 1$). (ii) é degenerada $X = -a$. (iii) é o produto de $e^{-t^2/2}$ ($N(0,1)$) com $\left(\frac{e^{it}+1}{2}\right)^2$ ($\text{Bin}(2, 1/2)$), logo é a FC da soma independente $Z + B$! (iv) tem $\varphi(0) = -1 + 1 = 0 \neq 1$.`
          },
          {
            id: 'p5_fix2',
            source: 'Inversão por Euler',
            prompt: r`Se $\varphi_X(t) = \cos^2 t$, qual é a distribuição discreta de $X$?`,
            options: [
              r`$P(X = -2) = 1/4,\; P(X = 0) = 1/2,\; P(X = 2) = 1/4$.`,
              r`$P(X = -1) = 1/2,\; P(X = 1) = 1/2$.`,
              r`$P(X = 0) = 1/2,\; P(X = 2) = 1/2$.`,
              r`Normal padrão $N(0,1)$.`
            ],
            correctIndex: 0,
            explanation: r`Use Euler: $\cos t = \frac{e^{it}+e^{-it}}{2} \implies \cos^2 t = \frac{1}{4}e^{-2it} + \frac{1}{2}e^{0} + \frac{1}{4}e^{2it}$, que é a FC de $X \in \{-2, 0, 2\}$ com pesos $(1/4, 1/2, 1/4)$.`
          },
          {
            id: 'p5_fix3',
            source: 'Momentos da Normal',
            prompt: r`Para $X \sim N(\mu, \sigma^2)$ (sabendo que para $Z \sim N(0,1)$, $E[Z^3]=0$ e $E[Z^4]=3$), quanto vale $E[X^4]$?`,
            options: [
              r`$\mu^4 + 6\mu^2\sigma^2 + 3\sigma^4$`,
              r`$\mu^4 + 3\sigma^4$`,
              r`$\mu^4 + 4\mu^2\sigma^2 + 3\sigma^4$`,
              r`$\mu^4 + 6\mu\sigma^3 + 3\sigma^4$`
            ],
            correctIndex: 0,
            explanation: r`Escreva $X = \mu + \sigma Z$ e expanda $(\mu + \sigma Z)^4$: os termos ímpares em $Z$ zeram ($E[Z]=E[Z^3]=0$), sobrando $\mu^4 + 6\mu^2\sigma^2 E[Z^2] + \sigma^4 E[Z^4] = \mu^4 + 6\mu^2\sigma^2 + 3\sigma^4$.`
          },
          {
            id: 'p5_fix4',
            source: 'Contraexemplo da Cauchy',
            prompt: r`Para $X_1, \dots, X_n \stackrel{\text{iid}}{\sim} \text{Cauchy}(0,1)$ com $\varphi(t) = e^{-|t|}$, qual é a distribuição da média amostral $\bar{X}_n$ e por que $\varphi_{X+X}(t) = \varphi_X(t)^2$ não prova independência?`,
            options: [
              r`$\bar{X}_n \sim \text{Cauchy}(0,1)$ (não converge em probabilidade!); e $X$ não é independente de si mesma: a propriedade só garante implicação na ida ($X \perp Y \implies$ produto).`,
              r`$\bar{X}_n \stackrel{P}{\to} 0$ pela Lei dos Grandes Números.`,
              r`$\bar{X}_n \sim \text{Cauchy}(0, 1/n)$, logo converge para $0$.`,
              r`$\varphi_{X+X}(t) = e^{-4|t|}$.`
            ],
            correctIndex: 0,
            explanation: r`$\varphi_{\bar{X}_n}(t) = [\varphi_X(t/n)]^n = (e^{-|t|/n})^n = e^{-|t|}$, exatamente $\text{Cauchy}(0,1)$ para todo $n$! E para $X+X = 2X$, $\varphi_{2X}(t) = \varphi_X(2t) = e^{-2|t|} = (e^{-|t|})^2$, mostrando que a fatoração da FC não implica independência.`
          }
        ],
        complexes: [
          {
            id: 'p5_cx1',
            title: 'Função Característica da Laplace e Diferença de Exponenciais',
            represents: 'Arquétipo: Integração complexa e Teorema da Unicidade',
            statement: r`a) Calcule a função característica de $X \sim \text{Laplace}(0, 1/\lambda)$ com densidade $f(x) = \frac{\lambda}{2} e^{-\lambda |x|}$, $x \in \mathbb{R}, \lambda > 0$.
            b) Demonstre que se $Z, W \stackrel{\text{iid}}{\sim} \text{Exp}(\lambda)$, então $Z - W$ tem distribuição Laplace$(0, 1/\lambda)$.`,
            checkpoints: [
              {
                id: 'p5_cx1_s1',
                title: 'Etapa 1: Quebrar a integral da Laplace pelo módulo |x|',
                prompt: r`Como devemos montar $\varphi_X(t) = \int_{-\infty}^\infty e^{itx} \frac{\lambda}{2} e^{-\lambda |x|}\,dx$?`,
                hints: [
                  r`Divida em $(-\infty, 0)$ onde $|x| = -x$ e $(0, \infty)$ onde $|x| = x$, ou use que $\sin(tx)$ é ímpar e $\cos(tx)$ é par.`,
                  r`Pela simetria da densidade: $\varphi_X(t) = \lambda \int_0^\infty \cos(tx) e^{-\lambda x}\,dx = \frac{\lambda}{2}\left[\int_0^\infty e^{-(\lambda - it)x}\,dx + \int_0^\infty e^{-(\lambda + it)x}\,dx\right]$.`
                ],
                options: [
                  r`$\varphi_X(t) = \frac{\lambda}{2}\left(\frac{1}{\lambda - it} + \frac{1}{\lambda + it}\right)$`,
                  r`$\varphi_X(t) = \frac{\lambda}{\lambda - it}$`,
                  r`$\varphi_X(t) = \frac{\lambda}{2}\left(\frac{1}{\lambda - it} - \frac{1}{\lambda + it}\right)$`,
                  r`$\varphi_X(t) = \frac{\lambda^2}{\lambda - t^2}$`
                ],
                correctIndex: 0,
                explanation: r`Separando em $x < 0$ (trocando $x \to -u$) e $x \ge 0$, obtemos a média das integrais de $e^{-(\lambda-it)x}$ e $e^{-(\lambda+it)x}$.`
              },
              {
                id: 'p5_cx1_s2',
                title: 'Etapa 2: Simplificar φ_X(t)',
                prompt: r`Somando as duas frações complexas, qual é a expressão final de $\varphi_X(t)$?`,
                hints: [
                  r`$(\lambda - it)(\lambda + it) = \lambda^2 + t^2$.`,
                  r`No numerador, $(\lambda+it)+(\lambda-it) = 2\lambda$, que cancela o $2$ do denominador.`
                ],
                options: [
                  r`$\varphi_X(t) = \frac{\lambda^2}{\lambda^2 + t^2}$`,
                  r`$\varphi_X(t) = \frac{\lambda}{\lambda^2 + t^2}$`,
                  r`$\varphi_X(t) = \frac{\lambda^2}{\lambda^2 - t^2}$`,
                  r`$\varphi_X(t) = \frac{2\lambda^2}{\lambda^2 + t^2}$`
                ],
                correctIndex: 0,
                explanation: r`$\frac{\lambda}{2}\cdot\frac{2\lambda}{\lambda^2+t^2} = \frac{\lambda^2}{\lambda^2+t^2}$. (Note que é real e par, como esperado de uma VA simétrica em torno de $0$!)`
              },
              {
                id: 'p5_cx1_s3',
                title: 'Etapa 3: Provar que Z - W é Laplace pelo Teorema da Unicidade',
                prompt: r`Sabendo que $\varphi_Z(t) = \frac{\lambda}{\lambda - it}$ para $Z, W \stackrel{\text{iid}}{\sim} \text{Exp}(\lambda)$, como concluímos a segunda parte?`,
                hints: [
                  r`$\varphi_{Z-W}(t) = \varphi_Z(t) \cdot \varphi_{-W}(t) = \varphi_Z(t) \cdot \varphi_W(-t)$.`
                ],
                options: [
                  r`$\varphi_{Z-W}(t) = \frac{\lambda}{\lambda - it}\cdot\frac{\lambda}{\lambda + it} = \frac{\lambda^2}{\lambda^2+t^2}$, que pelo Teorema da Unicidade da FC garante $Z - W \sim \text{Laplace}(0, 1/\lambda)$.`,
                  r`$\varphi_{Z-W}(t) = \frac{\lambda}{\lambda-it} - \frac{\lambda}{\lambda+it}$.`,
                  r`$\varphi_{Z-W}(t) = \left(\frac{\lambda}{\lambda-it}\right)^2$.`,
                  r`Não é possível usar FC porque $Z-W$ pode ser negativa.`
                ],
                correctIndex: 0,
                explanation: r`Pelo Teorema da Unicidade, funções características idênticas implicam mesma distribuição: $Z-W \sim \text{Laplace}(0, 1/\lambda)$.`
              }
            ]
          }
        ]
      },
      {
        id: 'p6',
        title: 'Convergências e Teoremas Limite',
        listRef: 'Convergências e Teoremas Limite',
        description: 'Hierarquia q.c. -> P -> D, Borel-Cantelli, Slutsky, LFGN, TCL, Método Delta e Teorema de Lévy.',
        concepts: [
          {
            title: '1. Hierarquia e Ferramentas de Convergência',
            body: r`<ul>
              <li><strong>Hierarquia</strong>: $\text{q.c.} \implies P \implies D$ (e $D \implies P$ se o limite for constante $c$).</li>
              <li><strong>Borel-Cantelli (q.c.)</strong>: se $\sum P(A_n) < \infty$, então $P(A_n \text{ i.v.}) = 0$. Se $\sum P(A_n) = \infty$ <strong>e os $A_n$ são independentes</strong>, $P(A_n \text{ i.v.}) = 1$.</li>
              <li><strong>Slutsky</strong>: se $X_n \stackrel{D}{\to} X$ e $Y_n \stackrel{P}{\to} c$, então $X_n + Y_n \stackrel{D}{\to} X + c$, $X_n Y_n \stackrel{D}{\to} cX$ e $X_n/Y_n \stackrel{D}{\to} X/c$ ($c \neq 0$).</li>
            </ul>`
          },
          {
            title: '2. LGN, TCL e Método Delta',
            body: r`<ul>
              <li><strong>LGN</strong>: $\bar{X}_n \stackrel{\text{q.c.}}{\to} \mu$ (LFGN se iid com $E|X_1|<\infty$) e para qualquer função contínua $g$, $g(\bar{X}_n) \stackrel{\text{q.c.}}{\to} g(\mu)$ (CMT).</li>
              <li><strong>TCL</strong>: $\sqrt{n}(\bar{X}_n - \mu) \stackrel{D}{\to} N(0, \sigma^2)$.</li>
              <li><strong>Método Delta</strong>: se $\sqrt{n}(\bar{X}_n - \mu) \stackrel{D}{\to} N(0, \sigma^2)$ e $g'(\mu) \neq 0$, então:
                $$\sqrt{n}\big(g(\bar{X}_n) - g(\mu)\big) \stackrel{D}{\longrightarrow} N\big(0,\, [g'(\mu)]^2 \sigma^2\big).$$</li>
            </ul>`,
            intuition: r`O Método Delta é a "Regra da Cadeia da Variância": o desvio padrão assintótico é multiplicado por $|g'(\mu)|$, então a variância assintótica é multiplicada por $[g'(\mu)]^2$!`
          }
        ],
        fixations: [
          {
            id: 'p6_fix1',
            source: 'Convergência em P',
            prompt: r`Se $X_n \stackrel{\text{iid}}{\sim} \text{Exp}(1)$ e $Y_n = X_n / \log n$. Como provamos que $Y_n \stackrel{P}{\to} 0$?`,
            options: [
              r`Calculando diretamente $P(|Y_n| > \varepsilon) = P(X_n > \varepsilon \log n) = e^{-\varepsilon \log n} = n^{-\varepsilon} \to 0$ para todo $\varepsilon > 0$.`,
              r`Aplicando a Lei Forte dos Grandes Números diretamente a $X_n$.`,
              r`Mostrando que $\text{Var}(Y_n) = 1/\log n \to 0$... espere: $1/(\log n)^2$ também funciona por Chebyshev, mas a conta exata $n^{-\varepsilon} \to 0$ é imediata!`,
              r`Pelo Teorema Central do Limite.`
            ],
            correctIndex: 0,
            explanation: r`$P(X_n/\log n > \varepsilon) = P(X_n > \varepsilon \log n) = e^{-\varepsilon \log n} = n^{-\varepsilon} \to 0$ quando $n \to \infty$, para todo $\varepsilon > 0$.`
          },
          {
            id: 'p6_fix2',
            source: 'Borel-Cantelli',
            prompt: r`Se $X_n$ são independentes com $P(X_n=1)=1/n$ e $P(X_n=0)=1-1/n$. Por que $X_n \stackrel{P}{\to} 0$, mas $X_n \not\to 0$ quase certamente?`,
            options: [
              r`$P(|X_n| > \varepsilon) = 1/n \to 0$ (converge em $P$); mas $\sum_{n=1}^\infty P(X_n = 1) = \sum \frac{1}{n} = \infty$ com independência, logo pelo 2º Lema de Borel-Cantelli $X_n=1$ infinitas vezes q.c.!`,
              r`Porque $E[X_n] = 1/n$ não tende a zero.`,
              r`Porque $\sum (1/n)^2 < \infty$.`,
              r`Na verdade converge quase certamente pelo 1º Lema de Borel-Cantelli.`
            ],
            correctIndex: 0,
            explanation: r`A série harmônica $\sum 1/n$ diverge. Como os $X_n$ são independentes, o 2º Lema de Borel-Cantelli garante $P(X_n = 1 \text{ i.v.}) = 1$, impedindo a convergência q.c.`
          },
          {
            id: 'p6_fix3',
            source: 'D sem P',
            prompt: r`Se $X \sim \text{Exp}(2)$ e $X_n \sim \text{Exp}\left(\frac{2n}{n+1}\right)$ são todas INDEPENDENTES. O que ocorre?`,
            options: [
              r`$X_n \stackrel{D}{\to} X$ (pois $F_n(x) \to 1 - e^{-2x}$), mas $X_n \not\stackrel{P}{\to} X$ porque são independentes e $X$ não é degenerada!`,
              r`$X_n \stackrel{D}{\to} X$ e portanto $X_n \stackrel{P}{\to} X$.`,
              r`Não converge nem em distribuição.`,
              r`$X_n \stackrel{\text{q.c.}}{\to} X$.`
            ],
            correctIndex: 0,
            explanation: r`Como $X_n$ e $X$ são independentes, $P(|X_n - X| > \varepsilon)$ não vai a zero ($D \implies P$ só vale quando o limite é uma constante!).`
          },
          {
            id: 'p6_fix4',
            source: 'Extremos Assintóticos',
            prompt: r`Se $X_n \stackrel{\text{iid}}{\sim} U(0,1)$ e $Y_n = \min(X_1,\dots,X_n)$, qual é o limite em distribuição de $U_n = n Y_n$?`,
            options: [
              r`$U_n \stackrel{D}{\to} W \sim \text{Exp}(1)$.`,
              r`$U_n \stackrel{D}{\to} N(0,1)$.`,
              r`$U_n \stackrel{P}{\to} 1$.`,
              r`$U_n \stackrel{D}{\to} U(0,1)$.`
            ],
            correctIndex: 0,
            explanation: r`Para $u > 0$, $P(U_n > u) = P(Y_n > u/n) = (1 - u/n)^n \to e^{-u}$. Logo $F_{U_n}(u) \to 1 - e^{-u}$, que é $\text{Exp}(1)$.`
          },
          {
            id: 'p6_fix5',
            source: 'Média Geométrica',
            prompt: r`Para $X_1, \dots, X_n \stackrel{\text{iid}}{\sim} U(0,1)$, qual é o limite quase certo da média geométrica $G_n = \left(\prod_{k=1}^n X_k\right)^{1/n}$?`,
            options: [
              r`$e^{-1}$ (aplicando $\ln G_n = \frac{1}{n}\sum \ln X_k \stackrel{\text{q.c.}}{\to} E[\ln X_1] = -1$).`,
              r`$1/2$ (igual à média aritmética).`,
              r`$0$.`,
              r`$e^{-1/2}$.`
            ],
            correctIndex: 0,
            explanation: r`$E[\ln X_1] = \int_0^1 \ln x\,dx = -1$. Pela LFGN, $\ln G_n \stackrel{\text{q.c.}}{\to} -1$, e pela continuidade da exponencial, $G_n \stackrel{\text{q.c.}}{\to} e^{-1}$.`
          },
          {
            id: 'p6_fix6',
            source: 'Correção de Continuidade',
            prompt: r`Se $X_k \stackrel{\text{iid}}{\sim} \text{Ber}(0{,}4)$ e queremos aproximar $P\left(\sum_{k=1}^{100} X_k = 50\right)$ pelo TCL. Qual é a montagem correta com correção de continuidade?`,
            options: [
              r`Usar $S_{100} \approx N(40, 24)$ e calcular $P(49{,}5 \le S_{100} \le 50{,}5) = \Phi\left(\frac{10{,}5}{\sqrt{24}}\right) - \Phi\left(\frac{9{,}5}{\sqrt{24}}\right)$.`,
              r`Usar $S_{100} \approx N(40, 24)$ e calcular $P(S_{100} = 50) = 0$.`,
              r`Usar $S_{100} \approx N(40, 24)$ e calcular $\Phi(10/\sqrt{24})$.`,
              r`Usar $N(50, 24)$ sem correção.`
            ],
            correctIndex: 0,
            explanation: r`A média é $np = 40$ e a variância é $np(1-p) = 24$. Para uma probabilidade pontual discreta aproximada pela Normal contínua, usa-se o intervalo $[50-0{,}5,\; 50+0{,}5]$.`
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
                  r`Como são iid com $E[|Z_1|] = 2 < \infty$, aplica-se a Lei Forte dos Grandes Números.`
                ],
                options: [
                  r`Converge quase certamente (e portanto em $P$ e em $D$) para $2$.`,
                  r`Converge apenas em distribuição para $2$.`,
                  r`Converge quase certamente para $1/2$.`,
                  r`Converge em probabilidade para $4$.`
                ],
                correctIndex: 0,
                explanation: r`Pela LFGN, $\bar{Z}_n \stackrel{\text{q.c.}}{\to} E[Z_1] = 2$.`
              },
              {
                id: 'p6_cx1_s2',
                title: 'Etapa 2: Limite de Vₙ via TCL + Slutsky',
                prompt: r`Para $V_n = \frac{\sqrt{n}(Z_1+\dots+Z_n - 2n)}{Z_1^3+\dots+Z_n^3}$, divida numerador e denominador por $n$ para obter $\frac{\sqrt{n}(\bar{Z}_n - 2)}{\frac{1}{n}\sum Z_i^3}$. Qual é o limite de $V_n$?`,
                hints: [
                  r`Pelo TCL, o numerador $\sqrt{n}(\bar{Z}_n - 2) \stackrel{D}{\to} N(0, 4)$.`,
                  r`Pela LFGN, o denominador $\frac{1}{n}\sum Z_i^3 \stackrel{\text{q.c.}}{\to} E[Z_1^3] = 48$.`,
                  r`Pelo Teorema de Slutsky, divida a Normal por $48$: a variância fica $\frac{4}{48^2} = \frac{4}{2304} = \frac{1}{576}$.`
                ],
                options: [
                  r`$V_n \stackrel{D}{\to} N\left(0, \frac{1}{576}\right)$ (desvio padrão $2/48 = 1/24$).`,
                  r`$V_n \stackrel{P}{\to} 0$.`,
                  r`$V_n \stackrel{D}{\to} N(0, 1/12)$.`,
                  r`$V_n \stackrel{D}{\to} N(0, 4/48)$.`
                ],
                correctIndex: 0,
                explanation: r`$\frac{\sqrt{n}(\bar{Z}_n-2)}{\frac{1}{n}\sum Z_i^3} \stackrel{D}{\to} \frac{N(0,4)}{48} \sim N\left(0, \frac{4}{48^2}\right) = N\left(0, \frac{1}{576}\right)$ por Slutsky.`
              },
              {
                id: 'p6_cx1_s3',
                title: 'Etapa 3: Limite de Uₙ = √n(Z̄ₙ² - 4) e sua FC limite',
                prompt: r`Aplicando o Método Delta (ou fatorando $\bar{Z}_n^2 - 4 = (\bar{Z}_n - 2)(\bar{Z}_n + 2)$) em $U_n = \sqrt{n}(\bar{Z}_n^2 - 4)$, qual é o limite em distribuição de $U_n$ e $\lim_{n\to\infty} \varphi_{U_n}(t)$?`,
                hints: [
                  r`Com $g(x) = x^2$, temos $g'(2) = 2(2) = 4$.`,
                  r`Variância assintótica: $[g'(2)]^2 \sigma^2 = 4^2 \cdot 4 = 64$.`,
                  r`A FC de $N(0, \sigma_U^2)$ é $e^{-\sigma_U^2 t^2 / 2}$.`
                ],
                options: [
                  r`$U_n \stackrel{D}{\to} N(0, 64)$ e $\lim \varphi_{U_n}(t) = e^{-32t^2}$ (pelo Teorema da Continuidade de Lévy).`,
                  r`$U_n \stackrel{D}{\to} N(0, 16)$ e $\lim \varphi_{U_n}(t) = e^{-8t^2}$.`,
                  r`$U_n \stackrel{P}{\to} 0$ e $\lim \varphi_{U_n}(t) = 1$.`,
                  r`$U_n \stackrel{D}{\to} N(0, 4)$ e $\lim \varphi_{U_n}(t) = e^{-2t^2}$.`
                ],
                correctIndex: 0,
                explanation: r`Tanto por Método Delta ($[g'(2)]^2\cdot 4 = 16\cdot 4 = 64$) quanto por Slutsky ($\sqrt{n}(\bar{Z}_n-2)\cdot(\bar{Z}_n+2) \stackrel{D}{\to} 4 \cdot N(0,4)$), temos $U_n \stackrel{D}{\to} N(0, 64)$, cuja FC é $e^{-64 t^2 / 2} = e^{-32t^2}$.`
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
                  r`Pelo TCL, $\frac{\sum X_i}{\sqrt{2n}} \stackrel{D}{\to} N(0, 1)$ (pois $\text{Var}(X_1) = 2$).`,
                  r`Pela LFGN + CMT, $\sqrt{\frac{1}{2n}\sum X_i^2} \stackrel{\text{q.c.}}{\to} \sqrt{\frac{2}{2}} = 1$.`
                ],
                options: [
                  r`$Z_n \stackrel{D}{\to} N(0, 1)$.`,
                  r`$Z_n \stackrel{D}{\to} N(0, 2)$.`,
                  r`$Z_n \stackrel{P}{\to} 0$.`,
                  r`$Z_n \stackrel{D}{\to} N(0, 1/2)$.`
                ],
                correctIndex: 0,
                explanation: r`Por Slutsky, $\frac{N(0,1)}{1} \sim N(0,1)$.`
              },
              {
                id: 'p6_cx2_s2',
                title: 'Etapa 2: Média, variância de U(0,θ) e escolha de g(x)',
                prompt: r`Para $X_k \sim U(0,\theta)$, temos $\mu = \theta/2$ e $\sigma^2 = \theta^2/12$. Escrevendo $Y_n = \sqrt{n}\big(g(\bar{X}_n) - g(\mu)\big)$ com $g(x) = \ln(2x/\theta)$, quanto valem $g(\mu)$ e $g'(\mu)$?`,
                hints: [
                  r`$g(\theta/2) = \ln(1) = 0$.`,
                  r`$g'(x) = \frac{d}{dx}\left[\ln x + \ln(2/\theta)\right] = \frac{1}{x}$.`
                ],
                options: [
                  r`$g(\mu) = 0$ e $g'(\mu) = \frac{2}{\theta}$.`,
                  r`$g(\mu) = 0$ e $g'(\mu) = \frac{\theta}{2}$.`,
                  r`$g(\mu) = 1$ e $g'(\mu) = \frac{1}{\theta}$.`,
                  r`$g(\mu) = 0$ e $g'(\mu) = \frac{1}{2\theta}$.`
                ],
                correctIndex: 0,
                explanation: r`$g(\theta/2) = \ln 1 = 0$ e $g'(\theta/2) = \frac{1}{\theta/2} = \frac{2}{\theta}$.`
              },
              {
                id: 'p6_cx2_s3',
                title: 'Etapa 3: Limite em distribuição de Yₙ',
                prompt: r`Aplicando o Método Delta com $\sigma^2 = \theta^2/12$ e $g'(\mu) = 2/\theta$, qual é o limite em distribuição de $Y_n$?`,
                hints: [
                  r`Calcule $[g'(\mu)]^2 \sigma^2 = \left(\frac{2}{\theta}\right)^2 \cdot \frac{\theta^2}{12}$.`
                ],
                options: [
                  r`$Y_n \stackrel{D}{\to} N(0, 1/3)$ (independente de $\theta$!).`,
                  r`$Y_n \stackrel{D}{\to} N(0, \theta^2/12)$.`,
                  r`$Y_n \stackrel{D}{\to} N(0, 4/3)$.`,
                  r`$Y_n \stackrel{D}{\to} N(0, 1/12)$.`
                ],
                correctIndex: 0,
                explanation: r`$\frac{4}{\theta^2} \cdot \frac{\theta^2}{12} = \frac{1}{3}$. O parâmetro $\theta$ cancela completamente — é uma quantidade pivotal assintótica!`
              }
            ]
          }
        ]
      }
    ],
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
          source: 'Conceito · Independência',
          prompt: r`Uma densidade conjunta é dada por $f(x,y) = c\, x y$ na região $0 < x < y < 1$. Sem fazer nenhuma integral, já podemos afirmar que $X$ e $Y$:`,
          options: [
            r`NÃO são independentes, porque o suporte $0 < x < y < 1$ é triangular (não é um retângulo cartesiano).`,
            r`São independentes, porque a expressão $c\, x y$ fatora em função de $x$ vezes função de $y$.`,
            r`São independentes apenas se $c = 8$.`,
            r`Têm covariância igual a zero.`
          ],
          correctIndex: 0,
          explanation: r`A condição de fatoração $f(x,y) = g(x)h(y)$ exige que o suporte seja um retângulo $A \times B$. Em suportes triangulares ($x < y$), $X$ e $Y$ nunca são independentes.`
        },
        {
          id: 'prob_interp_q2',
          source: 'Conceito · Dependência Funcional',
          prompt: r`Se $U$ e $V$ são duas variáveis aleatórias construídas a partir da mesma variável $X$ (por exemplo, $U=X$ e $V=XY$), então:`,
          options: [
            r`Elas PODEM ser independentes probabilisticamente, dependendo das distribuições envolvidas (como no caso $X, Y \in \{-1,1\}$ equiprováveis).`,
            r`Elas são obrigatoriamente dependentes sempre que compartilham $X$.`,
            r`Elas são independentes apenas se $E[X] \neq 0$.`,
            r`Sua covariância nunca pode ser zero.`
          ],
          correctIndex: 0,
          explanation: r`Independência probabilística significa que $P(U=u, V=v) = P(U=u)P(V=v)$, o que pode ocorrer mesmo com $X$ presente nas duas fórmulas.`
        },
        {
          id: 'prob_interp_q3',
          source: 'Conceito · Covariância vs Independência',
          prompt: r`Qual afirmação sobre correlação e independência está CORRETA?`,
          options: [
            r`Independência sempre implica $\text{Cov}(X,Y) = 0$, mas $\text{Cov}(X,Y) = 0$ não garante independência em geral.`,
            r`$\text{Cov}(X,Y) = 0$ sempre implica independência.`,
            r`Se $\rho_{X,Y} = -1$, então $X$ e $Y$ são independentes.`,
            r`Variáveis dependentes sempre têm $\text{Cov}(X,Y) \neq 0$.`
          ],
          correctIndex: 0,
          explanation: r`Covariância zero indica apenas ausência de dependência linear; dependências não lineares continuam possíveis.`
        },
        {
          id: 'prob_interp_q4',
          source: 'Conceito · Jacobiano',
          prompt: r`Ao aplicar o Método do Jacobiano para encontrar a densidade conjunta de $(U,V)$ a partir de $(X,Y)$, qual é o erro mais grave e comum?`,
          options: [
            r`Esquecer de traduzir as desigualdades do suporte de $(x,y)$ para $(u,v)$, ou esquecer o valor absoluto $|J|$.`,
            r`Calcular a integral dupla em $(x,y)$ antes de inverter.`,
            r`Usar derivadas parciais em vez de derivadas ordinárias.`,
            r`Substituir $x$ e $y$ em função de $u$ e $v$.`
          ],
          correctIndex: 0,
          explanation: r`Sem o novo suporte correto em $(u,v)$, os limites das integrais marginais ficam errados; e sem o módulo em $|J|$, a densidade pode ficar negativa.`
        },
        {
          id: 'prob_interp_q5',
          source: 'Conceito · Estatísticas de Ordem',
          prompt: r`Um sistema tem duas baterias independentes com vida $\text{Exp}(\lambda)$ ligadas em <strong>série</strong>. Se uma delas falha, o sistema para. O tempo de vida do sistema segue:`,
          options: [
            r`O mínimo $Y_1 = \min(X_1, X_2) \sim \text{Exp}(2\lambda)$, com vida média menor que a de uma bateria isolada.`,
            r`O máximo $Y_2 = \max(X_1, X_2)$, com vida média maior.`,
            r`A soma $X_1 + X_2 \sim \text{Gama}(2, \lambda)$.`,
            r`$\text{Exp}(\lambda/2)$.`
          ],
          correctIndex: 0,
          explanation: r`Ligação em série corresponde ao mínimo dos tempos de vida, que no modelo Exponencial soma as taxas ($\lambda + \lambda = 2\lambda$).`
        },
        {
          id: 'prob_interp_q6',
          source: 'Conceito · Torre e EVA',
          prompt: r`Na Fórmula EVA, $\text{Var}(Y) = E[\text{Var}(Y|X)] + \text{Var}(E[Y|X])$, o termo $\text{Var}(E[Y|X])$ representa:`,
          options: [
            r`A variabilidade de $Y$ explicada pela variação da média condicional entre diferentes valores de $X$.`,
            r`A variância residual dentro de um único valor fixo de $X$.`,
            r`Um termo que é sempre igual a zero pela Lei da Torre.`,
            r`A covariância entre $X$ e $Y$.`
          ],
          correctIndex: 0,
          explanation: r`Como $E[Y|X]$ é uma variável aleatória função de $X$, sua variância mede quanto o valor esperado de $Y$ oscila conforme $X$ varia.`
        },
        {
          id: 'prob_interp_q7',
          source: 'Conceito · Função Característica',
          prompt: r`A Função Característica da $\text{Cauchy}(0,1)$ é $\varphi(t) = e^{-|t|}$. O fato de não ser diferenciável em $t = 0$ reflete que:`,
          options: [
            r`A distribuição Cauchy não possui esperança finita ($E[|X|] = \infty$), logo não vale $E[X] = \varphi'(0)/i$.`,
            r`A Cauchy não possui Função Característica bem definida.`,
            r`A média da Cauchy é igual a $0$.`,
            r`A Cauchy é uma distribuição discreta.`
          ],
          correctIndex: 0,
          explanation: r`A existência da $k$-ésima derivada de $\varphi(t)$ na origem está ligada à finitude do $k$-ésimo momento absoluto $E[|X|^k]$.`
        },
        {
          id: 'prob_interp_q8',
          source: 'Conceito · Convergências',
          prompt: r`Se uma sequência de variáveis aleatórias satisfaz $X_n \stackrel{D}{\to} 5$ (onde $5$ é uma constante), o que podemos garantir automaticamente?`,
          options: [
            r`Que também vale $X_n \stackrel{P}{\to} 5$, pois convergência em distribuição para uma constante implica convergência em probabilidade.`,
            r`Que também vale $X_n \stackrel{\text{q.c.}}{\to} 5$.`,
            r`Que $X_n$ é igual a $5$ para todo $n$ grande.`,
            r`Nada, pois distribuição nunca implica probabilidade.`
          ],
          correctIndex: 0,
          explanation: r`Quando o limite é degenerado em uma constante $c$, $X_n \stackrel{D}{\to} c \iff X_n \stackrel{P}{\to} c$ (mas ainda não garante convergência quase certa sem condição extra como Borel-Cantelli).`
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
