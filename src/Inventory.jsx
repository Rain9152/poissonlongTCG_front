import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Inventory() {
  const [inventory, setInventory] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  if (!token) navigate("/");

  useEffect(() => {
    const fetchInventory = async () => {
      const res = await fetch("http://localhost:3000/inventaire", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setInventory(data.items || []);
    };

    fetchInventory();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "sans-serif" }}>
      <h1>Inventaire</h1>
      <button onClick={() => navigate("/dashboard")}>Retour Dashboard</button>
      <ul>
        {inventory.map((it, idx) => <li key={idx}>{it}</li>)}
      </ul>
    </div>
  );
}
