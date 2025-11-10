import { useParams } from "react-router-dom";

function ItemDetailContainer() {
  const { id } = useParams();

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Detalhes do Produto</h2>
      <p>ID do produto: {id}</p>
      <p>Em breve: informações detalhadas, fotos e avaliações 💅</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
  title: {
    color: "#d63384",
    fontSize: "24px",
  },
};

export default ItemDetailContainer;

