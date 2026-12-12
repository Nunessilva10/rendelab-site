// Rendelab · dados de contato do site
// Para trocar o WhatsApp: coloque o número com DDI e DDD, só números. Ex.: '5581999999999'
// Enquanto estiver vazio, os botões levam para o Instagram.
export const WHATSAPP = '5581995126476';
export const INSTAGRAM = 'rendelab';
export const CIDADE = 'Paulista, PE';

const msg = encodeURIComponent('Oi! Vim pelo site da Rendelab e quero o diagnóstico grátis do meu negócio.');
export const LINK_CONTATO = WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${msg}`
  : `https://instagram.com/${INSTAGRAM}`;
export const CONTATO_LABEL = WHATSAPP ? 'Chamar no WhatsApp' : 'Falar no Instagram';
