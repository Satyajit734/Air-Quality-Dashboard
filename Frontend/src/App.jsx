import "./App.css";
import { useState } from "react";
import Navbar from "./Navbar.jsx";
import Card from "./Card.jsx";
import Footer from "./Footer.jsx";
import AQI from "./AQIChart.jsx";

function App() {
  const [data, setData] = useState(null);

  const getAirQuality = async (city, country) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/air-quality?city=${encodeURIComponent(
          city
        )}&country=${encodeURIComponent(country)}`
      );

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const result = await response.json();

      console.log("API Response:", result);

      if (result.error) {
        alert(result.error);
        return;
      }

      setData(result);
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please check Spring Boot server.");
    }
  };

  return (
    <>
      <Navbar getAirQuality={getAirQuality} />

      <div className="main">
        <div className="cards">

          <Card
            title="🌍 AQI"
            value={data?.list?.[0]?.main?.aqi ?? "--"}
            unit="AQI"
          />

          <Card
            title="🌫 PM2.5"
            value={data?.list?.[0]?.components?.pm2_5 ?? "--"}
            unit="µg/m³"
          />

          <Card
            title="🌫 PM10"
            value={data?.list?.[0]?.components?.pm10 ?? "--"}
            unit="µg/m³"
          />

          <Card
            title="💨 CO"
            value={data?.list?.[0]?.components?.co ?? "--"}
            unit="µg/m³"
          />

          <Card
            title="🟤 NO₂"
            value={data?.list?.[0]?.components?.no2 ?? "--"}
            unit="µg/m³"
          />

          <Card
            title="🟢 O₃"
            value={data?.list?.[0]?.components?.o3 ?? "--"}
            unit="µg/m³"
          />

        </div>

        <AQI data={data} />
      </div>

      <Footer />
    </>
  );
}

export default App;