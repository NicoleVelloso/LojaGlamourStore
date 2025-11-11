import { useCart } from "../context/CartContext";

export default function CartWidget() {
  const { totalItems } = useCart();

  return (
    <div className="flex items-center gap-2">
      <span role="img" aria-label="cart">🛒</span>
      <span>{totalItems()}</span>
    </div>
  );
}