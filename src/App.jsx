import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import Carrito from "./pages/Carrito";

function App() {
  const [page, setPage] = useState("home");  // navegación simple
  const [user, setUser] = useState(null);    // null = invitado

  return (
    <>
      <Header user={user} setUser={setUser} setPage={setPage} />

      <main style={{ padding: "20px" }}>
        {page === "home" && <Home />}
        {page === "productos" && <Productos />}
        {page === "carrito" && <Carrito />}
      </main>

      <Footer />
    </>
  );
}

export default App;