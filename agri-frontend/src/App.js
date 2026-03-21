import { useState } from "react";
import "./App.css";

function App() {
  const [src, setSrc] = useState("");
  const [dest, setDest] = useState("");
  const [crop, setCrop] = useState("");
  const [result, setResult] = useState(null);
  const [costPriority, setCostPriority] = useState(5);
  const [timePriority, setTimePriority] = useState(5);
  const [sustainPriority, setSustainPriority] = useState(5);

  const findRoute = async () => {
    if (!src || !dest) return;

    try {
      // const res = await fetch(
      //   `http://localhost:8081/shortest-route?src=${src}&dest=${dest}`
      // );
      const res = await fetch(
        `http://localhost:8081/shortest-route?src=${src}&dest=${dest}&cost=${costPriority}&time=${timePriority}&sustain=${sustainPriority}`
      );
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">

      {/* LEFT PANEL */}
      <div className="left">
        <h1>🌱 Sustainable Supply Chain</h1>
        <p>Optimize routes. Reduce waste. Minimize cost.</p>

        <label>Source</label>
        <input
          placeholder="Farmer"
          value={src}
          onChange={(e) => setSrc(e.target.value)}
        />

        <label>Destination</label>
        <input
          placeholder="Market"
          value={dest}
          onChange={(e) => setDest(e.target.value)}
        />

        <label>Crop Type</label>
        <select value={crop} onChange={(e) => setCrop(e.target.value)}>
          <option value="">Select crop</option>
          <option>Milk</option>
          <option>Vegetables</option>
          <option>Grains</option>
        </select>

        <label>Cost Priority</label>
        <input
          type="range"
          min="1"
          max="10"
          value={costPriority}
          onChange={(e) => setCostPriority(e.target.value)}
        />
        <p>Value: {costPriority}</p>

        <label>Time Priority</label>
        <input
          type="range"
          min="1"
          max="10"
          value={timePriority}
          onChange={(e) => setTimePriority(e.target.value)}
        />
        <p>Value: {timePriority}</p>

        <label>Sustainability Priority</label>
        <input
          type="range"
          min="1"
          max="10"
          value={sustainPriority}
          onChange={(e) => setSustainPriority(e.target.value)}
        />
        <p>Value: {sustainPriority}</p>

        <button onClick={findRoute}>Optimize Route</button>
      </div>

      {/* RIGHT PANEL */}
      <div className="right">

        {result ? (
          <>
            <h2>Your supply chain saves:</h2>
            <h1 className="big">₹1200 saved</h1>
            <p className="eff">Est. Efficiency: 85%</p>

            <div className="card">
              <p><b>Path:</b> {result.path.join(" → ")}</p>
              <p><b>Cost Saved:</b> ₹500</p>
              <p><b>Time Saved:</b> 2 hrs</p>
              <p><b>Carbon Reduced:</b> 1.5 kg CO₂</p>
              <p><b>Spoilage:</b> Low Risk</p>
            </div>
          </>
        ) : (
          <h2>Enter details to optimize your route</h2>
        )}

        

      </div>
    </div>
  );
}

export default App;