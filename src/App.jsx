import { useMemo, useState } from "react";

export default function App() {
  const [nome, setNome] = useState("");
  const [entrou, setEntrou] = useState(false);

  const [ganho, setGanho] = useState("");
  const [gasolina, setGasolina] = useState("");

  const lucro = useMemo(() => {
    return Number(ganho || 0) - Number(gasolina || 0);
  }, [ganho, gasolina]);

  if (!entrou) {
    return (
      <div style={styles.login}>
        <div style={styles.card}>
          <h1 style={styles.title}>EntregaFácil PRO</h1>
          <input
            placeholder="Digite seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            style={styles.input}
          />
          <button onClick={() => setEntrou(true)} style={styles.button}>
            Entrar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.app}>
      <h1>Olá, {nome}</h1>

      <input
        placeholder="Ganho"
        value={ganho}
        onChange={(e) => setGanho(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Gasolina"
        value={gasolina}
        onChange={(e) => setGasolina(e.target.value)}
        style={styles.input}
      />

      <h2>Lucro: R$ {lucro}</h2>
    </div>
  );
}

const styles = {
  login: {
    height: "100vh",
    background: "linear-gradient(#f97316, #fff)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 20,
    textAlign: "center",
  },
  title: {
    color: "#f97316",
  },
  input: {
    display: "block",
    margin: "10px 0",
    padding: 10,
    width: "100%",
  },
  button: {
    background: "#f97316",
    color: "#fff",
    padding: 10,
    border: "none",
    borderRadius: 10,
    width: "100%",
  },
  app: {
    padding: 20,
  },
};