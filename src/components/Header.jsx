import Navbar from "./Navbar";

export default function Header({ user, setUser, setPage }) {
  return (
    <header style={{ background: "#eee", padding: "10px" }}>
      <Navbar user={user} setUser={setUser} setPage={setPage} />
    </header>
  );
}