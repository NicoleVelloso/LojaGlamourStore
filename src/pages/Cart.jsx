import { useCart } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h2>Seu carrinho está vazio 🛒</h2>
        <Link to="/" className="btn btn-primary mt-3">Voltar à loja</Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Carrinho de Compras</h2>
      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th>Produto</th>
              <th>Quantidade</th>
              <th>Subtotal</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => {
              const preco = item.Preco ?? item.preco ?? item.price ?? 0;
              const qty = item.quantity ?? item.quantidade ?? 1;
              return (
                <tr key={item.id}>
                  <td>{item.Nome || item.nome}</td>
                  <td>{qty}</td>
                  <td>R$ {(preco * qty).toFixed(2)}</td>
                  <td>
                    <button onClick={() => removeFromCart(item.id)} className="btn btn-danger btn-sm">Remover</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <div>
          <button onClick={clearCart} className="btn btn-warning">Limpar Carrinho</button>
        </div>

        <div className="text-end">
          <h4>Total: R$ {totalPrice().toFixed(2)}</h4>
          <button onClick={() => navigate("/checkout")} className="btn btn-success mt-2">Finalizar Compra</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
