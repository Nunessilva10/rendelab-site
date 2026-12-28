export type Servico = {
  slug: string; icone: string; nome: string; titulo: string; resumo: string; descricao: string;
  paraQuem: string[]; entregas: string[]; etapas: { titulo: string; texto: string }[];
  oculto?: boolean; // tem página, mas não aparece no menu, na home nem na lista
  prazo: string; formato: string; faq: { p: string; r: string }[];
  seo?: string; // título curto para o Google
  fundo?: { olho: string; linha: string; verde: string; itens: { t: string; d: string }[] }; // o trabalho em detalhe
  numeros?: { itens: { n: string; t: string }[]; fonte: string; url: string }[]; // pesquisas de terceiros, sempre com fonte
  casos?: { n: string; nome: string; o: string; licao: string; quando: string; url: string }[]; // casos publicados pelas plataformas. NÃO são clientes da Rendelab
  kpis?: { k: string; q: string; a: string }[]; // número, o que mostra, o que fazer com ele
};

export const servicos: Servico[] = [
  {
    slug: 'sites', icone: 'cod', nome: 'Sites', titulo: 'Site ou landing page feito em código',
    resumo: 'Site rápido, que aparece no Google e leva o cliente direto pro seu WhatsApp.',
    descricao: 'Nada de tema pronto e pesado. Cada site é construído do zero em Astro, a mesma tecnologia usada por empresas que vivem de performance. O resultado é uma página leve, que abre rápido no celular, já nasce preparada para o Google e tem o botão de WhatsApp sempre à mão.',
    paraQuem: ['Quem ainda não tem site e depende só do Instagram', 'Quem tem um site lento, feio ou que ninguém encontra', 'Quem vai anunciar e precisa de uma página que converta'],
    entregas: ['Design feito para a sua marca, pensado primeiro para o celular', 'Botão de WhatsApp com mensagem pronta', 'SEO básico: títulos, descrições, mapa do site e Google Search Console', 'Google Analytics configurado', 'Hospedagem, cadeado de segurança (SSL) e manutenção no plano mensal', 'Domínio próprio (seunegocio.com.br) configurado'],
    etapas: [
      { titulo: 'Conversa e briefing', texto: 'Você responde um formulário simples sobre o negócio, o público e o que quer vender.' },
      { titulo: 'Site-demo', texto: 'A gente monta a página inicial e coloca no ar num link de teste. Você só segue se gostar.' },
      { titulo: 'Páginas e textos', texto: 'Completamos as outras páginas, ajustamos os textos e conectamos WhatsApp e Analytics.' },
      { titulo: 'No ar', texto: 'Apontamos o seu domínio, testamos no celular e no computador e publicamos.' },
    ],
    seo: 'Criação de sites e landing pages com demos para testar',
    fundo: { olho: 'O que tem por trás', linha: 'Bonito todo mundo promete.', verde: 'O detalhe é que vende.', itens: [
      { t: 'Uma pergunta por tela', d: 'Quem chega quer saber o que você faz, quanto custa e como chamar. A página responde nessa ordem, sem rodeio.' },
      { t: 'Leve de verdade', d: 'Imagens comprimidas, fontes no próprio site e nada de plugin. Abre rápido até no 4G fraco.' },
      { t: 'Pronto para o Google', d: 'Títulos, descrições, dados estruturados, mapa do site e Search Console ligados desde o primeiro dia.' },
      { t: 'Movimento com motivo', d: 'Animação para explicar ou chamar atenção para o botão certo, sem travar o celular.' },
      { t: 'Cada contato medido', d: 'Clique no WhatsApp, ligação e formulário viram número no relatório.' },
      { t: 'Acessível', d: 'Contraste, tamanho de letra e uso pelo teclado pensados para todo mundo conseguir comprar.' },
    ] },
    numeros: [
      { itens: [{ n: '+33%', t: 'de conversão na loja Rakuten 24, num teste em que só a velocidade da página mudou.' }], fonte: 'web.dev, do Google', url: 'https://web.dev/case-studies/rakuten' },
      { itens: [{ n: '+8,9%', t: 'de conversão nas lojas da Nuvemshop depois de priorizar o carregamento das imagens.' }], fonte: 'web.dev, do Google', url: 'https://web.dev/case-studies/nuvemshop' },
    ],
    kpis: [
      { k: 'Contatos pelo site', q: 'Quantas pessoas clicaram no WhatsApp, ligaram ou mandaram formulário.', a: 'É o número que paga o site. Os outros explicam por que ele subiu ou caiu.' },
      { k: 'Taxa de conversão', q: 'De cada 100 visitas, quantas viraram contato.', a: 'Se está baixa, o problema costuma ser a oferta ou o botão, não a falta de visita.' },
      { k: 'Tempo de carregamento (LCP)', q: 'Quanto demora para o principal aparecer na tela.', a: 'O Google considera bom até 2,5 segundos.' },
      { k: 'Buscas que trazem gente', q: 'As palavras que a pessoa digitou antes de chegar.', a: 'Mostram qual página ou texto vale criar em seguida.' },
    ],
    prazo: '7 a 15 dias', formato: 'Criação + plano mensal de manutenção',
    faq: [
      { p: 'Vou conseguir mudar textos e fotos?', r: 'No plano mensal, as alterações estão inclusas: você manda o que quer mudar e a gente atualiza. Se precisar editar sozinho com frequência (uma loja, por exemplo), indicamos uma solução com painel.' },
      { p: 'E se eu já tiver um site?', r: 'A gente analisa o que dá pra aproveitar (domínio, textos, fotos) e refaz a parte que trava os resultados.' },
      { p: 'O site é meu?', r: 'Sim. O domínio fica no seu nome e o código pode ser entregue se você decidir sair.' },
    ],
  },
  {
    slug: 'aplicativos', icone: 'app', nome: 'Aplicativos', titulo: 'Aplicativo sob medida para o seu negócio',
    resumo: 'Cardápio com pedido, entrega, reserva e painel do dono, direto pelo link ou QR code.',
    descricao: 'Um aplicativo que o seu cliente abre pelo link ou QR code, sem precisar baixar nada na loja, e que pode ficar instalado na tela do celular. Você recebe os pedidos organizados num painel, em vez de caçar mensagem no WhatsApp.',
    paraQuem: ['Restaurantes, lanchonetes e bares que anotam pedido na mão', 'Distribuidoras e quem trabalha com entrega', 'Quem vive de reserva, agenda ou atendimento marcado'],
    entregas: ['Aplicativo com a sua marca, que abre no navegador e instala na tela do celular', 'Painel do dono para acompanhar pedidos e mudar preços', 'QR code pronto para imprimir', 'Opções como fidelidade, reserva e acompanhamento da entrega', 'Hospedagem e suporte no plano mensal'],
    etapas: [
      { titulo: 'Entender a rotina', texto: 'A gente vê como o pedido chega hoje e onde ele se perde.' },
      { titulo: 'Modelo para testar', texto: 'Montamos uma versão com os seus produtos para você mexer no celular.' },
      { titulo: 'Ajustes', texto: 'Mudamos o que for preciso com você e a sua equipe usando de verdade.' },
      { titulo: 'No ar', texto: 'QR code nas mesas ou link na bio, e a gente acompanha os primeiros dias.' },
    ],
    seo: 'Criação de aplicativos sob medida, com demo para testar',
    fundo: { olho: 'O que dá para ter', linha: 'Peça por peça,', verde: 'só o que você usa.', itens: [
      { t: 'Pedido sem bagunça', d: 'Item, complemento, observação e forma de pagamento chegam prontos. Ninguém precisa decifrar áudio.' },
      { t: 'Painel do dono', d: 'Aceitar, produzir e entregar com um toque. O cliente vê o andamento na mesma hora.' },
      { t: 'Cardápio na sua mão', d: 'Mudou o preço ou acabou o item? Você altera no painel e já vale para todo mundo.' },
      { t: 'Vendas do dia e do mês', d: 'Caixa, horário de pico e mais pedidos num lugar só, para decidir com número.' },
      { t: 'Entrega ou mesa', d: 'QR code na mesa, chamado do garçom, retirada no balcão ou entregador a caminho.' },
      { t: 'Cliente que volta', d: 'Fidelidade, avaliação depois do pedido e aviso quando tem novidade.' },
    ] },
    kpis: [
      { k: 'Pedidos pelo aplicativo', q: 'Quantos vieram pelo app e quantos ainda chegam no WhatsApp.', a: 'Mostra se o QR code e o link estão no lugar certo.' },
      { k: 'Valor médio do pedido', q: 'Quanto cada cliente gasta por vez.', a: 'Complemento e combo bem posicionados puxam esse número.' },
      { k: 'Clientes que voltam', q: 'Quem pediu de novo em 30 dias.', a: 'É onde a fidelidade e os avisos mostram serviço.' },
      { k: 'Tempo até ficar pronto', q: 'Do pedido aceito até a entrega.', a: 'Quando sobe, a nota do cliente cai. Dá para ver antes da reclamação.' },
    ],
    prazo: 'Combinado no diagnóstico', formato: 'Criação + plano mensal',
    faq: [
      { p: 'Vai aparecer na Play Store e na App Store?', r: 'Não precisa. Ele abre pelo link ou QR code e pode ser instalado na tela do celular. Se o seu caso pedir publicação nas lojas, a gente orça à parte.' },
      { p: 'Eu consigo mudar preço e produto sozinho?', r: 'Sim. O painel do dono serve para isso.' },
    ],
  },
  {
    slug: 'ads', icone: 'barras', nome: 'Anúncios', titulo: 'Anúncios no Instagram, Facebook e Google',
    resumo: 'Campanhas que fazem o WhatsApp tocar, com relatório claro todo mês.',
    descricao: 'A gente cria e acompanha as campanhas no Meta (Instagram e Facebook) e no Google para trazer contatos reais, não só curtidas. Toda semana tem ajuste e todo mês você recebe um relatório simples: quanto investiu, quantas pessoas chamaram e quanto custou cada contato.',
    paraQuem: ['Quem já impulsionou post e não viu resultado', 'Quem quer clientes de fora do bairro', 'Quem tem site ou WhatsApp pronto para receber gente nova'],
    entregas: ['Configuração do Gerenciador de Anúncios e do Google Ads', 'Público, criativos e textos dos anúncios', 'Ajustes semanais nas campanhas', 'Relatório mensal com os números que importam', 'Pixel e eventos de conversão no site'],
    etapas: [
      { titulo: 'Diagnóstico', texto: 'Entendemos o que você vende, para quem e quanto pode investir por mês.' },
      { titulo: 'Montagem', texto: 'Configuramos contas, rastreamento e as primeiras campanhas.' },
      { titulo: 'Teste e ajuste', texto: 'Nas primeiras semanas testamos públicos e criativos para achar o que traz contato mais barato.' },
      { titulo: 'Escala', texto: 'O que funciona recebe mais verba. Você acompanha tudo no relatório.' },
    ],
    seo: 'Gestão de anúncios no Google, Instagram e Facebook',
    fundo: { olho: 'O trabalho de verdade', linha: 'Impulsionar é um botão.', verde: 'Anunciar é um processo.', itens: [
      { t: 'Google: quem já procura', d: 'A pessoa digita "conserto de ar-condicionado perto de mim" e encontra você. Bom para serviço e urgência.' },
      { t: 'Instagram e Facebook: quem ainda não sabe', d: 'O anúncio desperta a vontade em quem tem o perfil do seu cliente. Bom para comida, moda, beleza e eventos.' },
      { t: 'Palavras que você não quer', d: 'Bloqueamos buscas como "grátis", "vaga" e "curso", que gastam verba e nunca viram venda.' },
      { t: 'Três criativos, não um', d: 'Cada campanha testa ideias diferentes. A que perde sai, a que ganha recebe a verba.' },
      { t: 'Região e horário', d: 'O anúncio aparece onde você atende e quando tem alguém para responder.' },
      { t: 'Do clique até a venda', d: 'Marcamos de qual anúncio veio cada conversa, para saber o que vendeu e não só o que foi curtido.' },
    ] },
    casos: [
      { n: '5x', nome: 'Maribel Clean', o: 'Limpeza de estofados em Brasília. Anúncio que abre o WhatsApp, mais atendimento por IA respondendo na hora: vendas diárias cinco vezes maiores.', licao: 'Anúncio bom com resposta demorada desperdiça verba. Os dois andam juntos.', quando: 'Abril de 2026', url: 'https://whatsappbusiness.com/pt-br/resources/success-stories/maribel-clean/' },
      { n: 'metade', nome: 'Donna Capilli', o: 'Cosméticos para cabelo, de Uberlândia. Fotos de antes e depois e o vídeo de uma cliente de verdade. Até meados de 2025, as vendas de Uberlândia pelo WhatsApp já eram metade das vendas da empresa.', licao: 'Depoimento real rende mais do que arte bonita. Peça um vídeo de 20 segundos a um cliente.', quando: 'Março a meados de 2025', url: 'https://whatsappbusiness.com/pt-br/resources/success-stories/donna-capilli/' },
      { n: '+57%', nome: 'Analu Ballestero', o: 'Acessórios feitos à mão. Rodou duas campanhas iguais, uma com verba maior, e comparou: 57% mais conversas iniciadas na segunda.', licao: 'Antes de aumentar a verba, teste com duas semanas e uma mudança por vez.', quando: 'Agosto de 2022', url: 'https://whatsappbusiness.com/pt-br/resources/success-stories/analu-ballestero/' },
      { n: '+14%', nome: 'Fiber', o: 'Fábrica que usa material reciclado e abriu loja online. Anúncios na busca, no Shopping e em vídeo, com aumento de 14% no faturamento em dez meses.', licao: 'Primeiro a busca, que pega quem já quer. Depois o vídeo, que apresenta a marca.', quando: 'Publicado em 2022', url: 'https://business.google.com/br/resources/success-stories/fiber/' },
      { n: '3,3x', nome: 'Bling', o: 'Sistema de gestão de Bento Gonçalves. Retorno de 3,3 vezes o valor investido no Google Ads no ano.', licao: 'Quem sabe quanto vale cada cliente consegue investir mais sem medo.', quando: '2023', url: 'https://business.google.com/br/resources/success-stories/bling/' },
      { n: '+42%', nome: 'Pague Menos', o: 'Rede de farmácias. Levou quem pesquisava no Google direto para o WhatsApp e vendeu 42% mais por esse canal.', licao: 'Encurte o caminho. Muitas vezes o melhor destino do clique é a conversa.', quando: 'Abril de 2024', url: 'https://business.google.com/br/resources/success-stories/paguemenos/' },
    ],
    kpis: [
      { k: 'Custo por contato', q: 'Verba dividida pelas pessoas que chamaram.', a: 'O principal da campanha. Compare com você mesmo no mês passado, não com outro ramo.' },
      { k: 'Contatos que viram venda', q: 'De cada 10 conversas, quantas fecharam.', a: 'Se chega gente e não fecha, o ajuste é no atendimento ou na oferta.' },
      { k: 'Custo por cliente', q: 'Quanto você gastou em anúncio para cada venda.', a: 'Precisa caber no lucro da primeira compra ou das próximas.' },
      { k: 'Retorno (ROAS)', q: 'Quanto voltou em venda para cada real investido.', a: 'Só faz sentido junto com a sua margem. Vender muito com lucro zero não ajuda.' },
      { k: 'Taxa de cliques', q: 'De quem viu, quantos clicaram.', a: 'Se cai semana após semana, o anúncio cansou e precisa trocar.' },
    ],
    prazo: 'Começa em 5 dias', formato: 'Mensal (a verba dos anúncios é paga direto à plataforma)',
    faq: [
      { p: 'Quanto preciso investir em anúncio?', r: 'Depende da cidade e do nicho. Na conversa de diagnóstico a gente indica um valor inicial realista para o seu caso.' },
      { p: 'Vocês anunciam em outras plataformas?', r: 'O nosso foco é Instagram, Facebook e Google, que resolvem a maioria dos casos. TikTok, Pinterest e outras a gente avalia no diagnóstico, quando o público e a verba justificam.' },
      { p: 'A verba passa pela agência?', r: 'Não. Você paga a plataforma direto no seu cartão. A gente cobra só a gestão.' },
    ],
  },
  {
    slug: 'local', icone: 'pin', nome: 'Google Maps', titulo: 'Seu negócio aparecendo no Google Maps',
    resumo: 'Perfil da empresa no Google arrumado para quem procura perto de você.',
    descricao: 'Quando alguém pesquisa "dentista perto de mim" ou "gráfica em Paulista", quem aparece no mapa leva o cliente. A gente cria ou arruma o seu Perfil da Empresa no Google com fotos, horários, categorias certas e um jeito simples de pedir avaliações.',
    paraQuem: ['Negócios com endereço físico ou que atendem uma região', 'Quem tem perfil no Google abandonado ou com dados errados'],
    entregas: ['Criação ou verificação do perfil', 'Fotos, descrição, categorias e horários', 'Link e mensagem prontos para pedir avaliações', 'Posts de novidades no perfil (no plano mensal)'],
    etapas: [
      { titulo: 'Auditoria', texto: 'Vemos como você aparece hoje e como estão os concorrentes.' },
      { titulo: 'Arrumação', texto: 'Ajustamos tudo o que influencia a posição no mapa.' },
      { titulo: 'Avaliações', texto: 'Você recebe um roteiro simples para pedir avaliação aos clientes.' },
    ],
    seo: 'Google Meu Negócio: como aparecer melhor no Google Maps',
    fundo: { olho: 'Como o Google escolhe', linha: 'Três coisas decidem', verde: 'quem aparece primeiro.', itens: [
      { t: 'Relevância', d: 'O quanto o perfil combina com a busca. Melhora com a categoria certa, serviços cadastrados e descrição completa.' },
      { t: 'Distância', d: 'O quão perto você está de quem procura. Não dá para mudar, mas dá para informar endereço e área de atendimento corretos.' },
      { t: 'Destaque', d: 'O quanto você é conhecido: avaliações, nota e outros sites que falam de você. É onde o trabalho do mês aparece.' },
      { t: 'Não dá para comprar posição', d: 'O próprio Google avisa que não aceita pagamento por uma posição melhor no mapa. Desconfie de quem prometer isso.' },
      { t: 'Categoria principal', d: 'É o ajuste que mais gente erra. "Pizzaria" e "Restaurante" disputam buscas diferentes.' },
      { t: 'Resposta a avaliações', d: 'Inclusive as ruins. Quem lê a resposta é o próximo cliente, não quem reclamou.' },
    ] },
    numeros: [
      { itens: [{ n: '97%', t: 'leem avaliações de negócios locais.' }, { n: '74%', t: 'só ligam para avaliações dos últimos três meses.' }, { n: '47%', t: 'não usam um negócio com menos de 20 avaliações.' }, { n: '80%', t: 'tendem a escolher quem responde todas.' }], fonte: 'BrightLocal, pesquisa de 2026 com 1.002 consumidores dos Estados Unidos', url: 'https://www.brightlocal.com/research/local-consumer-review-survey/' },
    ],
    kpis: [
      { k: 'Buscas que mostraram você', q: 'As palavras digitadas por quem viu o perfil.', a: 'Se só aparece pelo seu nome, falta categoria e serviço cadastrado.' },
      { k: 'Pedidos de rota', q: 'Quantos tocaram em "Como chegar".', a: 'É o mais perto de uma visita na loja que dá para medir.' },
      { k: 'Ligações e cliques no site', q: 'Quem saiu do perfil para falar com você.', a: 'Olhe os dias e horários de pico e garanta alguém para atender.' },
      { k: 'Avaliações novas por mês', q: 'Quantas chegaram, e não só o total.', a: 'Poucas por semana, sempre, valem mais do que trinta num dia só.' },
      { k: 'Nota e tempo de resposta', q: 'A média e em quantos dias você responde.', a: 'Meta simples: responder tudo em até uma semana.' },
      { k: 'Posição por bairro', q: 'Em que lugar você aparece em pontos diferentes da cidade.', a: 'Mostra até onde o seu perfil alcança hoje.' },
    ],
    prazo: '3 dias', formato: 'Avulso ou incluso no plano v1',
    faq: [
      { p: 'Preciso ter loja física?', r: 'Não necessariamente. Quem atende em domicílio pode ter perfil com área de atendimento.' },
      { p: 'Google Meu Negócio e Perfil da Empresa são a mesma coisa?', r: 'São. O Google mudou o nome para Perfil da Empresa, mas todo mundo continua falando Google Meu Negócio.' },
      { p: 'Posso dar desconto em troca de avaliação?', r: 'Não. O Google proíbe avaliação em troca de vantagem e pode remover as avaliações ou limitar o perfil. O caminho é pedir para todo cliente, na hora certa, com um link fácil.' },
      { p: 'Em quanto tempo eu subo no mapa?', r: 'Ninguém honesto promete data. O ajuste do perfil vale assim que o Google aprova. Já as avaliações e a posição melhoram com constância, mês a mês.' },
    ],
  },
  {
    slug: 'whatsapp', icone: 'chat', nome: 'WhatsApp com IA', titulo: 'Atendimento automático que não deixa cliente esperando',
    resumo: 'Chatbot, inteligência artificial e lembretes automáticos respondendo quando você não pode.',
    descricao: 'Usamos automações (n8n) para que nenhum contato se perca. Quem preenche o formulário do site ou chama no WhatsApp recebe resposta na hora, entra numa planilha ou CRM e você é avisado. Dá para ter menu de atendimento, lembretes de agendamento e a opção de passar para uma pessoa ou para uma IA.',
    paraQuem: ['Quem perde cliente porque demora a responder', 'Quem atende muita gente no WhatsApp', 'Quem quer organizar os contatos sem pagar sistema caro'],
    entregas: ['Menu de atendimento no WhatsApp', 'Formulário do site ligado ao WhatsApp e à planilha', 'Lembretes automáticos (agendamento, retorno, aniversário)', 'Opção de atendimento com IA, com limite de conversas definido'],
    etapas: [
      { titulo: 'Mapa do atendimento', texto: 'Desenhamos juntos como o cliente chega e o que ele precisa ouvir.' },
      { titulo: 'Montagem', texto: 'Configuramos o número, as respostas e as integrações.' },
      { titulo: 'Teste', texto: 'Você testa tudo antes de abrir para os clientes.' },
    ],
    seo: 'Automação de WhatsApp com inteligência artificial',
    fundo: { olho: 'O que dá para automatizar', linha: 'A máquina cuida do repetido.', verde: 'Você cuida da venda.', itens: [
      { t: 'Primeira resposta na hora', d: 'De madrugada, no domingo ou no meio do atendimento. Ninguém fica sem retorno.' },
      { t: 'IA que conhece o negócio', d: 'Responde preço, horário, endereço e prazo com as informações que você aprovou. O que ela não sabe, passa para você.' },
      { t: 'Passagem para uma pessoa', d: 'O cliente pede para falar com alguém e a conversa muda de mão, com o histórico junto.' },
      { t: 'Agendamento e lembrete', d: 'Marca o horário e avisa na véspera, para diminuir a falta.' },
      { t: 'Contato organizado', d: 'Nome, interesse e origem vão para uma planilha ou CRM, sem copiar e colar.' },
      { t: 'Retomada', d: 'Quem pediu orçamento e sumiu recebe uma mensagem educada, uma vez só.' },
    ] },
    numeros: [
      { itens: [{ n: '82%', t: 'dos pequenos negócios que vendem pela internet usam o WhatsApp para isso.' }], fonte: 'Sebrae, Pulso dos Pequenos Negócios, 12ª edição, 2026', url: 'https://sebraepr.com.br/impulsiona/pesquisa-pulso-12a/' },
      { itens: [{ n: '30 para 3 min', t: 'foi a queda no tempo para fechar um pedido na Maribel Clean, de Brasília, com atendimento por IA.' }, { n: '80%', t: 'das conversas da mesma empresa resolvidas sem precisar de uma pessoa.' }], fonte: 'WhatsApp Business, caso divulgado pela empresa em 2026. Não é cliente da Rendelab', url: 'https://whatsappbusiness.com/pt-br/resources/success-stories/maribel-clean/' },
    ],
    kpis: [
      { k: 'Tempo da primeira resposta', q: 'Quanto o cliente espera até ouvir alguém.', a: 'É o que mais muda com a automação.' },
      { k: 'Conversas resolvidas sem pessoa', q: 'Quantas terminaram bem só com a automação.', a: 'Subir demais também é sinal de alerta: confira se ninguém ficou preso no robô.' },
      { k: 'Conversas que viraram venda', q: 'De tudo que chegou, quanto fechou.', a: 'Separe por origem: anúncio, Google, Instagram e indicação.' },
      { k: 'Faltas em horário marcado', q: 'Quem agendou e não apareceu.', a: 'Compare antes e depois do lembrete automático.' },
    ],
    prazo: '5 a 10 dias', formato: 'Implantação + mensal',
    faq: [
      { p: 'Usa a API oficial do WhatsApp?', r: 'Temos as duas opções. A oficial (da Meta) é a mais segura para volume grande e tem custo por conversa. Explicamos a diferença antes de começar.' },
      { p: 'Posso usar meu número atual?', r: 'Pode, mas recomendamos um número só para a automação, para não arriscar o seu número pessoal.' },
    ],
  },
  {
    slug: 'social', icone: 'coracao', nome: 'Redes sociais', titulo: 'Gestão de redes sociais com conteúdo que vende',
    resumo: 'Conteúdo com a cara da sua marca para quem chegou pelos anúncios.',
    descricao: 'Produzimos posts e stories pensados para conversar com quem conheceu você pelos anúncios e pelo Google. É um serviço complementar: disponível junto com os anúncios ou com um dos planos.',
    paraQuem: ['Quem já anuncia com a gente e quer um perfil à altura'],
    entregas: ['Calendário mensal de posts', 'Artes e textos com a identidade da marca', 'Stories de apoio às campanhas'],
    etapas: [
      { titulo: 'Planejamento', texto: 'Calendário do mês alinhado com as campanhas.' },
      { titulo: 'Produção', texto: 'Artes e textos para aprovação.' },
      { titulo: 'Publicação', texto: 'Agendamos e acompanhamos o que funciona melhor.' },
    ],
    seo: 'Gestão de redes sociais',
    fundo: { olho: 'Como a gente pensa o mês', linha: 'Postar por postar', verde: 'não traz ninguém.', itens: [
      { t: 'Post que responde', d: 'As dúvidas que chegam no seu WhatsApp viram assunto. Se um cliente perguntou, dez pensaram.' },
      { t: 'Post que prova', d: 'Bastidor, antes e depois, avaliação e entrega. Mostrar vale mais do que dizer que é bom.' },
      { t: 'Post que chama', d: 'Oferta clara, com prazo e um único caminho para comprar.' },
      { t: 'Perfil arrumado', d: 'Bio, destaques e link prontos para quem chegou agora entender em cinco segundos.' },
      { t: 'Um conteúdo, vários formatos', d: 'O mesmo assunto rende vídeo curto, carrossel e story, sem gravar tudo de novo.' },
      { t: 'O que deu certo vira anúncio', d: 'O post que funcionou de graça é o melhor candidato a receber verba.' },
    ] },
    numeros: [
      { itens: [{ n: '57%', t: 'dos pequenos negócios que vendem pela internet usam o Instagram para isso, atrás só do WhatsApp.' }], fonte: 'Sebrae, Pulso dos Pequenos Negócios, 12ª edição, 2026', url: 'https://sebraepr.com.br/impulsiona/pesquisa-pulso-12a/' },
    ],
    kpis: [
      { k: 'Contatos vindos do perfil', q: 'Cliques no link e mensagens que começaram ali.', a: 'É o que separa uma rede bonita de uma rede que vende.' },
      { k: 'Salvamentos e envios', q: 'Quem guardou o post ou mandou para alguém.', a: 'Mostram utilidade. Repita o formato que ganhar.' },
      { k: 'Alcance fora dos seguidores', q: 'Quanta gente nova viu.', a: 'Se não cresce, os posts estão falando só com quem já conhece você.' },
      { k: 'Retenção dos vídeos', q: 'Até que ponto as pessoas assistem.', a: 'Queda nos três primeiros segundos pede outro começo.' },
    ],
    prazo: 'Contínuo', formato: 'Mensal, junto com anúncios ou plano',
    faq: [
      { p: 'Preciso aparecer nos vídeos?', r: 'Não é obrigatório. Dá para mostrar o produto, o preparo, a equipe ou a tela. Quando o dono aparece, a confiança costuma vir mais rápido.' },
      { p: 'Quem aprova os posts?', r: 'Você. Nada vai ao ar sem o seu ok, e o calendário do mês chega antes.' },
      { p: 'Por que não é vendido sozinho?', r: 'Porque rede social sem anúncio, Google ou site por trás demora muito para trazer cliente. Junto, um puxa o outro.' },
    ],
  },
  {
    slug: 'emails', oculto: true, icone: 'carta', nome: 'E-mails', titulo: 'Gestão e automação de e-mails',
    seo: 'Gestão e automação de e-mails para empresas',
    resumo: 'E-mail profissional, caixa organizada e mensagens automáticas que trazem o cliente de volta.',
    descricao: 'E-mail é o canal que é seu: não depende de algoritmo e chega em quem já confiou em você. A gente arruma a base (endereço com o seu domínio e entrega na caixa certa), organiza o que chega e cria as mensagens que saem sozinhas na hora certa.',
    paraQuem: ['Quem ainda manda orçamento de um Gmail pessoal', 'Quem tem uma lista de clientes parada', 'Quem perde pedido no meio de uma caixa cheia', 'Lojas online e quem vende com recorrência'],
    entregas: ['E-mail com o seu domínio (contato@seunegocio.com.br)', 'Autenticação SPF, DKIM e DMARC, para não cair no spam', 'Filtros, etiquetas e respostas prontas na caixa de entrada', 'Mensagens automáticas de boas-vindas, orçamento, retorno e aniversário', 'Campanhas e novidades com a cara da sua marca', 'Relatório de entrega, cliques e vendas'],
    fundo: { olho: 'As mensagens que trabalham sozinhas', linha: 'Escreve uma vez.', verde: 'Trabalha o ano inteiro.', itens: [
      { t: 'Boas-vindas', d: 'Sai assim que a pessoa deixa o contato. Apresenta o negócio e diz qual é o próximo passo.' },
      { t: 'Orçamento sem resposta', d: 'Três dias depois, um lembrete curto e educado para quem pediu preço e sumiu.' },
      { t: 'Compra abandonada', d: 'Para loja online: lembra o que ficou na sacola e tira a dúvida mais comum.' },
      { t: 'Depois da compra', d: 'Confirma, ensina a usar e pede a avaliação no Google na hora certa.' },
      { t: 'Hora de voltar', d: 'Revisão, limpeza, recarga ou troca: o aviso chega quando faz sentido para aquele cliente.' },
      { t: 'Novidade do mês', d: 'Uma mensagem útil por mês para quem aceitou receber, com saída fácil para quem não quiser mais.' },
    ] },
    numeros: [
      { itens: [{ n: '30%', t: 'da receita de e-mail veio de mensagens automáticas, que eram só 2% dos envios.' }, { n: '76%', t: 'dos pedidos gerados por automação vieram de dois fluxos: boas-vindas e carrinho abandonado.' }], fonte: 'Omnisend, dados de 2025 de mais de 150 mil marcas de loja online', url: 'https://www.omnisend.com/news/2026-ecommerce-marketing-report/' },
    ],
    kpis: [
      { k: 'Entrega na caixa de entrada', q: 'Quantas mensagens chegaram e não voltaram.', a: 'Vem antes de tudo. Se cai no spam, o texto nem importa.' },
      { k: 'Cliques', q: 'Quem abriu e quis saber mais.', a: 'Confie mais nele do que na abertura, que os aplicativos de e-mail distorcem.' },
      { k: 'Resposta ou venda', q: 'O que aconteceu depois do clique.', a: 'É o que mostra se o fluxo se paga.' },
      { k: 'Descadastros', q: 'Quem pediu para sair.', a: 'Um pouco é normal. Um pico avisa que você mandou demais ou para a pessoa errada.' },
    ],
    etapas: [
      { titulo: 'Arrumar a base', texto: 'Domínio, autenticação e caixa de entrada em ordem.' },
      { titulo: 'Organizar os contatos', texto: 'Separamos cliente, orçamento e curioso, só com quem aceitou receber.' },
      { titulo: 'Escrever e montar', texto: 'Criamos os textos com você e ligamos os disparos automáticos.' },
      { titulo: 'Acompanhar', texto: 'Olhamos os números todo mês e ajustamos assunto, horário e oferta.' },
    ],
    prazo: 'Combinado no diagnóstico', formato: 'Implantação + mensal',
    faq: [
      { p: 'Vocês mandam e-mail para lista comprada?', r: 'Não. Além de contrariar a LGPD, derruba a reputação do seu domínio e faz até o e-mail normal cair no spam.' },
      { p: 'Já tenho e-mail no Google ou na Hostinger. Precisa trocar?', r: 'Não. A gente trabalha com o que você já usa e só indica mudança se fizer diferença.' },
      { p: 'Dá para ligar com o WhatsApp?', r: 'Dá. O cliente que preenche o formulário pode receber o e-mail com os detalhes e a mensagem no WhatsApp, sem ninguém copiar nada.' },
    ],
  },
  {
    slug: 'identidade-visual', oculto: true, icone: 'marca', nome: 'Logo e marca', titulo: 'Logo e identidade visual para começar certo',
    resumo: 'Logo novo ou refeito, com cores, fontes e um manual simples de usar.',
    descricao: 'Antes do site e dos anúncios, o cliente precisa reconhecer você. A gente cria ou refaz o logo e entrega tudo organizado: cores, fontes, versões para fundo claro e escuro e um manual que qualquer gráfica entende.',
    paraQuem: ['Quem está abrindo o negócio e ainda não tem logo', 'Quem só tem o logo numa foto do WhatsApp', 'Quem vai fazer site ou aplicativo e quer a marca arrumada antes'],
    entregas: ['Logo em vetor (SVG e PDF) e em PNG transparente', 'Versões horizontal, vertical e símbolo', 'Cores e fontes definidas', 'Manual da marca em PDF', 'Foto de perfil e capas para o Instagram'],
    etapas: [
      { titulo: 'Conversa', texto: 'O que você vende, para quem, e o que você gosta e não gosta.' },
      { titulo: 'Caminhos', texto: 'Mostramos opções bem diferentes para você escolher a direção.' },
      { titulo: 'Refino', texto: 'Ajustamos a escolhida até ficar do seu jeito.' },
      { titulo: 'Entrega', texto: 'Arquivos e manual prontos para usar.' },
    ],
    seo: 'Criação de logo e identidade visual',
    fundo: { olho: 'Além do desenho', linha: 'Um logo sozinho', verde: 'não segura uma marca.', itens: [
      { t: 'Lê de longe e de perto', d: 'Testamos na fachada e na foto de perfil, que tem o tamanho de uma moeda.' },
      { t: 'Funciona em uma cor', d: 'Carimbo, bordado e nota fiscal não têm degradê.' },
      { t: 'Cores com função', d: 'Uma para chamar, uma para o fundo, uma para o texto. E os códigos certos para tela e gráfica.' },
      { t: 'Letras definidas', d: 'Título e texto com fontes combinadas, para todo material parecer da mesma empresa.' },
      { t: 'O que não fazer', d: 'O manual mostra os erros comuns, para ninguém esticar ou trocar a cor.' },
      { t: 'Arquivos de verdade', d: 'Vetor aberto, PNG sem fundo e PDF. Nada de print do WhatsApp.' },
    ] },
    prazo: 'Combinado no diagnóstico', formato: 'Avulso ou junto com site e aplicativo',
    faq: [{ p: 'O logo já sai registrado?', r: 'Não. O registro da marca é feito no INPI e é um processo à parte, no nome da sua empresa.' }],
  },
];

export const visiveis = servicos.filter((s) => !s.oculto);

// demos de sites (public/demo/sites). Prévia em movimento em /img/demos: foto .webp e vídeo .mp4
export const demos = [
  { slug: 'burger', nome: 'Brasa 12', tipo: 'Hamburgueria com pedido', texto: 'O lanche se abre em camadas conforme você rola. Depois o cliente monta o dele, vê o preço mudar e fecha o pedido.', tem: ['Monte seu lanche', 'Cardápio', 'Sacola'] },
  { slug: 'cafe', nome: 'Café do Alto', tipo: 'Loja online', texto: 'O pacote gira com a rolagem e a cor da página troca junto. Escolheu a moagem, os grãos viram pó na tela. Tem sacola, assinatura e Pix.', tem: ['Loja com sacola', 'Assinatura', 'Acompanhamento'] },
  { slug: 'arquitetura', nome: 'Vão Arquitetura', tipo: 'Arquitetura e construção', texto: 'A obra vira casa pronta na sua frente e depois anoitece. No fim, um simulador de quanto custa.', tem: ['Antes e depois', 'Simulador de preço'] },
  { slug: 'barbearia', nome: 'Navalha 81', tipo: 'Barbearia com agenda', texto: 'O mesmo rosto em quatro visuais. O cliente escolhe o dele, soma os extras e marca barbeiro, dia e hora.', tem: ['Troca de visual', 'Agenda', 'Cartão fidelidade'] },
  { slug: 'pousada', nome: 'Maré Mansa', tipo: 'Pousada e turismo', texto: 'Um dia inteiro na varanda, da manhã à fogueira. O hóspede escolhe quarto e datas e já vê o total.', tem: ['Calendário', 'Reserva com total'] },
  { slug: 'clinica', nome: 'Sorella', tipo: 'Clínica odontológica', texto: 'O visitante arrasta para ver o antes e depois, confere se o convênio entra e marca a consulta em três toques.', tem: ['Antes e depois', 'Convênios', 'Agenda'] },
  { slug: 'academia', nome: 'Motriz', tipo: 'Academia com reserva de aula', texto: 'A pessoa reserva vaga na aula, escolhe quantos dias treina, vê o plano certo e garante a semana de teste.', tem: ['Grade de aulas', 'Planos', 'Semana de teste'] },
];

export const passos = [
  { titulo: 'Diagnóstico grátis', tempo: '15 minutos', texto: 'A gente olha seu site, seu Google e seus anúncios e mostra 3 coisas que estão travando seus resultados.',
    voce: ['Conta o que vende, para quem e o que já tentou', 'Manda o link do site, do Instagram e do Google, se tiver'],
    gente: ['Olha tudo ao vivo com você, por vídeo ou áudio', 'Aponta 3 melhorias para fazer já', 'Diz por onde começar e quanto custa'],
    sai: 'Três melhorias por escrito, contratando ou não.' },
  { titulo: 'Você vê antes de pagar', tempo: 'Poucos dias', texto: 'Montamos a página inicial do seu site e colocamos no ar num link de teste. Se não gostar, não paga.',
    voce: ['Responde um briefing curto, com botões e sem termo técnico', 'Manda logo, fotos e preços', 'Abre no celular, mostra para quem quiser e pede ajustes'],
    gente: ['Escreve os textos e monta o visual', 'Coloca no ar num endereço de teste', 'Ajusta com você até ficar do seu jeito'],
    sai: 'Um link funcionando, para decidir vendo.' },
  { titulo: 'No ar e medindo', tempo: '7 a 15 dias para um site', texto: 'O projeto vai para o seu domínio, com WhatsApp, Google e medição ligados desde o primeiro dia.',
    voce: ['Aprova a versão final', 'Avisa a equipe quem vai responder os contatos'],
    gente: ['Publica com domínio, cadeado e cópia de segurança', 'Liga o Analytics, o Search Console e o clique do WhatsApp', 'Testa em celular e computador antes de avisar que está pronto'],
    sai: 'Projeto no ar e contatos sendo contados.' },
  { titulo: 'Plano mensal com números', tempo: 'Todo mês', texto: 'Depois de entregar a gente não some. Você recebe um relatório simples dizendo o que melhorou e o que vamos testar.',
    voce: ['Conta quais contatos viraram venda', 'Manda novidades, fotos e promoções'],
    gente: ['Ajusta anúncios, site e perfil no Google', 'Testa uma melhoria nova por mês', 'Explica os números sem enrolação'],
    sai: 'Relatório de dois minutos e o próximo teste definido.' },
];

export const planos = [
  { v: 'v1', nome: 'Presença', para: 'Para quem ainda não aparece direito na internet.', quando: 'Escolha se o cliente procura por você e não encontra, ou encontra informação errada.', foco: 'Ser encontrado', itens: ['Site no ar com hospedagem, SSL e manutenção', '1 alteração por mês no site', 'Perfil no Google Maps cuidado', 'Relatório simples todo mês'] },
  { v: 'v2', nome: 'Crescimento', para: 'Para quem quer que o WhatsApp toque mais.', quando: 'Escolha se a casa está arrumada e falta gente nova chegando.', foco: 'Receber mais contatos', itens: ['Tudo do v1', 'Anúncios em 1 canal (Meta ou Google)', '2 alterações por mês no site', 'Relatório mensal com reunião'], destaque: true },
  { v: 'v3', nome: 'Escala', para: 'Para quem já vende e quer crescer rápido.', quando: 'Escolha se os contatos já chegam e o atendimento virou o gargalo.', foco: 'Vender mais sem se perder', itens: ['Tudo do v2', 'Anúncios em 2 canais', '1 automação de WhatsApp', 'Landing pages para as campanhas', '4 alterações por mês no site'] },
];

export const nichos = ['Clínicas', 'Dentistas', 'Salões e barbearias', 'Restaurantes', 'Delivery', 'Gráficas', 'Oficinas', 'Academias', 'Distribuidoras', 'Escritórios', 'Lojas', 'Prestadores de serviço'];
