// Discover.jsx
import React, { useState } from 'react';
import './Discover.css'; // Optional for styling

const Discover = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    cuisine: '',
    diet: '',
    mealType: '',
    health: '',
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search:", searchQuery);
    console.log("Filters:", filters);
    // Later: fetch filtered recipes using API or context
  };

  return (
    <div className="discover-container">
      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="filters">
        <div className="filter-group">
          <label htmlFor="cuisine">Cuisine:</label>
          <select name="cuisine" id="cuisine" value={filters.cuisine} onChange={handleChange}>
            <option value="">Any</option>
            <option value="indian">Indian</option>
            <option value="italian">Italian</option>
            <option value="mexican">Mexican</option>
            <option value="chinese">Chinese</option>
            <option value="thai">Thai</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="diet">Diet:</label>
          <select name="diet" id="diet" value={filters.diet} onChange={handleChange}>
            <option value="">Any</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="keto">Keto</option>
            <option value="paleo">Paleo</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="mealType">Meal Type:</label>
          <select name="mealType" id="mealType" value={filters.mealType} onChange={handleChange}>
            <option value="">Any</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snack">Snack</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="health">Health:</label>
          <select name="health" id="health" value={filters.health} onChange={handleChange}>
            <option value="">Any</option>
            <option value="low-carb">Low-Carb</option>
            <option value="high-protein">High-Protein</option>
            <option value="gluten-free">Gluten-Free</option>
            <option value="low-fat">Low-Fat</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Discover;
