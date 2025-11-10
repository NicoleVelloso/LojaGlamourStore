import { Link } from "react-router-dom";

function ItemList({ items }) {
  return (
    <div style={styles.grid}>
      {items.map((item) => (
        <div key={item.id} style={styles.card}>
          <img src={item.imagem} alt={item.nome} style={styles.image} />
          <h3 style={styles.name}>{item.nome}</h3>
          <p style={styles.desc}>{item.descricao}</p>
          <p style={styles.price}>R$ {item.preco.toFixed(2)}</p>
          <Link to={`/item/${item.id}`} style={styles.button}>
            Ver Detalhes
          </Link>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    padding: "20px",
    justifyItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    border: "1px solid #eee",
    borderRadius: "12px",
    padding: "15px",
    width: "250px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "transform 0.2s ease",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  name: {
    fontSize: "18px",
    color: "#d63384",
    marginTop: "10px",
  },
  desc: {
    fontSize: "14px",
    color: "#555",
    margin: "10px 0",
  },
  price: {
    fontWeight: "bold",
    color: "#333",
    marginBottom: "10px",
  },
  button: {
    display: "inline-block",
    backgroundColor: "#d63384",
    color: "#fff",
    textDecoration: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    transition: "background 0.2s",
  },
};

export default ItemList;
