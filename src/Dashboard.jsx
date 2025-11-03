import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [coffreInfo, setCoffreInfo] = useState({ remaining: 0 });
  const [inventory, setInventory] = useState([]);
  const [coins, setCoins] = useState(0);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  if (!token) navigate("/"); // protection frontend

  function formatTime(ms) {
    if (ms <= 0) return "00:00:00";
    const totalSeconds = Math.floor(ms / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  }

  // Récupérer le temps restant depuis le backend
  const fetchRemaining = async () => {
    try {
      const res = await fetch("http://localhost:3000/coffre/remaining", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCoffreInfo({ remaining: data.remaining || 0 });
    } catch (err) {
      console.error("Erreur fetch coffre:", err);
    }
  };

  const fetchInventory = async () => {
    const res = await fetch("http://localhost:3000/inventaire", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setInventory(data.items || []);
  };

  const fetchCoins = async () => {
    const res = await fetch("http://localhost:3000/coins", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setCoins(data.coins || 0);
  };

  const openCoffre = async () => {
    const res = await fetch("http://localhost:3000/coffre", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    setCoffreInfo({ remaining: data.remaining || 0 });

    if (data.available) {
      fetchInventory();
      fetchCoins();
      if (data.duplicate) {
        setMessage(`Doublon ! Tu reçois ${data.coins} pièces à la place`);
      } else {
        setMessage(`Tu as reçu : ${data.item} (${data.rarity})`);
      }
    }
  };

  useEffect(() => {
    fetchInventory();
    fetchCoins();
    fetchRemaining();

    const interval = setInterval(() => {
      setCoffreInfo(prev => {
        if (!prev || !prev.remaining || prev.remaining <= 0) return { remaining: 0 };
        return { remaining: prev.remaining - 1000 };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "sans-serif" }}>
      <h1>Dashboard</h1>
      <p>Coins : {coins}</p>
      <button onClick={openCoffre} disabled={coffreInfo.remaining > 0}>
        {coffreInfo.remaining > 0 ? `Prochain coffre dans ${formatTime(coffreInfo.remaining)}` : "Ouvrir le coffre"}
      </button>
      <p>{message}</p>
      <h2>Inventaire</h2>
      <ul>
        {inventory.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}
