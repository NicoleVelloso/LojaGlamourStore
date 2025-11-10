import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import Cart from "./components/Cart";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<ItemListContainer greeting="Bem-vinda à GlamShop — sua loja de maquiagem!" />} />
        <Route path="/categoria/:categoriaId" element={<ItemListContainer greeting="Explore nossa coleção de maquiagem 💄" />} />
        <Route path="/item/:id" element={<ItemDetailContainer />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<h2 style={{ textAlign: "center", marginTop: "50px" }}>404 - Página não encontrada</h2>} />
      </Routes>
    </>
  );
}

export default App;



