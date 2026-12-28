/* Projetos práticos: os temas e o que cada matéria pede. Lido depois dos módulos.

   temas:      situações reais. Todos têm registos com um texto, um grupo, um valor e uma data, para qualquer matéria
               se poder aplicar a qualquer tema. O cálculo e a decisão são próprios de cada um.
               `ex` são pares [argumento, resultado]; o validar.py confirma-os com ferramentas/solucoes/projetos.py.
   requisitos: por módulo, `base` entra sempre e uma das `opcoes` é escolhida ao acaso.

   Nos textos, {reg}, {regs}, {um}, {o}, {os}, {var}, {grupo}, {grupos}, {ctexto}, {cvalor}, {g1} e {api} são trocados pelas palavras do tema. A lista está em palavrasDoTema, no index.html. */

CURSO.projetos = {
  temas: [
    {
      id: "despesas", titulo: "Para onde vai o dinheiro da casa", fem: true, reg: "despesa", regs: "despesas", var: "despesas",
      grupo: "categoria", grupos: "categorias", campos: ["descricao", "categoria", "euros"], unidade: "euros",
      problema: "Três pessoas dividem casa e ninguém sabe ao certo quanto se gasta por mês, nem em quê. Guardam talões numa gaveta e discutem no dia 30. O teu programa junta as despesas e responde: quanto se gastou, em que categoria, e quanto cabe a cada um.",
      linhas: [["supermercado", "comida", 84, "2026-03-02"], ["renda", "casa", 750, "2026-03-03"], ["eletricidade", "casa", 61, "2026-03-09"], ["jantar fora", "comida", 45, "2026-03-14"], ["passe", "transportes", 40, "2026-03-15"]],
      calculo: { f: "parte_de_cada", p: "euros", texto: "quanto paga cada uma das três pessoas, arredondado a duas casas", ex: [[84, 28], [100, 33.33]] },
      decisao: { f: "tamanho_despesa", p: "euros", texto: "`\"pequena\"` abaixo de 20 €, `\"normal\"` de 20 € até 100 € inclusive, `\"grande\"` acima disso", ex: [[19, "pequena"], [100, "normal"], [101, "grande"]] },
      api: "o câmbio do dia, para mostrar os totais também noutra moeda",
      extras: ["Calcula quem deve a quem no fim do mês, a partir de um campo com quem pagou.", "Define um limite por categoria e avisa quando faltar menos de 10% para lá chegar."]
    },
    {
      id: "treinos", titulo: "Diário de treinos que diz se estás a cumprir", fem: false, reg: "treino", regs: "treinos", var: "treinos",
      grupo: "modalidade", grupos: "modalidades", campos: ["descricao", "modalidade", "minutos"], unidade: "minutos",
      problema: "Quem começa a treinar desiste muitas vezes por não ver progresso. Uma pessoa quer cumprir 150 minutos por semana e aponta os treinos no telemóvel, sem nunca os somar. O teu programa mostra o tempo por modalidade e quanto falta para o objetivo.",
      linhas: [["volta ao parque", "corrida", 35, "2026-03-02"], ["série de costas", "natação", 45, "2026-03-04"], ["subidas", "corrida", 25, "2026-03-05"], ["passeio à praia", "bicicleta", 90, "2026-03-07"], ["treino livre", "natação", 40, "2026-03-11"]],
      calculo: { f: "percentagem_do_objetivo", p: "minutos", texto: "que percentagem dos 150 minutos da semana representa esse tempo, arredondada às unidades", ex: [[45, 30], [90, 60]] },
      decisao: { f: "esforco", p: "minutos", texto: "`\"leve\"` abaixo de 30 minutos, `\"moderado\"` de 30 até 60 inclusive, `\"longo\"` acima disso", ex: [[29, "leve"], [60, "moderado"], [61, "longo"]] },
      api: "a previsão do tempo, para sugerir os dias bons para treinar na rua",
      extras: ["Mostra a maior sequência de dias seguidos com treino.", "Compara cada semana com a anterior e diz se subiu ou desceu."]
    },
    {
      id: "energia", titulo: "Que aparelhos fazem subir a conta da luz", fem: true, reg: "medição", regs: "medições", var: "medicoes",
      grupo: "divisão", grupos: "divisões", campos: ["aparelho", "divisao", "kwh"], unidade: "kWh",
      problema: "A conta da luz subiu e ninguém em casa sabe porquê. Uma tomada com medidor custa pouco e dá o consumo de cada aparelho, mas os números soltos não dizem nada. O teu programa mostra que aparelhos e que divisões gastam mais, e quanto isso custa.",
      linhas: [["frigorífico", "cozinha", 32, "2026-03-31"], ["termoacumulador", "casa de banho", 95, "2026-03-31"], ["forno", "cozinha", 18, "2026-03-31"], ["televisão", "sala", 11, "2026-03-31"], ["aquecedor", "sala", 64, "2026-03-31"]],
      calculo: { f: "custo_energia", p: "kwh", texto: "o custo em euros a 0,20 € por kWh, arredondado a duas casas", ex: [[32, 6.4], [95, 19]] },
      decisao: { f: "nivel_consumo", p: "kwh", texto: "`\"baixo\"` abaixo de 15 kWh, `\"médio\"` de 15 até 50 inclusive, `\"alto\"` acima disso", ex: [[14, "baixo"], [50, "médio"], [51, "alto"]] },
      api: "a temperatura de cada dia, para ver se o consumo sobe com o frio",
      extras: ["Calcula quanto se poupava num ano se o aparelho que mais gasta trabalhasse menos 20%.", "Aceita um tarifário com dois preços, um de dia e outro de noite."]
    },
    {
      id: "vendas", titulo: "Caixa de uma banca de mercado", fem: true, reg: "venda", regs: "vendas", var: "vendas",
      grupo: "secção", grupos: "secções", campos: ["produto", "seccao", "euros"], unidade: "euros",
      problema: "Uma banca de mercado aponta as vendas num caderno e só no fim do mês descobre o que correu bem. Quem lá trabalha quer saber, todos os dias, o que se vendeu mais e que secção compensa. O teu programa fecha a caixa do dia em segundos.",
      linhas: [["laranjas", "fruta", 46, "2026-03-07"], ["pão de centeio", "padaria", 72, "2026-03-07"], ["morangos", "fruta", 58, "2026-03-07"], ["couves", "legumes", 21, "2026-03-07"], ["broa", "padaria", 33, "2026-03-14"]],
      calculo: { f: "sem_iva", p: "euros", texto: "o valor sem IVA de um preço que já inclui 6%, arredondado a duas casas", ex: [[106, 100], [46, 43.4]] },
      decisao: { f: "procura", p: "euros", texto: "`\"fraca\"` abaixo de 30 €, `\"boa\"` de 30 € até 60 € inclusive, `\"excelente\"` acima disso", ex: [[29, "fraca"], [60, "boa"], [61, "excelente"]] },
      api: "a previsão do tempo do dia de mercado, para decidir quanto levar",
      extras: ["Sugere a quantidade a levar no próximo mercado a partir da média dos anteriores.", "Regista também o que sobrou e mostra que produtos dão mais desperdício."]
    },
    {
      id: "horas", titulo: "Folha de horas de quem trabalha por conta própria", fem: true, reg: "tarefa", regs: "tarefas", var: "tarefas",
      grupo: "cliente", grupos: "clientes", campos: ["tarefa", "cliente", "horas"], unidade: "horas",
      problema: "Quem trabalha por conta própria perde dinheiro quando fatura de memória. Uma tradutora tem três clientes, cobra à hora e no fim do mês reconstrói o tempo pelos emails. O teu programa diz quantas horas cobrar a cada cliente, e quanto.",
      linhas: [["traduzir contrato", "Notária Lima", 6, "2026-03-02"], ["rever manual", "Oficina Norte", 9, "2026-03-04"], ["legendas", "Estúdio Mar", 4, "2026-03-05"], ["corrigir contrato", "Notária Lima", 2, "2026-03-06"], ["novo capítulo", "Oficina Norte", 7, "2026-03-10"]],
      calculo: { f: "a_faturar", p: "horas", texto: "o valor a faturar, a 25 € por hora", ex: [[6, 150], [9, 225]] },
      decisao: { f: "tipo_trabalho", p: "horas", texto: "`\"rápido\"` abaixo de 3 horas, `\"meio dia\"` de 3 até 5 inclusive, `\"dia inteiro\"` acima disso", ex: [[2, "rápido"], [5, "meio dia"], [6, "dia inteiro"]] },
      api: "os feriados do ano, para não os contar nos prazos de entrega",
      extras: ["Gera o texto de um resumo mensal pronto a enviar a cada cliente.", "Compara o tempo previsto com o tempo gasto, para orçamentar melhor da próxima vez."]
    },
    {
      id: "estudo", titulo: "Plano de estudo que mostra o que está para trás", fem: true, reg: "sessão", regs: "sessões", var: "sessoes",
      grupo: "disciplina", grupos: "disciplinas", campos: ["tema", "disciplina", "minutos"], unidade: "minutos",
      problema: "Antes dos exames, estuda-se o que se gosta e foge-se ao resto. Um estudante aponta as sessões de estudo mas não vê que uma disciplina ficou esquecida. O teu programa mostra o tempo por disciplina e onde está o buraco.",
      linhas: [["derivadas", "Matemática", 50, "2026-03-02"], ["Os Maias", "Português", 30, "2026-03-03"], ["probabilidades", "Matemática", 75, "2026-03-05"], ["ótica", "Física", 20, "2026-03-06"], ["gramática", "Português", 40, "2026-03-08"]],
      calculo: { f: "pausas", p: "minutos", texto: "quantas pausas cabem na sessão, uma por cada 25 minutos completos", ex: [[50, 2], [74, 2]] },
      decisao: { f: "avaliar_sessao", p: "minutos", texto: "`\"curta\"` abaixo de 25 minutos, `\"boa\"` de 25 até 60 inclusive, `\"demasiado longa\"` acima disso", ex: [[24, "curta"], [60, "boa"], [61, "demasiado longa"]] },
      api: "os feriados do ano, para contar os dias livres até ao exame",
      extras: ["Recebe a data de cada exame e sugere o que estudar hoje.", "Marca quando um tema deve ser revisto: um, três e sete dias depois."]
    },
    {
      id: "avarias", titulo: "Avarias de uma escola, da queixa à reparação", fem: true, reg: "avaria", regs: "avarias", var: "avarias",
      grupo: "sala", grupos: "salas", campos: ["equipamento", "sala", "dias"], unidade: "dias",
      problema: "Numa escola, as avarias comunicam-se por conversa de corredor e algumas perdem-se. A direção não sabe quanto demora uma reparação nem que salas dão mais problemas. O teu programa regista as avarias, mostra as salas críticas e as que passaram o prazo.",
      linhas: [["projetor", "B12", 4, "2026-03-02"], ["estore", "A03", 12, "2026-03-03"], ["computador", "B12", 7, "2026-03-05"], ["tomada", "C01", 1, "2026-03-06"], ["aquecedor", "A03", 9, "2026-03-09"]],
      calculo: { f: "custo_reparacao", p: "dias", texto: "o custo em euros: 20 € de deslocação mais 15 € por dia", ex: [[12, 200], [1, 35]] },
      decisao: { f: "estado_prazo", p: "dias", texto: "`\"rápida\"` abaixo de 3 dias, `\"no prazo\"` de 3 até 5 inclusive, `\"atrasada\"` acima disso", ex: [[2, "rápida"], [5, "no prazo"], [6, "atrasada"]] },
      api: "os feriados do ano, para contar só os dias úteis",
      extras: ["Acrescenta uma prioridade e mostra primeiro o que é urgente.", "Descobre os equipamentos que avariam mais de uma vez e sugere substituí-los."]
    },
    {
      id: "viagens", titulo: "Mapa de quilómetros para reembolso", fem: true, reg: "viagem", regs: "viagens", var: "viagens",
      grupo: "carro", grupos: "carros", campos: ["destino", "carro", "km"], unidade: "quilómetros",
      problema: "Uma associação de apoio domiciliário paga os quilómetros a quem usa o próprio carro. O mapa é feito à mão, atrasa-se e tem enganos. O teu programa junta as viagens do mês e calcula quanto pagar por cada carro, sem contas à mão.",
      linhas: [["centro de saúde", "Clio", 14, "2026-03-02"], ["hospital", "Corsa", 52, "2026-03-03"], ["farmácia", "Clio", 6, "2026-03-03"], ["consulta no Porto", "Ibiza", 118, "2026-03-05"], ["lar", "Corsa", 23, "2026-03-09"]],
      calculo: { f: "reembolso", p: "km", texto: "o valor a pagar, a 0,40 € por km, arredondado a duas casas", ex: [[14, 5.6], [118, 47.2]] },
      decisao: { f: "tipo_viagem", p: "km", texto: "`\"local\"` abaixo de 20 km, `\"regional\"` de 20 até 100 inclusive, `\"longa\"` acima disso", ex: [[19, "local"], [100, "regional"], [101, "longa"]] },
      api: "a previsão do tempo no destino, para planear o dia seguinte",
      extras: ["Deteta viagens repetidas no mesmo dia, para o mesmo destino e com o mesmo carro.", "Avisa quando um carro está a chegar aos quilómetros da revisão."]
    },
    {
      id: "desperdicio", titulo: "Reduzir o desperdício de uma cozinha", fem: true, reg: "perda", regs: "perdas", var: "perdas",
      grupo: "motivo", grupos: "motivos", campos: ["produto", "motivo", "gramas"], unidade: "gramas",
      problema: "Uma cantina deita fora comida todos os dias e só se dá conta quando compra outra vez. Pesar o que vai para o lixo é fácil; perceber o padrão não é. O teu programa mostra o que se perde mais, porquê, e quanto isso representa.",
      linhas: [["arroz", "sobrou", 2400, "2026-03-02"], ["alface", "estragou-se", 900, "2026-03-02"], ["sopa", "sobrou", 3100, "2026-03-03"], ["iogurtes", "fora de prazo", 750, "2026-03-04"], ["tomate", "estragou-se", 1300, "2026-03-05"]],
      calculo: { f: "refeicoes_perdidas", p: "gramas", texto: "a quantas refeições completas de 400 g corresponde essa perda", ex: [[2400, 6], [900, 2]] },
      decisao: { f: "gravidade", p: "gramas", texto: "`\"ligeira\"` abaixo de 1000 g, `\"a vigiar\"` de 1000 g até 3000 g inclusive, `\"grave\"` acima disso", ex: [[999, "ligeira"], [3000, "a vigiar"], [3001, "grave"]] },
      api: "os feriados do ano, para prever os dias com menos pessoas",
      extras: ["Associa um preço por quilo a cada produto e mostra a perda em euros.", "Compara os dias da semana e sugere em que dia cozinhar menos."]
    },
    {
      id: "recolha", titulo: "Recolha de alimentos de uma associação", fem: true, reg: "doação", regs: "doações", var: "doacoes",
      grupo: "ponto de recolha", grupos: "pontos de recolha", campos: ["produto", "ponto", "quilos"], unidade: "quilos",
      problema: "Uma associação recolhe alimentos em vários pontos da cidade e distribui cabazes ao sábado. Os voluntários precisam de saber quanto há, de onde veio e quantos cabazes dá para fazer. O teu programa responde antes de a carrinha sair.",
      linhas: [["arroz", "Mercado", 48, "2026-03-02"], ["massa", "Escola", 35, "2026-03-02"], ["feijão", "Mercado", 22, "2026-03-03"], ["leite", "Junta", 60, "2026-03-04"], ["batatas", "Escola", 80, "2026-03-05"]],
      calculo: { f: "cabazes", p: "quilos", texto: "quantos cabazes completos de 8 kg se fazem com essa quantidade", ex: [[48, 6], [35, 4]] },
      decisao: { f: "transporte", p: "quilos", texto: "`\"a pé\"` abaixo de 10 kg, `\"carro\"` de 10 até 50 inclusive, `\"carrinha\"` acima disso", ex: [[9, "a pé"], [50, "carro"], [51, "carrinha"]] },
      api: "a previsão do tempo para sábado, para preparar a distribuição",
      extras: ["Guarda a validade de cada produto e põe primeiro o que acaba mais cedo.", "Reparte os produtos por cabazes iguais e mostra o que sobra."]
    },
    {
      id: "rega", titulo: "Rega de uma horta comunitária", fem: true, reg: "rega", regs: "regas", var: "regas",
      grupo: "cultura", grupos: "culturas", campos: ["canteiro", "cultura", "litros"], unidade: "litros",
      problema: "Numa horta partilhada por vinte famílias, uns canteiros levam água a mais e outros secam. A água é paga em conjunto e a conta gera discussões. O teu programa regista as regas, mostra o consumo por cultura e o custo de cada uma.",
      linhas: [["canteiro 1", "tomate", 40, "2026-06-01"], ["canteiro 2", "alface", 15, "2026-06-01"], ["canteiro 3", "tomate", 55, "2026-06-02"], ["canteiro 4", "feijão", 25, "2026-06-03"], ["canteiro 5", "alface", 18, "2026-06-04"]],
      calculo: { f: "regadores", p: "litros", texto: "quantos regadores de 10 litros é preciso encher, contando o último mesmo que não vá cheio", ex: [[40, 4], [15, 2]] },
      decisao: { f: "avaliar_rega", p: "litros", texto: "`\"pouca\"` abaixo de 20 litros, `\"certa\"` de 20 até 45 inclusive, `\"a mais\"` acima disso", ex: [[19, "pouca"], [45, "certa"], [46, "a mais"]] },
      api: "a chuva prevista, para não regar na véspera",
      extras: ["Define de quantos em quantos dias se rega cada cultura e mostra o que há para regar hoje.", "Compara o consumo com a colheita e descobre que cultura rende mais por litro."]
    },
    {
      id: "leituras", titulo: "Clube de leitura de uma biblioteca", fem: true, reg: "leitura", regs: "leituras", var: "leituras",
      grupo: "género", grupos: "géneros", campos: ["livro", "genero", "paginas"], unidade: "páginas",
      problema: "Uma biblioteca de bairro tem um clube de leitura e escolhe os livros seguintes por palpite. As fichas dizem o que cada pessoa leu, mas ninguém as cruza. O teu programa mostra que géneros se leem mais e ajuda a escolher a próxima compra.",
      linhas: [["Ensaio sobre a Cegueira", "romance", 310, "2026-03-02"], ["Mensagem", "poesia", 96, "2026-03-04"], ["O Crime do Padre Amaro", "romance", 480, "2026-03-09"], ["O Mandarim", "novela", 128, "2026-03-11"], ["Sonetos", "poesia", 150, "2026-03-15"]],
      calculo: { f: "dias_de_leitura", p: "paginas", texto: "quantos dias demora a ler, a 30 páginas por dia, contando o último mesmo que incompleto", ex: [[310, 11], [96, 4]] },
      decisao: { f: "tamanho_livro", p: "paginas", texto: "`\"curto\"` abaixo de 120 páginas, `\"médio\"` de 120 até 350 inclusive, `\"longo\"` acima disso", ex: [[119, "curto"], [350, "médio"], [351, "longo"]] },
      api: "os dados de um livro a partir do ISBN",
      extras: ["Sugere um livro do género preferido de cada pessoa que ela ainda não tenha lido.", "Regista empréstimos e avisa quem passou o prazo de devolução."]
    }
  ],
  requisitos: {
    1: { base: "Cria uma pasta só para este projeto, com um ambiente virtual lá dentro, e corre o programa a partir do terminal.",
      opcoes: ["Escreve num ficheiro `LEIA-ME.txt` os comandos, por ordem, para outra pessoa correr o teu programa num computador novo.", "Experimenta cada linha no REPL antes de a passares para o ficheiro."] },
    2: { base: "Guarda os dados de {um} {reg} em variáveis com nomes claros e mostra-os numa só linha, com uma f-string.",
      opcoes: ["Limpa o texto que a pessoa escreve: sem espaços nas pontas e com a primeira letra em maiúscula.", "Mostra um cabeçalho com o nome do projeto e, por baixo, uma linha de `=` com o mesmo comprimento."] },
    3: { base: "Separa contas de ecrã: as funções que calculam devolvem o resultado com `return`, e só uma função usa `print`.",
      opcoes: ["Dá um valor por omissão a um parâmetro que quase nunca muda e mostra as duas formas de chamar a função.", "Escreve pelo menos três testes com `assert`: um caso normal, um limite e um que já te tenha falhado."] },
    4: { base: "Recusa dados inválidos à entrada: um valor negativo ou um texto vazio levanta `ValueError` com uma mensagem que diz o que está mal.",
      opcoes: ["Testa todas as fronteiras da classificação: o valor exato, um abaixo e um acima.", "Escreve uma função que devolve `True` só quando {um} {reg} merece atenção, com duas condições ligadas por `and` ou `or`."] },
    5: { base: "Deixa introduzir vários registos seguidos, sem limite, até a pessoa escrever `fim`, e mostra quantos foram, a soma e o maior valor.",
      opcoes: ["Mostra um gráfico de barras em texto, com um `#` por cada parte do valor, a uma escala que caiba no ecrã.", "Quando o valor não for um número, volta a perguntar em vez de acabar o programa."] },
    6: { base: "Guarda {os} {regs} numa lista e mostra-{os} por ordem de valor, do maior para o menor, sem alterar a lista original.",
      opcoes: ["Aceita {um} {reg} escrit{o} numa só linha, com os campos separados por `;`, e separa-os com `split`.", "Mostra uma tabela numerada e alinhada, com `enumerate`, e pagina-a de três em três linhas."] },
    7: { base: "Agrupa {os} {regs} por {grupo} num dicionário e mostra, para cada chave, quantos registos há, a soma e a média.",
      opcoes: ["Com conjuntos, compara dois meses e diz que {grupos} apareceram de novo e quais desapareceram.", "Cria um índice, num dicionário, que encontra logo {os} {regs} de uma data."] },
    8: { base: "Escreve uma função `filtrar({var}, *condicoes)` que devolve só o que cumpre todas as condições, passadas como funções.",
      opcoes: ["Permite escolher a ordem do relatório com um argumento só por nome, por exemplo `ordenar_por=\"{cvalor}\"`.", "Põe anotações de tipo e docstring em todas as funções, e deixa o `ruff` sem avisos."] },
    9: { base: "Escolhe como guardas os valores para as contas darem certo ao fim de mil registos (`int` ou `Decimal`), e explica a escolha num comentário.",
      opcoes: ["Distingue um valor em falta (`None`) de um zero verdadeiro, no cálculo e no que mostras.", "Compara textos sem ligar a maiúsculas nem a espaços a mais, para {g1} não aparecer duas vezes no resumo."] },
    10: { base: "Cria uma exceção `RegistoInvalido` e usa-a em tudo o que lê dados. O programa principal apanha-a, diz o que falhou e continua.",
      opcoes: ["Garante com `finally`, ou com um `with`, que o que abriste fica fechado mesmo quando há um erro.", "Escreve um teste para cada tipo de erro, com `pytest.raises` e a mensagem esperada."] },
    11: { base: "Antes de programar, escreve numa página: quem usa, o que entra, o que sai, três exemplos e o que fica de fora desta versão.",
      opcoes: ["Dá ao programa uma `main(argv)` que devolve 0 quando corre bem e outro número quando falha.", "Escreve primeiro o esqueleto, só com nomes e docstrings, e guarda-o num commit antes de o preencheres."] },
    12: { base: "Lê os dados do CSV e guarda o resumo num JSON, sempre com `encoding=\"utf-8\"`. Uma linha estragada não pode parar o programa.",
      opcoes: ["Regista com `logging` quantas linhas leste, quantas recusaste e porquê.", "Trabalha com todos os CSV de uma pasta, encontrados com `pathlib`, e soma-os num só resumo."] },
    13: { base: "Divide o programa em três módulos, um que lê, um que calcula e um que mostra. O que calcula não importa nenhum dos outros.",
      opcoes: ["Fixa as dependências num ficheiro e confirma que o projeto corre num ambiente virtual novo.", "Faz dele um pacote que se corre com `python -m`, com `__all__` a dizer o que é público."] },
    14: { base: "Representa {um} {reg} com uma `dataclass` que valida os seus dados, e o conjunto com uma classe que sabe somar, filtrar e dizer o seu tamanho com `len`.",
      opcoes: ["Usa um `Enum` para a classificação, em vez de textos soltos.", "Separa a escrita do relatório numa classe que se recebe por fora, para poderes trocar texto por HTML sem mexer no resto."] },
    15: { base: "Lê {os} {regs} com um gerador, um registo de cada vez, para o programa aguentar um ficheiro que não cabe em memória.",
      opcoes: ["Liga três geradores em cadeia: ler, limpar e filtrar.", "Usa `itertools.groupby` para juntar {os} {regs} por mês, e explica num comentário porque é preciso ordenar antes."] },
    16: { base: "Escreve um decorador que regista quanto tempo demora cada função importante, sem perder o nome dela.",
      opcoes: ["Escreve um gestor de contexto que grava num ficheiro temporário e só troca o verdadeiro se tudo correr bem.", "Cria filtros com closures: uma função que recebe um limite e devolve a função que filtra."] },
    17: { base: "Mostra o resumo por mês e por dia da semana, com datas verdadeiras e não com pedaços de texto.",
      opcoes: ["Usa `Counter` para mostrar os três valores mais frequentes de `{ctexto}`.", "Lê com uma expressão regular uma frase escrita à mão, com a data e o valor algures no meio, e transforma-a num registo."] },
    18: { base: "Encontra registos repetidos numa só passagem, com um conjunto, e mede a diferença para dois ciclos encaixados com 10 000 registos.",
      opcoes: ["Mostra sempre os cinco maiores valores com um `heapq`, sem ordenar tudo.", "Com os registos ordenados por data, encontra o primeiro de um dia com pesquisa binária."] },
    19: { base: "Escreve uma suite que cubra as regras do projeto, com `parametrize` para as fronteiras e fixtures para os dados de exemplo.",
      opcoes: ["Escreve um dos requisitos com o teste primeiro, e deixa isso visível em dois commits.", "Testa o que depende do dia de hoje recebendo a data por argumento."] },
    20: { base: "Deixa o `ruff` e o `mypy` sem avisos em todo o projeto, com a configuração no `pyproject.toml`.",
      opcoes: ["Descreve {um} {reg} com um `TypedDict` e usa-o em todas as assinaturas.", "Corre as verificações e os testes numa integração contínua, a cada push."] },
    21: { base: "Trabalha por ramos: um por requisito, com commits pequenos cuja mensagem diz o que muda para quem usa.",
      opcoes: ["Abre um pull request para um dos requisitos, com a descrição do problema e de como o testaste, e revê-o como se fosse de outra pessoa.", "Provoca um conflito entre dois ramos, resolve-o e escreve no README o que decidiste."] },
    22: { base: "Gera 100 000 registos, mede o programa com o `cProfile` e melhora só o ponto mais lento. Guarda os números de antes e depois.",
      opcoes: ["Para o primeiro bug que encontrares, escreve um teste que o reproduz antes de o corrigires.", "Acrescenta mensagens de `logging` que cheguem para perceber um erro sem ter o computador da outra pessoa à frente."] },
    23: { base: "Vai buscar a uma API pública {api}. Usa `timeout` e continua a funcionar, com um aviso, quando ela não responde.",
      opcoes: ["Testa essa parte sem internet, com um dublê que simula uma resposta certa, um erro 500 e um tempo esgotado.", "Guarda as respostas num ficheiro e só volta a pedir quando tiverem mais de um dia."] },
    24: { base: "Guarda {os} {regs} numa base SQLite, com parâmetros em todas as consultas, e faz o resumo por {grupo} em SQL.",
      opcoes: ["Guarda {grupos} e {regs} em tabelas diferentes e usa um `LEFT JOIN` para mostrar também {grupos} sem registos.", "Faz a importação numa transação: ou entram todos os registos, ou não entra nenhum."] },
    25: { base: "Cria uma API com FastAPI para criar, listar, alterar e apagar {regs}, com validação à entrada e os códigos 201, 404 e 422 nos sítios certos.",
      opcoes: ["Acrescenta filtros por {grupo} e paginação à listagem.", "Testa cada rota: um caso que corre bem, um que não existe e um com dados inválidos."] },
    26: { base: "Processa vários ficheiros, ou vários pedidos à rede, ao mesmo tempo. O erro num deles não pode estragar os outros.",
      opcoes: ["Limita quantos correm ao mesmo tempo e mede o ganho com 1, 4 e 16.", "Explica no README porque escolheste threads, processos ou asyncio."] },
    27: { base: "Põe o projeto num contentor que não corre como root, com a configuração em variáveis de ambiente e nenhum segredo no repositório.",
      opcoes: ["Acrescenta uma verificação de saúde que falha quando os dados não estão acessíveis.", "Publica-o num serviço à tua escolha e escreve como se volta à versão anterior."] },
    28: { base: "Faz dele uma ferramenta de linha de comandos com `argparse`, com `--help` útil, uma opção `--dry-run` e erros no stderr.",
      opcoes: ["Torna a importação repetível: correr duas vezes com o mesmo ficheiro não duplica nada.", "Entrega, além do resumo, a lista das linhas recusadas com o número da linha e o motivo."] },
    29: { base: "Escreve um README que começa pelo problema, mostra um exemplo de resultado e dá os passos de instalação, testados numa pasta nova.",
      opcoes: ["Mostra-o a uma pessoa que tenha mesmo este problema e regista o que mudaste por causa dela.", "Escolhe uma licença e escreve o que ficou de fora de propósito."] },
    30: { base: "Prepara uma demonstração de três minutos: o problema, o programa a correr e uma decisão que tomaste, com o que rejeitaste.",
      opcoes: ["Escreve a linha do CV sobre este projeto: o que fizeste e que diferença faz.", "Escreve as três perguntas mais difíceis que te podiam fazer sobre o código e responde-lhes em voz alta."] }
  }
};
