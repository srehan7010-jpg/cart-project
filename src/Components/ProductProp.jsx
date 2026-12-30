import { useDispatch } from "react-redux";
import { showToast } from "./Toast";
import { addCart } from "../Store/Slice/UserSlice";

export const ProductProp = ({ curElem }) => {
  const dispatch = useDispatch();

 const handleAddToCart = () => {
  dispatch(addCart(curElem));
  showToast(`${curElem.name} added to cart!`);
};

  return (
    <li className="li">
      <div>
        <img src={curElem.image} alt={curElem.name} className="card" />
      </div>
      <h2>Name: {curElem.name}</h2>
      <h3>Rating: {curElem.rating} ⭐</h3>
      <h4>Category: {curElem.category}</h4>
      <h4>Brand: {curElem.brand}</h4>
      <h4>
        Price: ₹{curElem.price} <del>₹{curElem.oldPrice}</del>
      </h4>
      <h4>Stock: {curElem.stock} left</h4>
      <p>
        <b>Description:</b> {curElem.description}
      </p>
      <button className="btn" onClick={handleAddToCart}>
        Add To Cart
      </button>
    </li>
  );
};