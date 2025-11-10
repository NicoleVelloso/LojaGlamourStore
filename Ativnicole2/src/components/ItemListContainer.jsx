import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "./ItemList";

// Lista de produtos simulada
const products = [
  {
    id: 1,
    nome: "Batom Matte Ruby Rose",
    descricao: "Acabamento matte e alta fixação. Ideal para o dia a dia.",
    preco: 24.90,
    categoria: "labios",
    imagem: "https://example.com/batom.jpg",
  },
  {
    id: 2,
    nome: "Base Líquida Vult HD",
    descricao: "Cobertura média e efeito natural para todos os tipos de pele.",
    preco: 39.90,
    categoria: "rosto",
    imagem: "https://example.com/base.jpg",
  },
  {
    id: 3,
    nome: "Paleta de Sombras Nude Maybelline",
    descricao: "12 tons neutros e pigmentados com acabamento cintilante e matte.",
    preco: 79.90,
    categoria: "olhos",
    imagem: "https://example.com/sombra.jpg",
  },
  {
    id: 4,
    nome: "Pincel de Pó Macrilan",
    descricao: "Cerdas macias para aplicação uniforme de pó facial.",
    preco: 19.90,
    categoria: "acessorios",
    imagem: "https://example.com/pincel.jpg",
  },
  {
    id: 5,
    nome: "Perfume Egeo Dolce - O Boticário",
    descricao: "Fragrância doce e marcante, perfeita para momentos especiais.",
    preco: 129.90,
    categoria: "perfumaria",
    imagem: "https://example.com/perfume.jpg",
  },
];

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);
  const { categoriaId } = useParams();

  useEffect(() => {
    // Simula um carregamento assíncrono (Promise)
    const fetchProducts = new Promise((resolve) => {
      setTimeout(() => {
        if (categoriaId) {
          resolve(products.filter((item) => item.categoria === categoriaId));
        } else {
          resolve(products);
        }
      }, 1000);
    });

    fetchProducts.then((res) => setItems(res));
  }, [categoriaId]);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>{greeting}</h2>
      <ItemList items={items} />
    </div>
  );
}

export default ItemListContainer;

