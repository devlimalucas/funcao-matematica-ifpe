# Projeto: Funções Matemáticas Interativas - IFPE

## Introdução

Este projeto apresenta **18 funções matemáticas interativas** utilizando HTML, CSS e JavaScript. O objetivo é permitir que usuários visualizem o comportamento de funções matemáticas de forma dinâmica e educativa. Cada função possui uma definição matemática, um exemplo de aplicação real, um campo de input para digitar valores de x e um canvas que desenha a curva correspondente. Ao inserir um valor, o cálculo de f(x) é feito em tempo real, exibido no resultado e marcado no gráfico. O projeto é **responsivo**, acessível e segue as cores institucionais do **IFPE**.

## Estrutura do Projeto

### HTML

O HTML é organizado com um `<header>` contendo o título do projeto e um `<main>` que abriga todas as funções. Cada função está dentro de uma `<div class="funcao">` e contém:

- `<h2>` com o nome da função e sua fórmula
- Parágrafos `<p>` com a **definição matemática** e **aplicação real**
- `<input>` para receber o valor de x
- `<button>` que aciona o cálculo e o desenho
- `<div>` que exibe o resultado
- `<canvas>` de 300x300 pixels que desenha a curva da função

Todos os elementos possuem **IDs únicos**, garantindo que cada função opere de forma independente.

### CSS

O CSS define cores institucionais do IFPE, layout, responsividade e estilo dos inputs, botões e canvas. Principais pontos:

- **Cores**: verde para header, laranja para botões, branco para caixas e cinza para background
- **Layout**: caixas arredondadas com sombra, espaçamento interno adequado, flexbox para inputs e botões
- **Responsividade**: inputs e botões reorganizam-se em telas menores, mantendo a legibilidade

### JavaScript

O JavaScript contém:

1. Um objeto `funcoes` que mapeia cada função matemática por ID.
2. Função `getScale(id)` que define a escala de exibição para cada tipo de função.
3. Função principal `desenharFuncao(id)` que:
   - Lê o valor do input
   - Valida a entrada (evitando log de números ≤ 0 ou raiz de negativos)
   - Calcula f(x)
   - Desenha os eixos e a curva no canvas
   - Marca o ponto calculado no gráfico

As funções implementadas são:

- Afim: f(x) = 2x + 3  
- Quadrática: f(x) = x²  
- Modular: f(x) = |x|  
- Exponencial: f(x) = 2^x  
- Logarítmica: f(x) = log(x)  
- Seno: f(x) = sin(x)  
- Cosseno: f(x) = cos(x)  
- Tangente: f(x) = tan(x)  
- Raiz: f(x) = √x  
- Constante: f(x) = 5  
- Crescente: f(x) = x  
- Decrescente: f(x) = -x  
- Par: f(x) = x²  
- Ímpar: f(x) = x³  
- Composta: f(x) = (2x+1)²  
- Sobrejetiva: f(x) = x² (domínio completo)  
- Injetiva: f(x) = 2x+1  
- Bijetora: f(x) = x+1  

O código também inclui proteção para valores inválidos, limites para funções que crescem rapidamente (como tangente e exponencial), e destaca o ponto do usuário em azul no gráfico.

### Aplicações Reais das Funções

| Função      | Aplicação Real                                                     |
| ----------- | ------------------------------------------------------------------ |
| Afim        | Ajuste de UI, proporções, gráficos lineares                        |
| Quadrática  | Trajetórias de projéteis, animações parabólicas                    |
| Modular     | Distância entre pontos, colisões em jogos                          |
| Exponencial | Crescimento populacional, juros compostos, aceleração de animações |
| Logarítmica | Escalas logarítmicas, compressão de dados, medição de intensidade  |
| Seno        | Movimento oscilatório, ondas sonoras, rotação de elementos         |
| Cosseno     | Rotação de elementos, gráficos circulares, ângulos                 |
| Tangente    | Ângulos inclinados, simulação de perspectivas                      |
| Raiz        | Distâncias, gráficos de dispersão, suavização de movimentos        |
| Constante   | Valores fixos, margens, limites de UI                              |
| Crescente   | Barras de progresso, escalas de zoom                               |
| Decrescente | Fade out, barras invertidas                                        |
| Par         | Simetria de elementos, colisões simétricas                         |
| Ímpar       | Alternância de direção, rotação em jogos                           |
| Composta    | Processamento em etapas, efeitos visuais complexos                 |
| Sobrejetiva | Cobertura completa em gráficos e dashboards                        |
| Injetiva    | IDs únicos, mapeamento exclusivo                                   |
| Bijetora    | Mapeamento completo, conversão de escalas, coordenadas             |

## Conclusão

O projeto demonstra como funções matemáticas podem ser **interativas, visuais e aplicáveis em situações reais**, como desenvolvimento web, jogos, física e interfaces. A combinação de **HTML, CSS e Canvas** permite criar visualizações dinâmicas, responsivas e educativas, tornando conceitos matemáticos abstratos mais concretos e compreensíveis.
