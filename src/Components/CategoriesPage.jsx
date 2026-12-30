import { Link } from "react-router-dom";
import products from "./ProductsData.json";
import "../Categories.css";

const categoryData = [
  {
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
    desc: "Headphones, Watch, Speaker, Earbuds",
  },
  {
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600",
    desc: "T-Shirt, Jacket, Shoes, Handbag",
  },
  {
    name: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600",
    desc: "Cookware, Coffee Maker, Lamp, Clock",
  },
  {
    name: "Beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    desc: "Serum, Makeup, Dryer, Lipstick",
  },
  {
    name: "Sports",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600",
    desc: "Yoga Mat, Dumbbell, Football, Bottle",
  },
];

const CategoriesPage = () => {
  return (
    <main className="categories-page">
      <h1 className="ns">Shop By Category</h1>
      <p className="cat-subtitle">Choose a category to explore products</p>

      <div className="category-grid">
        {categoryData.map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length;
          return (
            <Link
              key={cat.name}
              to={`/category/${cat.name}`}
              className="category-card"
            >
              <img src={cat.image} alt={cat.name} />
              <div className="category-card-info">
                <h2>{cat.name}</h2>
                <p>{cat.desc}</p>
                <span>{count} Products →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
};

export default CategoriesPage;