import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "./ProductsData.json";
import { ProductProp } from "./ProductProp";
import "../Shop.css";

const ShopProducts = ({ search }) => {
  const { categoryName } = useParams();

  // If URL is /category/Electronics, start with Electronics. Otherwise All.
  const [category, setCategory] = useState(categoryName || "All");
  const [sortBy, setSortBy] = useState("featured");
  const [sortOpen, setSortOpen] = useState(false);
  const sortMenuRef = useRef(null);
  const sortOptions = [
    { value: "featured", label: "Sort: Featured" },
    { value: "low-high", label: "Price: Low to High" },
    { value: "high-low", label: "Price: High to Low" },
    { value: "rating", label: "Rating: High to Low" },
    { value: "name", label: "Name: A to Z" },
  ];

  useEffect(() => {
    const closeSortMenu = (event) => {
      if (!sortMenuRef.current?.contains(event.target)) {
        setSortOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSortOpen(false);
    };

    document.addEventListener("pointerdown", closeSortMenu);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", closeSortMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // 1. CATEGORY FILTER - from URL or button
  let filtered =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  // 2. SEARCH FILTER
  if (search) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase())
    );
  }

  // 3. SORT
  let sorted = [...filtered];
  if (sortBy === "low-high") sorted.sort((a, b) => a.price - b.price);
  else if (sortBy === "high-low") sorted.sort((a, b) => b.price - a.price);
  else if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
  else if (sortBy === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main>
      <h1 className="ns">
        {category === "All" ? "TROLLY - Shop Products" : `${category} Products`}
      </h1>

      {category !== "All" && (
        <p style={{ textAlign: "center", marginBottom: "10px" }}>
          <Link to="/categories" style={{ color: "#0f2a0f", fontWeight: 700 }}>
            ← Back to All Categories
          </Link>
        </p>
      )}

      <div className="filter-bar">
        <div className="category-btns">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={category === cat ? "cat-btn active" : "cat-btn"}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="sort-control" ref={sortMenuRef}>
          <button
            type="button"
            className="sort-select"
            aria-haspopup="menu"
            aria-expanded={sortOpen}
            aria-controls="sort-options"
            onClick={() => setSortOpen((open) => !open)}
          >
            {sortOptions.find((option) => option.value === sortBy).label}
            <span className={`sort-chevron ${sortOpen ? "open" : ""}`} aria-hidden="true">
              ▾
            </span>
          </button>
          <div
            id="sort-options"
            className={`sort-options ${sortOpen ? "open" : ""}`}
            role="menu"
            aria-hidden={!sortOpen}
          >
            {sortOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={sortBy === option.value}
                disabled={!sortOpen}
                className={sortBy === option.value ? "selected" : ""}
                onClick={() => {
                  setSortBy(option.value);
                  setSortOpen(false);
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="result-count">
        Showing {sorted.length} products
        {search && <> for "<b>{search}</b>"</>}
        {category !== "All" && ` in ${category}`}
      </p>

      <ul className="unli">
        {sorted.map((curElem) => (
          <ProductProp key={curElem.id} curElem={curElem} />
        ))}
      </ul>

      {sorted.length === 0 && (
        <p style={{ textAlign: "center", padding: "30px" }}>
          No products found for "{search}" 😕
        </p>
      )}
    </main>
  );
};

export default ShopProducts;