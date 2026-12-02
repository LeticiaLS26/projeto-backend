// 1. ACHAR e MUDAR
const titulo = document.querySelector("#titulo");
const statusEl = document.querySelector("#status");
const contadorEl = document.querySelector("#contador");
const listaLivros = document.querySelector("#lista-livros");

titulo.textContent = "XYZ Bookstore (Ensaio DOM)";
statusEl.textContent = "Pronto para selecionar livros.";

// Dados locais (mesmo formato da API)
const livros = [
  {
    id: "it-a-coisa",
    titulo: "It: A Coisa",
    autor: "Stephen King",
    descricao: "Na cidade de Derry, um grupo de crianças enfrenta uma entidade maligna que assume a forma de um palhaço chamado Pennywise.",
    preco: 89.90,
  },
  {
    id: "dracula",
    titulo: "Drácula",
    autor: "Bram Stoker",
    descricao: "O jovem advogado Jonathan Harker viaja até a Transilvânia e descobre os segredos sombrios do conde vampiro Drácula.",
    preco: 45.00,
  },
  {
    id: "chamado-cthulhu",
    titulo: "O Chamado de Cthulhu",
    autor: "H.P. Lovecraft",
    descricao: "Uma investigação sobre cultos antigos revela a existência de criaturas cósmicas adormecidas nas profundezas do oceano.",
    preco: 34.90,
  },
];

// 2. GERAR: transformar array de objetos em HTML
listaLivros.innerHTML = livros
  .map(
    (l) => `
    <li>
      <strong>${l.titulo}</strong> — R$ ${l.preco.toFixed(2)}
      <button class="buy-now" data-id="${l.id}">Buy Now</button>
    </li>
  `
  )
  .join("");

// 3. OUVIR: delegação de eventos no container pai (<ul>)
let total = 0;

listaLivros.addEventListener("click", (evento) => {
  const btn = evento.target.closest(".buy-now");
  if (!btn) return; // Ignora cliques fora do botão

  total++;
  const idLivro = btn.dataset.id;

  console.log("clicou:", idLivro);
  statusEl.textContent = `Último clicado: ${idLivro}`;
  contadorEl.textContent = `Cliques no carrinho: ${total}`;
});
