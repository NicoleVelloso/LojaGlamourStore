import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>💋 GlamShop</div>
      <nav>
        <ul style={styles.menu}>
          <li><Link to="/">Início</Link></li>
          <li><Link to="/categoria/labios">Lábios</Link></li>
          <li><Link to="/categoria/rosto">Rosto</Link></li>
          <li><Link to="/categoria/olhos">Olhos</Link></li>
          <li><Link to="/categoria/acessorios">Acessórios</Link></li>
          <li><Link to="/categoria/perfumaria">Perfumaria</Link></li>
        </ul>
      </nav>
      <CartWidget />
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#d63384",
    padding: "15px 25px",
    color: "white",
    fontFamily: "Arial, sans-serif",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
  },
  menu: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    margin: 0,
    padding: 0,
  },
};

export default NavBar;

