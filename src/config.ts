// Rendelab · dados de contato do site
// Para trocar o WhatsApp: coloque o número com DDI e DDD, só números. Ex.: '5581999999999'
// Enquanto estiver vazio, os botões levam para o Instagram.
export const WHATSAPP = '5581995126476';
export const INSTAGRAM = 'rendelab.agencia';
export const CIDADE = 'Paulista, PE';
export const ATENDIMENTO = 'Estamos em Paulista, PE, e atendemos online todo o Brasil.';

const msg = encodeURIComponent('Oi! Vim pelo site da Rendelab e quero o diagnóstico grátis do meu negócio.');
export const LINK_CONTATO = WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${msg}`
  : `https://instagram.com/${INSTAGRAM}`;
export const CONTATO_LABEL = WHATSAPP ? 'Chamar no WhatsApp' : 'Falar no Instagram';

export const EMAIL = 'contato@rendelab.com';
// CNPJ e nome empresarial do rodapé e da política de privacidade. Vazio = não aparece.
export const CNPJ = '';
export const RAZAO = '';
// Endereço do webhook do n8n que recebe o pedido de diagnóstico por e-mail.
// Vazio = o botão abre o programa de e-mail da pessoa com tudo preenchido.
export const WEBHOOK_DIAGNOSTICO = '';
// Foto do Cleodon na home (vertical, 4:5). Original: B:/ACERVO/Camera/CLEODON/1759204042837.jpg (terno). Alternativa: /img/cleodon-paris-2.webp
export const FOTO_CLEODON = '/img/cleodon.webp';
