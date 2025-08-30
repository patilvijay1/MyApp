import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState([]);
  const [brands, setBrands] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        const list = res.data?.products ?? [];
        setProducts(list);
        setFilter(list);

        // Extract unique brands
        const uniqueBrands = [...new Set(list.map((p) => p.brand).filter(Boolean))].sort();
        setBrands(uniqueBrands);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Handle brand filter
  const handleFilter = (brand) => {
    setSelectedBrand(brand);
    let filtered = brand === "all" ? products : products.filter((p) => p.brand === brand);

    // apply search on brand filter also
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilter(filtered);
  };

  // Handle search
  const handleSearch = (term) => {
    setSearchTerm(term);
    let filtered =
      selectedBrand === "all"
        ? products
        : products.filter((p) => p.brand === selectedBrand);

    if (term.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(term.toLowerCase())
      );
    }
    setFilter(filtered);
  };

  return (
    <div className="home-container">
      {/* Dropdown + Search filter */}
      <div className="filter-bar">
        <select
          className="brand-dropdown"
          value={selectedBrand}
          onChange={(e) => handleFilter(e.target.value)}
        >
          <option value="all">All Brands</option>
          {brands.map((brand, i) => (
            <option key={i} value={brand}>
              {brand}
            </option>
          ))}
        </select>

        <input
          type="search"
          placeholder="Search by title..."
          className="search-box"
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      {/* Spinner when loading */}
      {loading && (
        <div className="spinner-container">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      )}

      {/* Products */}
      {!loading && (
        <main className="main-grid">
          {filter.length === 0 ? (
            <div className="status-text">
              No products found for <strong>{selectedBrand}</strong> with search{" "}
              <strong>{searchTerm}</strong>.
            </div>
          ) : (
            filter.map((product) => (
              <article className="card" key={product.id}>
                <img
                  className="card-img"
                  src={product.thumbnail}
                  alt={product.title}
                  loading="lazy"
                />
                <div className="card-body">
                  <h3 className="card-title">{product.title}</h3>
                  <p className="card-desc">{product.description}</p>

                  <div className="card-meta">
                    <span className="price">${product.price}</span>
                    <span className="rating">⭐ {product.rating}</span>
                  </div>

                  <div className="brand-line">
                    <small>Brand: {product.brand || "N/A"}</small>
                  </div>
                </div>
              </article>
            ))
          )}
        </main>
      )}
    </div>
  );
}

export default Home;
