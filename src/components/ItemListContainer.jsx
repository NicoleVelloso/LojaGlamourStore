import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";
import Item from "./Item";

function ItemListContainer() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregarProdutos = async () => {
      try {
        const produtosCollection = collection(db, "products");
        const snapshot = await getDocs(produtosCollection);
        const lista = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProdutos(lista);
      } catch (error) {
        console.error("Erro ao carregar produtos:", error);
      } finally {
        setLoading(false);
      }
    };

    carregarProdutos();
  }, []);

  if (loading) {
    return <p className="text-center mt-4">Carregando produtos...</p>;
  }

  if (produtos.length === 0) {
    return <p className="text-center mt-4">Nenhum produto encontrado.</p>;
  }

  return (
    <div className="row g-4">
      {produtos.map((produto) => (
        <div className="col-md-4 col-lg-3" key={produto.id}>
          <Item produto={produto} />
        </div>
      ))}
    </div>
  );
}

export default ItemListContainer;