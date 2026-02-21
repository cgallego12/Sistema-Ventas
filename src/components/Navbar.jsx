export default function Navbar({ user, setUser, setPage }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between" }}>
      
      {/* Logo y marca */}
      <div onClick={() => setPage("home")} style={{ cursor: "pointer" }}>
        <strong>MiTienda</strong>
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "20px" }}>
        <button onClick={() => setPage("home")}>Inicio</button>
        <button onClick={() => setPage("productos")}>Productos</button>
        <button onClick={() => setPage("carrito")}>Carrito</button>
      </div>

      {/* Autenticación simulada */}
      <div>
        {user ? (
          <>
            <span>👤 {user.name}</span>
            <button onClick={() => setUser(null)}>Sign out</button>
          </>
        ) : (
          <>
            <span>Invitado</span>
            <button onClick={() => setUser({ name: "Juan" })}>Sign in</button>
          </>
        )}
      </div>

    </nav>
  );
}