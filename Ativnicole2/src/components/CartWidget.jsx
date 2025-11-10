import { Link } from "react-router-dom";

function CartWidget() {
  return (
    <Link to="/cart" style={styles.button}>
      🛒 Carrinho <span style={styles.count}>5</span>
    </Link>
  );
}

const styles = {
  button: {
    backgroundColor: "#fff",
    color: "#4b6cb7",
    border: "2px solid #4b6cb7",
    borderRadius: "8px",
    padding: "5px 10px",
    cursor: "pointer",
    fontWeight: "bold",
    textDecoration: "none" // para tirar o sublinhado do link
  },
  count: {
    marginLeft: "6px",
    color: "#4b6cb7"
  }
};

export default CartWidget;
