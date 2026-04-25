import { Link } from "react-router-dom";

function Navbar() {
  return (
   <nav>
  <h2>My App</h2>
  <div>
    <Link to="/">Home</Link>
    <Link to="/weather">Weather</Link>
    <Link to="/about">About</Link>
  </div>
</nav>
  );
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px",
  background: "#222",
  color: "#fff",
  justifyContent : "space-between",
};

const link = {
  margin: "0 10px",
  color: "#fff",
  textDecoration: "none",
};

export default Navbar;