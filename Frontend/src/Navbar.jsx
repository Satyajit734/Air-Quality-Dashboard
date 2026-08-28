import "./App.css";
import { useState } from "react";

function Navbar({ getAirQuality }) {

  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  const handleCountryChange = (e) => {
    setCountry(e.target.value);
  };

  const handleSearch = () => {

    console.log("City:", city);
    console.log("Country:", country);

    if (city.trim() === "" || country === "") {
      alert("Please enter city and select country");
      return;
    }

    getAirQuality(city.trim(), country);
  };

  return (
    <div>

      <nav className="navbar">
        Welcome to Air Quality Dashboard 🌍
      </nav>

      <div className="searchbar">

        <input
          type="text"
          placeholder="Enter the City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={handleSearch}>
          Search
        </button>

      </div>

      <div className="country">

        <select
          name="country"
          id="country"
          value={country}
          onChange={handleCountryChange}
        >

          <option value="">Select Country</option>

          <option value="India">India</option>
          <option value="United States">United States</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="Canada">Canada</option>
          <option value="Australia">Australia</option>
          <option value="Germany">Germany</option>
          <option value="France">France</option>
          <option value="Japan">Japan</option>
          <option value="China">China</option>
          <option value="South Korea">South Korea</option>
          <option value="Singapore">Singapore</option>
          <option value="Italy">Italy</option>
          <option value="Spain">Spain</option>
          <option value="Brazil">Brazil</option>
          <option value="South Africa">South Africa</option>

        </select>

      </div>

    </div>
  );
}

export default Navbar;