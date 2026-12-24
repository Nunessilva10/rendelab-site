/* Modelo Burger: negocio inventado para a demo. Mudou item ou preco? So mexer aqui. */
window.CASA = {
  pin: "1234", instagram: "exemplo", whats: "",
  horario: { dias: [0, 1, 2, 3, 4, 5, 6], abre: 0, fecha: 24, curto: "todo dia", texto: "Terça a domingo, das 18h às 23h (exemplo)" },
  endereco: "Endereço de exemplo", recado: "Negócio inventado para mostrar o aplicativo",
  pix: { chave: "demo@rendelab.com", nome: "MODELO BURGER DEMO", cidade: "PAULISTA" }, // chave falsa
  categorias: ["Burgers", "Porções", "Bebidas", "Doces"], icones: {},
  opcoes: { Burgers: ["Ao ponto", "Bem passado"], "Porções": [], Bebidas: ["Com gelo", "Sem gelo"], Doces: [] },
  complementos: [
    { id: "bacon", nome: "Bacon crocante", preco: 5, cats: ["Burgers", "Porções"], on: true },
    { id: "cheddar", nome: "Cheddar extra", preco: 4, cats: ["Burgers", "Porções"], on: true },
    { id: "ovo", nome: "Ovo", preco: 3, cats: ["Burgers"], on: true },
    { id: "cebola", nome: "Cebola caramelizada", preco: 4, cats: ["Burgers"], on: true },
    { id: "molho", nome: "Molho da casa", preco: 0, cats: ["Burgers", "Porções"], on: true },
    { id: "sorvete", nome: "Bola de sorvete", preco: 5, cats: ["Doces"], on: true }
  ],
  demora: [15, 25],
  termos: ["Bacon", "Clássico", "Cheddar", "Duplo", "Veggie", "Batata", "Cebola", "Frango", "Milkshake", "Limonada", "Refrigerante", "Brownie"],
  apelidos: { 1: "hamburguer cheeseburger lanche sanduiche", 2: "hamburguer smash cheddar lanche sanduiche", 3: "hamburguer lanche sanduiche", 4: "hamburguer vegetariano lanche grao de bico", 5: "batata frita fritas", 6: "onion rings", 7: "frango crocante", 8: "batata frita fritas", 9: "milk shake", 10: "suco limao", 11: "refri refrigerante cola", 12: "sobremesa chocolate" },
  menu: [
    { id: 1, cat: "Burgers", nome: "Clássico da casa", preco: 26, foto: "classico.webp", destaque: true, obs: "Carne 150 g, queijo, alface, tomate e molho da casa" },
    { id: 2, cat: "Burgers", nome: "Duplo cheddar", preco: 34, foto: "duplo.webp", destaque: true, obs: "Duas carnes de 90 g e cheddar derretido" },
    { id: 3, cat: "Burgers", nome: "Bacon e cebola", preco: 32, foto: "bacon.webp", destaque: true, obs: "Carne 150 g, bacon crocante e cebola caramelizada" },
    { id: 4, cat: "Burgers", nome: "Veggie", preco: 28, foto: "veggie.webp", obs: "Hambúrguer de grão de bico, rúcula e tomate", opcoes: [] },
    { id: 5, cat: "Porções", nome: "Batata rústica", preco: 19, foto: "batata.webp", obs: "Serve duas pessoas" },
    { id: 6, cat: "Porções", nome: "Anéis de cebola", preco: 22, foto: "aneis.webp", obs: "Dez unidades" },
    { id: 7, cat: "Porções", nome: "Tiras de frango", preco: 27, foto: "frango.webp", obs: "Crocantes, com molho da casa" },
    { id: 8, cat: "Porções", nome: "Batata com cheddar e bacon", preco: 29, foto: "batata-cheddar.webp", destaque: true, obs: "Para dividir" },
    { id: 9, cat: "Bebidas", nome: "Milkshake de chocolate", preco: 18, foto: "milkshake.webp", obs: "400 ml, com chantilly", opcoes: [] },
    { id: 10, cat: "Bebidas", nome: "Limonada rosa", preco: 12, foto: "limonada.webp", obs: "Copo de 400 ml" },
    { id: 11, cat: "Bebidas", nome: "Refrigerante", preco: 8, foto: "refri.webp", obs: "Copo de 400 ml" },
    { id: 12, cat: "Doces", nome: "Brownie com sorvete", preco: 21, foto: "brownie.webp", obs: "Servido quente" }
  ],
  /* pedidos que ja estao no painel quando a pessoa abre a demo */
  iniciais: function () {
    const a = Date.now(), m = 6e4;
    return [
      { id: "i3", cod: "103", mesa: "7", nome: "Bruna", tel: "", obs: "", total: 45, st: 0, pago: "nao", em: a - 2 * m, itens: [{ nome: "Clássico da casa", qtd: 1, un: 26, ex: "Ao ponto", comp: [] }, { nome: "Batata rústica", qtd: 1, un: 19, ex: "", comp: [] }] },
      { id: "i2", cod: "102", mesa: "2", nome: "Rafa", tel: "", obs: "", total: 84, st: 1, pago: "confirmado", em: a - 11 * m, itens: [{ nome: "Bacon e cebola", qtd: 1, un: 32, ex: "Bem passado", comp: [] }, { nome: "Duplo cheddar", qtd: 1, un: 34, ex: "Ao ponto", comp: [] }, { nome: "Milkshake de chocolate", qtd: 1, un: 18, ex: "", comp: [], foi: true }] },
      { id: "i1", cod: "101", mesa: "5", nome: "Marcelo", tel: "", obs: "", total: 55, st: 3, pago: "confirmado", em: a - 48 * m, nota: 5, coment: "Chegou quentinho e rápido.", avEm: a - 20 * m, itens: [{ nome: "Duplo cheddar", qtd: 1, un: 34, ex: "", comp: [] }, { nome: "Brownie com sorvete", qtd: 1, un: 21, ex: "", comp: [] }] }
    ];
  }
};
