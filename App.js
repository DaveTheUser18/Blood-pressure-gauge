import React, { useState } from "react";
import "./App.css";

function App() {

  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bp, setBp] = useState("");
  const [status, setStatus] = useState("");
  const [bmi, setBmi] = useState("");
  const [gaugePosition, setGaugePosition] = useState(0);

  const checkBP = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!w || !h) {
      alert("Enter weight and height");
      return;
    }

    // BMI Calculation
    const bmiValue = (w / ((h / 100) * (h / 100))).toFixed(1);
    setBmi(bmiValue);

    // Blood pressure conditions
    if (w < 50) {
      setBp("100/65 mmHg");
      setStatus("Low");
      setGaugePosition(10);
    }

    else if (w >= 50 && w <= 79) {
      setBp("120/80 mmHg");
      setStatus("Normal");
      setGaugePosition(40);
    }

    else if (w >= 80 && w <= 99) {
      setBp("135/88 mmHg");
      setStatus("Elevated");
      setGaugePosition(70);
    }

    else {
      setBp("150/95 mmHg");
      setStatus("High");
      setGaugePosition(90);
    }
  };

  return (
    <div className="container">

      <h1>Blood Pressure Gauge App</h1>

      <div className="inputs">

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <button onClick={checkBP}>Check BP</button>

      </div>

      {bp && (
        <div className="results">

          <h2>Blood Pressure: {bp}</h2>
          <h3>Status: {status}</h3>
          <h3>BMI: {bmi}</h3>

          <div className="gauge">
            <div
              className="pointer"
              style={{ left: `${gaugePosition}%` }}
            ></div>
          </div>

        </div>
      )}

    </div>
  );
}

export default App;