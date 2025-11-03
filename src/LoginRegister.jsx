import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginRegister() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) return setMessage("Erreur de connexion");

    const data = await res.json();
    localStorage.setItem("token", data.token);
    setMessage("Connecté ✅");
    navigate("/dashboard");
  };

  const handleRegister = async () => {
    const res = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) setMessage("Utilisateur créé ✅");
    else setMessage(await res.text());
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      fontFamily: "sans-serif"
    }}>
      <h2>Connexion / Inscription</h2>
      <input
        placeholder="Nom d'utilisateur"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ margin: "5px" }}
      />
      <input
        placeholder="Mot de passe"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ margin: "5px" }}
      />
      <div>
        <button onClick={handleLogin} style={{ margin: "5px" }}>Se connecter</button>
        <button onClick={handleRegister} style={{ margin: "5px" }}>Créer un compte</button>
      </div>
      <p>{message}</p>
    </div>
  );
}
