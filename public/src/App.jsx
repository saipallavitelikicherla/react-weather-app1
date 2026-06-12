import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");

  const getWeather = async () => {
    const apiKey = "d67444f0a33c3df09a9fcec0e955a5ac";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;


    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.main) {
        setWeather(`🌡️ ${data.main.temp}°C`);
      } else {
        setWeather("❌ City not found");
      }
    } catch (error) {
      setWeather("⚠️ Error fetching weather");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Weather App 🌦️</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <br />
      <br />

      <button onClick={getWeather}>Get Weather</button>

      <h2>{weather}</h2>
    </div>
  );
}