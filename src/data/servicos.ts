export type Servico = {
  slug: string; icone: string; nome: string; titulo: string; resumo: string; descricao: string;
  paraQuem: string[]; entregas: string[]; etapas: { titulo: string; texto: string }[];
  oculto?: boolean; // tem página, mas não aparece no menu, na home nem na lista
  prazo: string; formato: string; faq: { p: string; r: string }[];
};

export const servicos: Servico[] = [
  {
    slug: 'sites', icone: 'cod', nome: 'Sites', titulo: 'Site ou landing page feito em código',
    resumo: 'Site rápido, que aparece no Google e leva o cliente direto pro seu WhatsApp.',
    descricao: 'Nada de tema pronto e pesado. Cada site é construído do zero em Astro, a mesma tecnologia usada por empresas que vivem de performance. O resultado é uma página que abre em menos de um segundo no celular, fica bem posicionada no Google e tem o botão de WhatsApp sempre à mão.',
    paraQuem: ['Quem ainda não tem site e depende só do Instagram', 'Quem tem um site lento, feio ou que ninguém encontra', 'Quem vai anunciar e precisa de uma página que converta'],
    entregas: ['Design feito para a sua marca, pensado primeiro para o celular', 'Botão de WhatsApp com mensagem pronta', 'SEO básico: títulos, descrições, mapa do site e Google Search Console', 'Google Analytics configurado', 'Hospedagem, cadeado de segurança (SSL) e manutenção no plano mensal', 'Domínio próprio (seunegocio.com.br) configurado'],
    etapas: [
      { titulo: 'Conversa e briefing', texto: 'Você responde um formulário simples sobre o negócio, o público e o que quer vender.' },
      { titulo: 'Site-demo', texto: 'A gente monta a página inicial e coloca no ar num link de teste. Você só segue se gostar.' },
      { titulo: 'Páginas e textos', texto: 'Completamos as outras páginas, ajustamos os textos e conectamos WhatsApp e Analytics.' },
      { titulo: 'No ar', texto: 'Apontamos o seu domínio, testamos no celular e no computador e publicamos.' },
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
    prazo: '3 dias', formato: 'Avulso ou incluso no plano v1',
    faq: [{ p: 'Preciso ter loja física?', r: 'Não necessariamente. Quem atende em domicílio pode ter perfil com área de atendimento.' }],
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
    prazo: 'Contínuo', formato: 'Mensal, junto com anúncios ou plano',
    faq: [],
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
    prazo: 'Combinado no diagnóstico', formato: 'Avulso ou junto com site e aplicativo',
    faq: [{ p: 'O logo já sai registrado?', r: 'Não. O registro da marca é feito no INPI e é um processo à parte, no nome da sua empresa.' }],
  },
];

export const visiveis = servicos.filter((s) => !s.oculto);

export const passos = [
  { titulo: 'Diagnóstico grátis', texto: 'Em 15 minutos a gente olha seu site, seu Google e seus anúncios e mostra 3 coisas que estão travando seus resultados.' },
  { titulo: 'Você vê o site antes de pagar', texto: 'Montamos a página inicial do seu site e colocamos no ar num link de teste. Se não gostar, não paga.' },
  { titulo: 'Plano mensal com números', texto: 'Depois de entregar a gente não some. Todo mês você recebe um relatório simples dizendo o que melhorou e o que vamos testar.' },
];

export const planos = [
  { v: 'v1', nome: 'Presença', para: 'Para quem ainda não aparece direito na internet.', itens: ['Site no ar com hospedagem, SSL e manutenção', '1 alteração por mês no site', 'Perfil no Google Maps cuidado', 'Relatório simples todo mês'] },
  { v: 'v2', nome: 'Crescimento', para: 'Para quem quer que o WhatsApp toque mais.', itens: ['Tudo do v1', 'Anúncios em 1 canal (Meta ou Google)', 'Relatório mensal com reunião'], destaque: true },
  { v: 'v3', nome: 'Escala', para: 'Para quem já vende e quer crescer rápido.', itens: ['Tudo do v2', 'Anúncios em 2 canais', '1 automação de WhatsApp', 'Landing pages para as campanhas'] },
];

export const nichos = ['Clínicas', 'Dentistas', 'Salões e barbearias', 'Restaurantes', 'Delivery', 'Gráficas', 'Oficinas', 'Academias', 'Distribuidoras', 'Escritórios', 'Lojas', 'Prestadores de serviço'];
