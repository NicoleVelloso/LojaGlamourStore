import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import ItemCount from "./ItemCount";
import { useCart } from "../context/CartContext";

function ItemDetailContainer() {
  const { produtoId } = useParams();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    async function carregarProduto() {
      try {
        const ref = doc(db, "produtos", produtoId);
        const snap = await getDoc(ref);
        if (snap.exists()) setProduto({ id: snap.id, ...snap.data() });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    carregarProduto();
  }, [produtoId]);

  function handleAdd(qty) {
    addItem({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      estoque: produto.estoque,
      imagem: produto.imagem
    }, qty);
    setAdded(true);
  }

  if (loading) return <p style={{ textAlign: "center" }}>Carregando detalhes...</p>;
  if (!produto) return <p style={{ textAlign: "center" }}>Produto não encontrado.</p>;

  return (
    <div style={{ padding: 20, textAlign: "center" }}>
      <h2>{produto.nome}</h2>
      <img src={produto.imagem} alt={produto.nome} width="220" />
      <p>{produto.descricao}</p>
      <p><strong>Preço:</strong> R$ {produto.preco}</p>

      {!added ? (
        <ItemCount stock={produto.estoque} initial={1} onAdd={handleAdd} />
      ) : (
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 10 }}>
          <button onClick={() => navigate("/cart")}>Ir ao carrinho</button>
          <button onClick={() => setAdded(false)}>Continuar comprando</button>
        </div>
      )}
    </div>
  );
}

export default ItemDetailContainer;