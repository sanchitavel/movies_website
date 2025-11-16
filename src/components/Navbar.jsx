import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ background: "#333", padding: "12px" }}>
      <Link to="/" style={{ marginRight: "20px" }}>Home</Link>
      <Link to="/favorites">Favorites</Link>
    </nav>
  );
}
