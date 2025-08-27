import React, { useState } from "react";

// Validation mot de passe : min 8 caractères, au moins 1 chiffre et 1 lettre
const validatePassword = (password) => /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password);

export default function AuthForm({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setError("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.includes("@")) {
      setError("Email invalide.");
      return;
    }

    if (!validatePassword(password)) {
      setError("Mot de passe doit contenir au moins 8 caractères, avec lettres et chiffres.");
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    // Notification App.js
    if (isLogin) {
      onLogin(email);
    } else {
      alert(`Compte créé pour ${email}`);
      setIsLogin(true);
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    }
  };

  return (
    <div style={styles.container}>
      <h2>{isLogin ? "Connexion" : "Créer un compte"}</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />
        {!isLogin && (
          <input
            type="password"
            placeholder="Confirmer le mot de passe"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            style={styles.input}
          />
        )}
        {error && <div style={styles.error}>{error}</div>}
        <button type="submit" style={styles.button}>
          {isLogin ? "Se connecter" : "Créer un compte"}
        </button>
      </form>

      <p style={{ marginTop: 12 }}>
        {isLogin ? "Pas de compte ?" : "Déjà un compte ?"}{" "}
        <span onClick={toggleForm} style={styles.toggle}>
          {isLogin ? "Créer un compte" : "Connexion"}
        </span>
      </p>
    </div>
  );
}

const styles = {
  container: { maxWidth: 400, margin: "50px auto", padding: 20, border: "1px solid #ccc", borderRadius: 8, textAlign: "center", fontFamily: "Arial" },
  form: { display: "flex", flexDirection: "column", gap: 10 },
  input: { padding: 10, fontSize: 16, borderRadius: 4, border: "1px solid #ccc" },
  button: { padding: 10, fontSize: 16, borderRadius: 4, backgroundColor: "#007bff", color: "#fff", border: "none", cursor: "pointer" },
  toggle: { color: "#007bff", cursor: "pointer", textDecoration: "underline" },
  error: { color: "red", fontSize: 14 },
};
