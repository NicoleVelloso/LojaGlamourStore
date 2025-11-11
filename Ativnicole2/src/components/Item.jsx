import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Item({ produto }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      descricao: produto.descricao,
      imagem: produto.imagem,
      quantidade: 1,
    });
  };

  return (
    <div className="card shadow-sm h-100">
      <img
        src={produto.imagem}
        className="card-img-top"
        alt={produto.nome}
        style={{ height: "250px", objectFit: "cover" }}
      />
      <div className="card-body text-center d-flex flex-column">
        <h5 className="card-title text-primary fw-bold">{produto.nome}</h5>
        <p className="card-text text-muted small flex-grow-1">{produto.descricao}</p>
        <p className="card-text fs-5 fw-semibold text-success mb-2">
          R$ {produto.preco?.toFixed(2)}
        </p>
      

        <div className="d-flex flex-column gap-2 mt-3">
          <button onClick={handleAddToCart} className="btn btn-success">
            <i className="bi bi-bag-plus-fill me-2"></i> Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
}


