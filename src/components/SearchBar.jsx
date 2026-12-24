import { useState } from "react";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form
      className="search-bar"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder="Enter city name"
        aria-label="City name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        required
      />

      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;