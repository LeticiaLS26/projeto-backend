function CardLivro({ titulo, autor, preco, onAdicionar }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "16px", margin: "12px 0", borderRadius: "8px", maxWidth: "400px" }}>
      <h3>{titulo}</h3>
      <p>Autor: <strong>{autor}</strong></p>
      <p>Preço: R$ {preco.toFixed(2)}</p>
      <button onClick={onAdicionar}>Adicionar ao Carrinho</button>
    </div>
  );
}

export default CardLivro;
