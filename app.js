const quizData = [
  {
    module: "Aula 1 — Leitura e interpretação de gráficos",
    shortModule: "Aula 1",
    questions: [
      {
        text: "Qual é a principal função de um gráfico?",
        options: [
          { text: "Substituir completamente qualquer explicação escrita.", explanation: "Incorreta. Um gráfico complementa e organiza informações, mas não elimina necessariamente a necessidade de contexto ou explicação." },
          { text: "Comunicar dados de forma clara, objetiva e visual, permitindo comparações e identificação de tendências.", explanation: "Correta. O gráfico transforma dados em uma representação visual que facilita a leitura, a comparação e a percepção de padrões." },
          { text: "Apresentar somente opiniões do autor.", explanation: "Incorreta. Gráficos representam dados; opiniões podem aparecer na interpretação, mas não constituem sua função principal." },
          { text: "Exibir apenas informações numéricas sem contexto.", explanation: "Incorreta. Um bom gráfico inclui elementos como título, eixos, legenda e fonte para contextualizar os números." }
        ],
        correct: 1,
        answerExplanation: "Os gráficos comunicam dados por meio de elementos visuais, verbais e numéricos, favorecendo comparações, identificação de padrões e compreensão de tendências."
      },
      {
        text: "Segundo os três níveis de compreensão gráfica, o que significa “ler além dos dados”?",
        options: [
          { text: "Copiar os números exatamente como aparecem.", explanation: "Incorreta. Isso corresponde apenas à identificação de informações explícitas, própria do primeiro nível." },
          { text: "Comparar duas colunas ou categorias.", explanation: "Incorreta. Comparar e relacionar dados corresponde ao segundo nível: ler entre os dados." },
          { text: "Inferir, interpretar e avaliar criticamente as informações apresentadas.", explanation: "Correta. Ler além dos dados exige interpretação, inferência e avaliação crítica do que o gráfico comunica." },
          { text: "Ignorar a fonte e observar somente as cores.", explanation: "Incorreta. A leitura crítica exige verificar a fonte, o contexto e a organização visual dos dados." }
        ],
        correct: 2,
        answerExplanation: "O terceiro nível vai além da leitura literal: o leitor infere consequências, interpreta tendências e avalia criticamente a confiabilidade e a intenção comunicativa."
      },
      {
        text: "Qual é a função do título em um gráfico?",
        options: [
          { text: "Apresentar claramente o tema ou conteúdo geral representado.", explanation: "Correta. O título orienta o leitor e informa imediatamente sobre o assunto do gráfico." },
          { text: "Explicar o significado das cores e dos símbolos.", explanation: "Incorreta. Essa é a função da legenda." },
          { text: "Indicar a origem dos dados.", explanation: "Incorreta. Essa é a função da fonte." },
          { text: "Mostrar apenas os valores percentuais.", explanation: "Incorreta. Valores percentuais aparecem no corpo, nos eixos ou nos rótulos, não constituem a função do título." }
        ],
        correct: 0,
        answerExplanation: "O título delimita o assunto e oferece ao leitor o contexto geral necessário para interpretar corretamente a representação."
      },
      {
        text: "Qual tipo de gráfico é mais adequado para mostrar a evolução de uma variável ao longo do tempo?",
        options: [
          { text: "Gráfico de setores (pizza).", explanation: "Incorreta. O gráfico de setores é mais adequado para mostrar partes proporcionais de um todo." },
          { text: "Gráfico de linhas.", explanation: "Correta. Linhas evidenciam mudanças, crescimento, queda ou estabilidade ao longo de uma sequência temporal." },
          { text: "Gráfico de barras, obrigatoriamente.", explanation: "Incorreta. Barras podem mostrar períodos, mas sua aplicação principal é comparar categorias; para evolução temporal, linhas são geralmente mais adequadas." },
          { text: "Qualquer gráfico, pois o tipo escolhido não interfere na interpretação.", explanation: "Incorreta. A escolha inadequada pode dificultar ou distorcer a leitura dos dados." }
        ],
        correct: 1,
        answerExplanation: "O gráfico de linhas é especialmente adequado para acompanhar a evolução de uma variável ao longo do tempo."
      },
      {
        text: "Uma leitura crítica de gráficos deve considerar:",
        options: [
          { text: "Somente o valor mais alto apresentado.", explanation: "Incorreta. Um único valor não permite avaliar o conjunto, as tendências nem possíveis distorções." },
          { text: "A confiabilidade da fonte, a escolha do tipo de gráfico e a organização dos elementos visuais.", explanation: "Correta. Esses fatores ajudam a avaliar a qualidade e a intenção comunicativa da representação." },
          { text: "A cor preferida do leitor.", explanation: "Incorreta. Preferência pessoal não substitui análise de fonte, escala, contexto e estrutura." },
          { text: "Apenas se o gráfico é bonito.", explanation: "Incorreta. A estética pode influenciar a percepção, mas a avaliação crítica depende de dados, fonte, escala e contexto." }
        ],
        correct: 1,
        answerExplanation: "A leitura crítica não se limita aos números: ela verifica fonte, intenção, tipo de gráfico, escala, organização visual e possíveis formas de manipulação."
      }
    ]
  },
  {
    module: "Aula 2 — Charges e tirinhas",
    shortModule: "Aula 2",
    questions: [
      {
        text: "Qual definição caracteriza melhor a charge?",
        options: [
          { text: "Narrativa longa, sempre dividida em muitos capítulos.", explanation: "Incorreta. A charge é geralmente breve e visual, não uma narrativa longa." },
          { text: "Gênero jornalístico visual que expressa opinião crítica sobre fatos atuais, sociais ou políticos.", explanation: "Correta. A charge utiliza imagem, humor e ironia para comentar acontecimentos e posições sociais." },
          { text: "Texto científico que apresenta dados estatísticos.", explanation: "Incorreta. A charge pertence ao campo jornalístico e humorístico, não ao gênero científico." },
          { text: "Mensagem sem qualquer posicionamento ideológico.", explanation: "Incorreta. Charges frequentemente defendem ideias, criticam acontecimentos e revelam posicionamentos." }
        ],
        correct: 1,
        answerExplanation: "A charge é um gênero jornalístico visual, frequentemente ligado à atualidade, que utiliza humor, ironia, exagero e crítica."
      },
      {
        text: "Qual característica é típica da tirinha?",
        options: [
          { text: "Narrativa gráfica compacta, geralmente com poucos quadros.", explanation: "Correta. A tirinha costuma apresentar três ou quatro quadros, linguagem acessível e uma situação breve." },
          { text: "Obrigatoriamente um único quadro sobre política nacional.", explanation: "Incorreta. Essa descrição se aproxima mais da charge; a tirinha normalmente usa uma sequência curta de quadros." },
          { text: "Ausência completa de linguagem visual.", explanation: "Incorreta. O sentido da tirinha depende da combinação entre desenhos e palavras." },
          { text: "Uso exclusivo de linguagem acadêmica formal.", explanation: "Incorreta. Tirinhas costumam utilizar linguagem simples, direta e próxima de situações cotidianas." }
        ],
        correct: 0,
        answerExplanation: "A tirinha é uma narrativa gráfica breve, com poucos quadros, que pode provocar humor, reflexão ou crítica sobre temas diversos."
      },
      {
        text: "Qual diferença central entre charge e tirinha?",
        options: [
          { text: "A charge tende a focar fatos atuais e crítica social ou política; a tirinha tende a apresentar narrativa breve sobre temas variados.", explanation: "Correta. Essa distinção considera finalidade, estrutura e relação com a atualidade." },
          { text: "A charge sempre possui quatro quadros e a tirinha apenas um.", explanation: "Incorreta. Em geral ocorre o contrário: a charge costuma ser um quadro e a tirinha uma sequência curta." },
          { text: "A tirinha não pode apresentar crítica social.", explanation: "Incorreta. Tirinhas também podem criticar a sociedade, embora não dependam necessariamente de fatos imediatos." },
          { text: "Não existe nenhuma diferença entre os gêneros.", explanation: "Incorreta. Embora compartilhem humor e linguagem visual, apresentam estruturas e focos distintos." }
        ],
        correct: 0,
        answerExplanation: "A charge é mais ligada à atualidade, opinião e crítica sociopolítica; a tirinha se destaca pela narrativa breve, humor e diversidade temática."
      },
      {
        text: "Interpretar uma charge ou tirinha significa:",
        options: [
          { text: "Apenas identificar as palavras escritas.", explanation: "Incorreta. Isso corresponde a uma leitura literal e incompleta." },
          { text: "Relacionar o conteúdo ao contexto e aos conhecimentos prévios para perceber sentidos implícitos, ironias e críticas.", explanation: "Correta. A interpretação combina o que está explícito com contexto, repertório e inferência." },
          { text: "Desconsiderar imagens e analisar somente a legenda.", explanation: "Incorreta. Imagens, expressões, gestos e símbolos são fundamentais para a construção do sentido." },
          { text: "Aceitar obrigatoriamente a opinião do autor.", explanation: "Incorreta. Interpretar também permite avaliar e questionar criticamente o ponto de vista apresentado." }
        ],
        correct: 1,
        answerExplanation: "Interpretar é ir além da decodificação: envolve contexto, bagagem cultural, inferência, identificação da intenção e análise crítica."
      },
      {
        text: "Por que o repertório sociocultural é importante na leitura de charges e tirinhas?",
        options: [
          { text: "Porque permite reconhecer referências históricas, políticas, culturais e sociais usadas no humor ou na crítica.", explanation: "Correta. Muitas mensagens dependem de conhecimentos prévios para que o leitor compreenda o implícito." },
          { text: "Porque elimina a necessidade de observar os elementos visuais.", explanation: "Incorreta. Repertório e observação visual trabalham juntos." },
          { text: "Porque torna todas as interpretações idênticas.", explanation: "Incorreta. A interpretação pode variar conforme experiências e conhecimentos do leitor." },
          { text: "Porque serve apenas para descobrir o nome do desenhista.", explanation: "Incorreta. A autoria pode ser relevante, mas o repertório é usado principalmente para compreender contexto, ironia e crítica." }
        ],
        correct: 0,
        answerExplanation: "O repertório sociocultural ajuda a reconhecer fatos, discursos, estereótipos, símbolos e referências que sustentam o humor e a crítica."
      }
    ]
  },
  {
    module: "Aula 3 — Organização e argumentação do texto",
    shortModule: "Aula 3",
    questions: [
      {
        text: "Quais são os três pilares estruturais destacados para um texto claro e convincente?",
        options: [
          { text: "Título, legenda e fonte.", explanation: "Incorreta. Esses são elementos comuns de gráficos." },
          { text: "Foco, progressão e fechamento.", explanation: "Correta. O foco mantém o tema; a progressão organiza o raciocínio; o fechamento conclui o percurso argumentativo." },
          { text: "Humor, ironia e caricatura.", explanation: "Incorreta. Esses recursos são associados principalmente às charges." },
          { text: "Alcance, conversão e fidelização.", explanation: "Incorreta. Esses termos pertencem ao uso mercadológico do framework RACES." }
        ],
        correct: 1,
        answerExplanation: "Um texto precisa manter o tema central, desenvolver as ideias logicamente e apresentar uma conclusão que retome e feche o raciocínio."
      },
      {
        text: "Em um texto argumentativo, a tese é:",
        options: [
          { text: "Uma informação secundária sem relação com o tema.", explanation: "Incorreta. A tese é central, não secundária." },
          { text: "A ideia principal ou posição que orienta e dá unidade à argumentação.", explanation: "Correta. A tese delimita o tema e indica o ponto de vista defendido." },
          { text: "A repetição literal da conclusão.", explanation: "Incorreta. A tese orienta o texto desde o início; a conclusão a retoma de modo sintetizado." },
          { text: "Uma lista aleatória de exemplos.", explanation: "Incorreta. Exemplos devem sustentar uma tese, não substituí-la." }
        ],
        correct: 1,
        answerExplanation: "A tese funciona como eixo organizador do texto argumentativo, orientando a seleção e o encadeamento dos argumentos."
      },
      {
        text: "No modelo de Toulmin, qual elemento conecta os dados à afirmação defendida?",
        options: [
          { text: "Garantia.", explanation: "Correta. A garantia explica por que os dados sustentam a afirmação." },
          { text: "Título.", explanation: "Incorreta. O título apresenta o assunto, mas não estabelece a ligação lógica entre evidência e afirmação." },
          { text: "Legenda.", explanation: "Incorreta. A legenda explica símbolos em representações visuais." },
          { text: "Resumo bibliográfico.", explanation: "Incorreta. Esse item não corresponde ao elemento lógico do modelo de Toulmin." }
        ],
        correct: 0,
        answerExplanation: "A garantia torna explícita a relação lógica entre os dados apresentados e a afirmação que o autor deseja sustentar."
      },
      {
        text: "Uma boa conclusão deve:",
        options: [
          { text: "Terminar abruptamente sem retomar o assunto.", explanation: "Incorreta. Isso deixa o texto sem fechamento e prejudica a compreensão." },
          { text: "Copiar integralmente a introdução.", explanation: "Incorreta. Concluir não é repetir; é sintetizar e integrar o percurso argumentativo." },
          { text: "Retomar os pontos centrais, sintetizar os argumentos e oferecer fechamento, podendo abrir nova reflexão.", explanation: "Correta. A conclusão amarra as ideias e mostra o resultado lógico do texto." },
          { text: "Introduzir vários dados novos sem relação com o desenvolvimento.", explanation: "Incorreta. Informações novas e não desenvolvidas enfraquecem o encerramento." }
        ],
        correct: 2,
        answerExplanation: "A conclusão deve sintetizar, retomar a tese à luz dos argumentos e produzir uma sensação de fechamento coerente."
      },
      {
        text: "A frase “O trânsito piorou porque houve aumento no número de veículos particulares” utiliza qual estratégia argumentativa?",
        options: [
          { text: "Comparação.", explanation: "Incorreta. Não há comparação entre duas situações." },
          { text: "Causa e consequência.", explanation: "Correta. A frase relaciona o aumento de veículos à piora do trânsito." },
          { text: "Definição técnica.", explanation: "Incorreta. A frase explica uma relação causal, não define um conceito." },
          { text: "Enumeração sem lógica.", explanation: "Incorreta. Existe uma relação lógica explícita indicada por “porque”." }
        ],
        correct: 1,
        answerExplanation: "A estrutura apresenta um efeito — piora do trânsito — e sua causa — aumento dos veículos particulares."
      },
      {
        text: "Ao conciliar dois pontos de vista diferentes em um parágrafo, o autor deve:",
        options: [
          { text: "Ignorar completamente uma das perspectivas.", explanation: "Incorreta. A conciliação exige reconhecer os argumentos relevantes de ambos os lados." },
          { text: "Reunir aspectos compatíveis, explicitar limites e construir uma síntese equilibrada.", explanation: "Correta. Esse procedimento promove diálogo e fortalece o pensamento crítico." },
          { text: "Trocar de assunto no meio do parágrafo.", explanation: "Incorreta. Isso rompe a unidade temática." },
          { text: "Usar apenas frases emocionais sem argumentos.", explanation: "Incorreta. Uma conciliação consistente requer lógica, conectores e justificativas." }
        ],
        correct: 1,
        answerExplanation: "Um parágrafo conciliador reconhece contribuições e riscos de cada perspectiva, usando conectores e uma síntese coerente."
      }
    ]
  },
  {
    module: "Aula 4 — Estrutura e qualidade do parágrafo",
    shortModule: "Aula 4",
    questions: [
      {
        text: "Por que o parágrafo é considerado uma unidade fundamental de sentido?",
        options: [
          { text: "Porque deve reunir todos os assuntos possíveis em um único bloco.", explanation: "Incorreta. Um parágrafo deve concentrar-se em uma ideia ou enfoque principal." },
          { text: "Porque organiza ideias, promove progressão temática e contribui para a coesão e a coerência do texto.", explanation: "Correta. O parágrafo estrutura a linha temática e articula o desenvolvimento do texto." },
          { text: "Porque dispensa o uso de conectores.", explanation: "Incorreta. Conectores podem ser essenciais para estabelecer relações entre frases e ideias." },
          { text: "Porque pode ser composto apenas por palavras isoladas.", explanation: "Incorreta. Um parágrafo acadêmico exige organização, desenvolvimento e unidade de sentido." }
        ],
        correct: 1,
        answerExplanation: "O parágrafo organiza uma ideia central e seu desenvolvimento, contribuindo para a progressão, a unidade e a clareza do texto."
      },
      {
        text: "Qual é a função da sentença-tópico?",
        options: [
          { text: "Delimitar e apresentar a ideia central do parágrafo.", explanation: "Correta. A sentença-tópico informa o foco que será desenvolvido nas frases seguintes." },
          { text: "Acrescentar uma informação sem relação com o tema.", explanation: "Incorreta. Isso prejudicaria a unidade do parágrafo." },
          { text: "Substituir todos os argumentos e exemplos.", explanation: "Incorreta. Ela apresenta a ideia central, mas precisa ser desenvolvida e sustentada." },
          { text: "Aparecer obrigatoriamente como última palavra do texto.", explanation: "Incorreta. Geralmente aparece no início do parágrafo, embora possa assumir outras posições conforme o gênero." }
        ],
        correct: 0,
        answerExplanation: "A sentença-tópico delimita o assunto do parágrafo e orienta seu desenvolvimento argumentativo."
      },
      {
        text: "Qual alternativa diferencia corretamente coesão e coerência?",
        options: [
          { text: "Coesão é a conexão linguística entre palavras e frases; coerência é a relação lógica e o sentido global entre as ideias.", explanation: "Correta. A coesão aparece nos mecanismos linguísticos; a coerência resulta da harmonia lógica do texto." },
          { text: "Coesão e coerência são exatamente a mesma coisa.", explanation: "Incorreta. São conceitos relacionados, mas distintos." },
          { text: "Coerência depende apenas de pontuação; coesão depende apenas de opinião.", explanation: "Incorreta. A coerência envolve sentido e lógica; a coesão envolve mecanismos de conexão textual." },
          { text: "Um texto coeso sempre será coerente, sem exceções.", explanation: "Incorreta. É possível haver conectores e estrutura gramatical, mas ideias sem relação lógica." }
        ],
        correct: 0,
        answerExplanation: "A coesão articula linguisticamente o texto; a coerência garante que as ideias façam sentido em conjunto."
      },
      {
        text: "Qual é um problema típico de um parágrafo acadêmico mal estruturado?",
        options: [
          { text: "Sentença-tópico clara e vocabulário preciso.", explanation: "Incorreta. Esses são pontos positivos." },
          { text: "Progressão lógica e argumentos fundamentados.", explanation: "Incorreta. Esses elementos fortalecem o parágrafo." },
          { text: "Tema superficial, linguagem vaga, repetição e falta de aprofundamento.", explanation: "Correta. Esses problemas tornam a argumentação frágil e dificultam a compreensão." },
          { text: "Uso adequado de conectores e conclusão coerente.", explanation: "Incorreta. Essas características melhoram a estrutura textual." }
        ],
        correct: 2,
        answerExplanation: "Parágrafos mal estruturados costumam apresentar foco vago, pouca articulação, repetição, informalidade e ausência de fundamentação."
      },
      {
        text: "Por que revisar e reescrever um parágrafo?",
        options: [
          { text: "Para aumentar o número de palavras, mesmo sem necessidade.", explanation: "Incorreta. A revisão busca qualidade, não extensão artificial." },
          { text: "Para identificar e corrigir problemas de clareza, coesão, coerência, formalidade e progressão temática.", explanation: "Correta. A revisão permite ajustar o texto às exigências do gênero e melhorar sua eficácia." },
          { text: "Para retirar todos os conectores.", explanation: "Incorreta. Conectores adequados ajudam na articulação das ideias." },
          { text: "Para tornar o texto obrigatoriamente mais informal.", explanation: "Incorreta. Em textos acadêmicos, a revisão normalmente busca linguagem formal e precisa." }
        ],
        correct: 1,
        answerExplanation: "A reescrita ajuda a tornar o parágrafo mais claro, específico, lógico, coeso e adequado ao contexto acadêmico."
      }
    ]
  },
  {
    module: "Aula 5 — Desinformação e análise de fontes",
    shortModule: "Aula 5",
    questions: [
      {
        text: "Quais critérios ajudam a avaliar a confiabilidade de uma fonte?",
        options: [
          { text: "Autoridade, atualidade, objetividade, referências e veículo de publicação.", explanation: "Correta. Esses critérios permitem avaliar procedência, qualidade e possibilidade de verificação da informação." },
          { text: "Número de emojis, tamanho da manchete e quantidade de compartilhamentos.", explanation: "Incorreta. Popularidade e aparência não garantem veracidade." },
          { text: "Somente a opinião de quem compartilhou.", explanation: "Incorreta. A avaliação exige evidências e verificação independente." },
          { text: "A presença de palavras em letras maiúsculas.", explanation: "Incorreta. Letras maiúsculas podem até indicar sensacionalismo, mas não constituem critério suficiente de confiabilidade." }
        ],
        correct: 0,
        answerExplanation: "Uma fonte confiável deve ser examinada quanto à autoridade, atualidade, objetividade, referências e reputação do veículo."
      },
      {
        text: "O que caracteriza uma fake news?",
        options: [
          { text: "Conteúdo que simula uma notícia verdadeira, mas apresenta informações falsas, distorcidas ou fora de contexto.", explanation: "Correta. A aparência de notícia legítima é usada para dar credibilidade a informações enganosas." },
          { text: "Qualquer texto que apresente uma opinião diferente da sua.", explanation: "Incorreta. Divergência de opinião não significa falsidade." },
          { text: "Somente notícias publicadas em papel.", explanation: "Incorreta. Fake news circulam especialmente em ambientes digitais, mas podem aparecer em diferentes meios." },
          { text: "Toda notícia que contenha números.", explanation: "Incorreta. Dados numéricos podem ser verdadeiros ou falsos; precisam ser verificados." }
        ],
        correct: 0,
        answerExplanation: "Fake news imitam o formato de notícias reais, mas manipulam informações, fontes ou contexto para enganar o leitor."
      },
      {
        text: "Qual conjunto apresenta sinais de alerta para possível desinformação?",
        options: [
          { text: "Fonte oficial, dados específicos e linguagem neutra.", explanation: "Incorreta. Esses elementos tendem a aumentar a confiabilidade, embora ainda devam ser verificados." },
          { text: "Sensacionalismo, falsas autoridades, ausência de fontes e apelo emocional.", explanation: "Correta. Esses recursos são usados com frequência para gerar impacto sem comprovação." },
          { text: "Referências verificáveis e autoria identificada.", explanation: "Incorreta. Autoria e referências verificáveis favorecem a checagem." },
          { text: "Contexto claro e comparação com outros canais confiáveis.", explanation: "Incorreta. Isso faz parte de uma boa prática de verificação." }
        ],
        correct: 1,
        answerExplanation: "Ausência de fontes, autoridade indevida, linguagem alarmista, apelo emocional e dados vagos são indícios comuns de desinformação."
      },
      {
        text: "Por que a manchete “Nevasca histórica deve atingir o Nordeste brasileiro, alerta NASA” é suspeita?",
        options: [
          { text: "Porque toda previsão meteorológica é falsa.", explanation: "Incorreta. Previsões podem ser confiáveis quando produzidas por órgãos competentes e com dados verificáveis." },
          { text: "Porque usa evento incompatível com o contexto regional, linguagem alarmista e uma autoridade inadequada para a previsão meteorológica brasileira.", explanation: "Correta. A combinação de exagero, incompatibilidade climática e uso indevido da NASA reduz a credibilidade." },
          { text: "Porque menciona uma região brasileira.", explanation: "Incorreta. A localização específica, por si só, pode até favorecer a verificação." },
          { text: "Porque possui poucas palavras.", explanation: "Incorreta. O tamanho da manchete não determina sua veracidade." }
        ],
        correct: 1,
        answerExplanation: "A manchete apresenta evento improvável, tom sensacionalista e uso indevido de autoridade científica, sem fonte meteorológica brasileira competente."
      },
      {
        text: "Qual conjunto aumenta a plausibilidade de uma notícia real?",
        options: [
          { text: "Dados objetivos, órgão compatível e linguagem neutra.", explanation: "Correta. Informações específicas, fonte adequada e tom informativo facilitam a verificação." },
          { text: "Pesquisador anônimo, fóruns alternativos e previsões vagas.", explanation: "Incorreta. Esses elementos dificultam a checagem e reduzem a credibilidade." },
          { text: "Expressões alarmistas sem base técnica.", explanation: "Incorreta. O sensacionalismo é um sinal de alerta." },
          { text: "Muitos compartilhamentos em redes sociais.", explanation: "Incorreta. Viralização não comprova veracidade." }
        ],
        correct: 0,
        answerExplanation: "Notícias plausíveis tendem a apresentar dados precisos, fontes verificáveis e compatíveis com o tema, além de linguagem informativa e pouco alarmista."
      }
    ]
  },
  {
    module: "Metodologia RACES — Respostas discursivas",
    shortModule: "RACES",
    questions: [
      {
        text: "Qual é a finalidade da metodologia RACES na educação?",
        options: [
          { text: "Organizar respostas completas, coesas e fundamentadas em evidências textuais.", explanation: "Correta. A metodologia orienta a interpretação da questão e a construção de uma resposta estruturada." },
          { text: "Substituir completamente o estudo do conteúdo.", explanation: "Incorreta. A metodologia organiza a resposta, mas não substitui o estudo prévio." },
          { text: "Ensinar somente publicidade digital.", explanation: "Incorreta. Embora exista uso do acrônimo em marketing, o material aplica RACES à escrita de respostas discursivas." },
          { text: "Produzir respostas sem citar dados ou textos.", explanation: "Incorreta. Uma das etapas é justamente citar evidências que sustentem a resposta." }
        ],
        correct: 0,
        answerExplanation: "Na educação, RACES ajuda o estudante a responder de forma organizada, completa, coerente e apoiada em evidências."
      },
      {
        text: "Qual sequência corresponde ao uso educacional da metodologia RACES?",
        options: [
          { text: "Restate, Answer, Cite, Explain/Elaborate, Summarize.", explanation: "Correta. A sequência orienta reformulação, resposta, evidência, explicação e síntese." },
          { text: "Read, Ask, Copy, Erase, Send.", explanation: "Incorreta. Essa sequência não corresponde ao método apresentado." },
          { text: "Reach, Act, Convert, Engage, Sell.", explanation: "Incorreta. Essa combinação se aproxima do uso em marketing, mas não da aplicação educacional estudada." },
          { text: "Resumo, Análise, Coesão, Exemplo, Sintaxe.", explanation: "Incorreta. Apesar de conter termos relacionados à escrita, não representa o acrônimo usado no método." }
        ],
        correct: 0,
        answerExplanation: "RACES significa: reformular a pergunta, responder, citar evidência, explicar a conexão e sintetizar a resposta."
      },
      {
        text: "Na etapa Cite, o estudante deve:",
        options: [
          { text: "Apresentar uma evidência textual, dado, número ou trecho que sustente a resposta principal.", explanation: "Correta. A evidência confere objetividade e fundamentação à resposta." },
          { text: "Introduzir uma opinião sem relação com o texto.", explanation: "Incorreta. A etapa Cite deve apoiar a resposta com evidência verificável." },
          { text: "Encerrar a resposta sem explicação.", explanation: "Incorreta. O fechamento ocorre na etapa Summarize; depois de citar, ainda é preciso explicar." },
          { text: "Repetir a pergunta palavra por palavra e parar.", explanation: "Incorreta. Reformular pertence à etapa Restate, e a resposta precisa continuar." }
        ],
        correct: 0,
        answerExplanation: "Cite fornece a prova textual ou factual que sustenta a resposta direta apresentada anteriormente."
      },
      {
        text: "Qual é a diferença entre Explain/Elaborate e Summarize?",
        options: [
          { text: "Explain conecta a evidência à resposta e aprofunda a análise; Summarize retoma a ideia central e conclui sem acrescentar dados novos.", explanation: "Correta. Uma etapa desenvolve a lógica; a outra fecha o raciocínio." },
          { text: "Explain apenas repete a pergunta; Summarize apresenta toda a fundamentação.", explanation: "Incorreta. A reformulação ocorre no Restate, e a fundamentação é desenvolvida antes da síntese." },
          { text: "Não existe diferença entre as duas etapas.", explanation: "Incorreta. Elas possuem funções distintas e complementares." },
          { text: "Summarize deve introduzir novas provas que não foram discutidas.", explanation: "Incorreta. A síntese não deve acrescentar informações novas." }
        ],
        correct: 0,
        answerExplanation: "Explain demonstra como a evidência prova ou contextualiza a resposta; Summarize conclui retomando o essencial, sem inserir conteúdo novo."
      }
    ]
  }
];

const quizContainer = document.getElementById("quizContainer");
const quizForm = document.getElementById("quizForm");
const resultButton = document.getElementById("resultButton");
const resultSection = document.getElementById("resultSection");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const progressBar = document.getElementById("progressBar");
const questionCount = document.getElementById("questionCount");
const submitHint = document.getElementById("submitHint");
const installButton = document.getElementById("installButton");
const installDialog = document.getElementById("installDialog");
const closeInstallDialog = document.getElementById("closeInstallDialog");
const installInstructions = document.getElementById("installInstructions");

const flatQuestions = quizData.flatMap((module, moduleIndex) =>
  module.questions.map((question, questionIndex) => ({ ...question, moduleIndex, questionIndex }))
);

const answers = new Map();
let deferredInstallPrompt = null;

function optionLetter(index) {
  return String.fromCharCode(65 + index);
}

function renderQuiz() {
  questionCount.textContent = String(flatQuestions.length);
  progressText.textContent = `0 de ${flatQuestions.length} respondidas`;

  let globalIndex = 0;
  quizContainer.innerHTML = quizData.map((module, moduleIndex) => {
    const questionsHtml = module.questions.map((question, questionIndex) => {
      const currentIndex = globalIndex++;
      const optionsHtml = question.options.map((option, optionIndex) => `
        <label class="option-label" data-option-label="${currentIndex}-${optionIndex}">
          <input type="radio" name="question-${currentIndex}" value="${optionIndex}" data-question-index="${currentIndex}">
          <span><span class="option-letter">${optionLetter(optionIndex)}.</span>${option.text}</span>
        </label>
      `).join("");

      return `
        <article class="question-card" id="question-card-${currentIndex}" data-question-index="${currentIndex}">
          <p class="question-number">Questão ${currentIndex + 1}</p>
          <h3>${question.text}</h3>
          <div class="options-grid">${optionsHtml}</div>
          <div class="feedback" id="feedback-${currentIndex}" hidden></div>
          <div class="question-actions">
            <button class="answer-button" type="button" data-show-answer="${currentIndex}">Exibir resposta correta</button>
          </div>
          <div class="correct-answer-box" id="correct-answer-${currentIndex}" hidden></div>
        </article>
      `;
    }).join("");

    return `
      <section class="module-section" aria-labelledby="module-${moduleIndex}">
        <div class="module-heading">
          <div>
            <p class="eyebrow">Módulo ${moduleIndex + 1}</p>
            <h2 id="module-${moduleIndex}">${module.module}</h2>
            <p>${module.questions.length} questões</p>
          </div>
          <span class="module-badge">${module.shortModule}</span>
        </div>
        ${questionsHtml}
      </section>
    `;
  }).join("");
}

function clearOptionClasses(questionIndex) {
  document.querySelectorAll(`[data-option-label^="${questionIndex}-"]`).forEach(label => {
    label.classList.remove("is-selected", "is-correct", "is-wrong");
  });
}

function handleAnswer(questionIndex, selectedIndex) {
  const question = flatQuestions[questionIndex];
  const isCorrect = selectedIndex === question.correct;
  answers.set(questionIndex, selectedIndex);

  clearOptionClasses(questionIndex);
  const selectedLabel = document.querySelector(`[data-option-label="${questionIndex}-${selectedIndex}"]`);
  selectedLabel.classList.add("is-selected", isCorrect ? "is-correct" : "is-wrong");

  updateProgress();
}

function showAnswerFeedback() {
  flatQuestions.forEach((question, questionIndex) => {
    const selectedIndex = answers.get(questionIndex);
    const isCorrect = selectedIndex === question.correct;
    const feedback = document.getElementById(`feedback-${questionIndex}`);

    feedback.hidden = false;
    feedback.className = `feedback ${isCorrect ? "correct" : "wrong"}`;
    feedback.innerHTML = `
      <strong>${isCorrect ? "Resposta correta." : "Resposta incorreta."}</strong>
      ${question.options[selectedIndex].explanation}
    `;
  });
}

function showCorrectAnswer(questionIndex) {
  const question = flatQuestions[questionIndex];
  const answerBox = document.getElementById(`correct-answer-${questionIndex}`);
  answerBox.hidden = !answerBox.hidden;
  answerBox.innerHTML = `<strong>Resposta correta: ${optionLetter(question.correct)}.</strong> ${question.options[question.correct].text}<br>${question.answerExplanation}`;

  const button = document.querySelector(`[data-show-answer="${questionIndex}"]`);
  button.textContent = answerBox.hidden ? "Exibir resposta correta" : "Ocultar resposta correta";
}

function updateProgress() {
  const answered = answers.size;
  const total = flatQuestions.length;
  const percent = Math.round((answered / total) * 100);

  progressText.textContent = `${answered} de ${total} respondidas`;
  progressFill.style.width = `${percent}%`;
  progressBar.setAttribute("aria-valuenow", String(percent));

  const complete = answered === total;
  resultButton.disabled = !complete;
  submitHint.textContent = complete
    ? "Todas as questões foram respondidas. O resultado está liberado."
    : `Faltam ${total - answered} ${total - answered === 1 ? "questão" : "questões"}.`;

  if (complete) {
    showAnswerFeedback();
  }
}

function getPerformanceMessage(percent) {
  if (percent >= 90) return "Excelente domínio do conteúdo.";
  if (percent >= 75) return "Bom desempenho. Revise apenas os pontos com menor acerto.";
  if (percent >= 60) return "Desempenho satisfatório, mas ainda há conteúdos importantes para revisar.";
  return "Recomenda-se revisar os módulos e refazer o teste.";
}

function showResult() {
  const total = flatQuestions.length;
  let correctAnswers = 0;
  const moduleScores = quizData.map(module => ({ name: module.module, correct: 0, total: module.questions.length }));

  flatQuestions.forEach((question, index) => {
    if (answers.get(index) === question.correct) {
      correctAnswers++;
      moduleScores[question.moduleIndex].correct++;
    }
  });

  const percent = Math.round((correctAnswers / total) * 100);
  const moduleRows = moduleScores.map(score => `
    <div class="module-result-row">
      <span>${score.name}</span>
      <strong>${score.correct}/${score.total}</strong>
    </div>
  `).join("");

  resultSection.hidden = false;
  resultSection.innerHTML = `
    <div class="result-top">
      <div class="score-circle"><div><strong>${percent}%</strong><span>${correctAnswers} de ${total}</span></div></div>
      <div>
        <p class="eyebrow">Resultado final</p>
        <h2>${getPerformanceMessage(percent)}</h2>
        <p>O detalhamento abaixo mostra seu desempenho em cada módulo.</p>
      </div>
    </div>
    <div class="module-results">${moduleRows}</div>
    <div class="result-actions">
      <button class="secondary-button" type="button" id="restartButton">Refazer teste</button>
    </div>
  `;

  document.getElementById("restartButton").addEventListener("click", restartQuiz);
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function restartQuiz() {
  answers.clear();
  quizForm.reset();
  resultSection.hidden = true;
  resultSection.innerHTML = "";
  document.querySelectorAll(".option-label").forEach(label => label.classList.remove("is-selected", "is-correct", "is-wrong"));
  document.querySelectorAll(".feedback, .correct-answer-box").forEach(box => {
    box.hidden = true;
    box.innerHTML = "";
  });
  document.querySelectorAll("[data-show-answer]").forEach(button => button.textContent = "Exibir resposta correta");
  updateProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

quizContainer.addEventListener("change", event => {
  const input = event.target.closest('input[type="radio"][data-question-index]');
  if (!input) return;
  handleAnswer(Number(input.dataset.questionIndex), Number(input.value));
});

quizContainer.addEventListener("click", event => {
  const button = event.target.closest("[data-show-answer]");
  if (!button) return;
  showCorrectAnswer(Number(button.dataset.showAnswer));
});

quizForm.addEventListener("submit", event => {
  event.preventDefault();
  if (answers.size !== flatQuestions.length) return;
  showResult();
});

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function markInstalled() {
  installButton.classList.add("is-installed");
  installButton.textContent = "Aplicativo instalado";
  installButton.disabled = true;
}

function setInstallInstructions() {
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIOS) {
    installInstructions.innerHTML = `
      <p>No iPhone ou iPad:</p>
      <ol>
        <li>Abra esta página no <strong>Safari</strong>.</li>
        <li>Toque no botão <strong>Compartilhar</strong>.</li>
        <li>Escolha <strong>Adicionar à Tela de Início</strong>.</li>
        <li>Confirme em <strong>Adicionar</strong>.</li>
      </ol>
      <p>O aplicativo será instalado com o ícone de coração.</p>
    `;
  } else {
    installInstructions.innerHTML = `
      <p>O navegador ainda não liberou a instalação automática.</p>
      <ol>
        <li>Abra o menu do navegador.</li>
        <li>Procure por <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.</li>
        <li>Confirme a instalação.</li>
      </ol>
      <p>O aplicativo será instalado com o ícone de coração.</p>
    `;
  }
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (isStandalone()) {
    markInstalled();
    return;
  }

  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    return;
  }

  setInstallInstructions();
  installDialog.showModal();
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  markInstalled();
});

closeInstallDialog.addEventListener("click", () => installDialog.close());
installDialog.addEventListener("click", event => {
  const rect = installDialog.getBoundingClientRect();
  const clickedOutside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (clickedOutside) installDialog.close();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.error("Falha ao registrar o service worker:", error);
    });
  });
}

renderQuiz();
updateProgress();
if (isStandalone()) markInstalled();
