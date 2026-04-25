import { useState } from "react";

function Home() {
  const [bg, setBg] = useState("#f5f5f5");

  return (
   

   <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>home</h1>
      <p>This is a professional React Weather App</p>
    </div>
  );
}

const container = {
  height: "90vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
};

const btn = {
  padding: "10px 20px",
  margin: "10px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
};

export default Home;