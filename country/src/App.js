import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(
          "https://xcountries-backend.labs.crio.do/all"
        );

        const data = await response.json();
        setCountries(data);
      } catch (error) {
         console.error("Error fetching data:", error);
      }
    };

    fetchCountries();
  }, []);

  return (
    <div className="app">
      <h1>Country Flags Display App</h1>

      <div className="countries-container">
        {countries.map((country) => (
           <div className="country-card" key={country.abbr}>
            <img
              src={country.flag}
              alt={`${country.name} flag`}
              className="flag"
            />
            <p>{country.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;