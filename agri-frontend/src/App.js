import { useState } from "react";

function App() {
  const [src, setSrc] = useState("");
  const [dest, setDest] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const findRoute = async () => {
    setError("");
    setResult(null);

    if (!src || !dest) {
      setError("Please enter both fields");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:8081/shortest-route?src=${src}&dest=${dest}`
      );

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError("Backend not reachable");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🌱 Agri Route Optimizer</h2>

      <input
        placeholder="Source (Farmer)"
        value={src}
        onChange={(e) => setSrc(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Destination (Market)"
        value={dest}
        onChange={(e) => setDest(e.target.value)}
      />
      <br /><br />

      <button onClick={findRoute}>Find Route</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p><b>Path:</b> {result.path.join(" → ")}</p>
          <p><b>Cost:</b> {result.cost}</p>
        </div>
      )}
    </div>
  );
}

export default App;