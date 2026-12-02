import React, { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CheckoutForm() {
  const { cart, clearCart, totalPrice } = useCart();
  const [client, setClient] = useState({ nome: "", email: "", telefone: "" });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const navigate = useNavigate();

  const normalizeItems = () =>
    cart.map((i) => ({
      id: i.id,
      nome: i.Nome || i.nome || i.title || "produto",
      preco: i.Preco ?? i.preco ?? i.price ?? 0,
      quantidade: i.quantity ?? i.quantidade ?? 1,
    }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) return alert("Carrinho vazio");

    setLoading(true);
    try {
      const order = {
        buyer: client,
        items: normalizeItems(),
        total: totalPrice(),
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "orders"), order);
      setOrderId(docRef.id);
      clearCart();
    } catch (err) {
      console.error("Erro ao gerar pedido:", err);
      alert("Erro ao gerar pedido — verifique console");
    } finally {
      setLoading(false);
    }
  }

  if (orderId) {
    return (
      <div className="container mt-5">
        <div className="card p-4 text-center border-0 shadow" style={{ backgroundColor: "#f9f0ff" }}>
          <h2 className="text-primary">Compra finalizada ✅</h2>
          <p>Seu ID de pedido:</p>
          <pre className="bg-light p-2 rounded">{orderId}</pre>
          <div className="mt-3">
            <button
              className="btn btn-primary me-2"
              onClick={() => navigate("/")}
              style={{ backgroundColor: "#6f42c1", borderColor: "#5936a2" }}
            >
              Voltar à loja
            </button>
            <button
              className="btn btn-outline-secondary"
              onClick={() => navigator.clipboard?.writeText(orderId)}
              style={{ color: "#6f42c1", borderColor: "#6f42c1" }}
            >
              Copiar ID
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card p-4 mx-auto shadow" style={{ maxWidth: 640, backgroundColor: "#f3f0ff" }}>
        <h3 className="mb-3 text-purple">Finalizar Compra</h3>
        <p>
          Total: <strong style={{ color: "#6f42c1" }}>R$ {totalPrice().toFixed(2)}</strong>
        </p>

        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-12">
            <label className="form-label" htmlFor="checkout-nome">Nome completo</label>
            <input
              required
              className="form-control"
              id="checkout-nome"
              value={client.nome}
              onChange={(e) => setClient({ ...client, nome: e.target.value })}
              style={{ borderColor: "#6f42c1" }}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="checkout-email">Email</label>
            <input
              type="email"
              required
              className="form-control"
              id="checkout-email"
              value={client.email}
              onChange={(e) => setClient({ ...client, email: e.target.value })}
              style={{ borderColor: "#6f42c1" }}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="checkout-telefone">Telefone</label>
            <input
              required
              className="form-control"
              id="checkout-telefone"
              value={client.telefone}
              onChange={(e) => setClient({ ...client, telefone: e.target.value })}
              style={{ borderColor: "#6f42c1" }}
            />
          </div>

          <div className="col-12 d-flex justify-content-end">
            <button
              type="button"
              className="btn btn-outline-secondary me-2"
              onClick={() => navigate("/cart")}
              style={{ color: "#6f42c1", borderColor: "#6f42c1" }}
            >
              Voltar ao Carrinho
            </button>
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
              style={{ backgroundColor: "#6f42c1", borderColor: "#5936a2" }}
            >
              {loading ? "Gerando pedido..." : "Confirmar compra"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
