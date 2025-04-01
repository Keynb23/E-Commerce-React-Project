import React from "react";

function Filter() {

    const Filter = () => {
        return (
            <div className="filter-container">
                <h2>Filter</h2>
                <div className="filter-item">
                    <label htmlFor="category">Category:</label>
                    <select id="category" name="category">
                        <option value="">All</option>
                        <option value="category1">Category 1</option>
                        <option value="category2">Category 2</option>
                        <option value="category3">Category 3</option>
                    </select>
                </div>
                <div className="filter-item">
                    <label htmlFor="price-range">Price Range:</label>
                    <input type="range" id="price-range" name="price-range" min="0" max="100" step="1" />
                </div>
                <div className="filter-item">
                    <label htmlFor="sort">Sort by:</label>
                    <select id="sort" name="sort">
                        <option value="price-asc">Price (Low to High)</option>
                        <option value="price-desc">Price (High to Low)</option>
                        <option value="name-asc">Name (A to Z)</option>
                        <option value="name-desc">Name (Z to A)</option>
                    </select>
                </div>
            </div>  
        );
    };  

}

    export default Filter;