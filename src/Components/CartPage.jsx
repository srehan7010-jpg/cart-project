import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeCart, clearAllCart } from "../Store/Slice/UserSlice";
import { showToast } from "./Toast";
import "../Cart.css";

const CartPage = () => {
    const cartItems = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
    const totalMRP = cartItems.reduce(
        (total, item) => total + item.oldPrice * item.quantity,
        0
    );
    const savings = totalMRP - totalPrice;

   const handlePlaceOrder = () => {
  showToast(`🎉 Order Placed Successfully! Total: ₹${totalPrice}`);
  dispatch(clearAllCart());
  setTimeout(() => navigate("/"), 800);
};

const handleRemove = (item) => {
  dispatch(removeCart(item.id));
  showToast(`${item.name} removed from cart!`, "remove");
};

const handleClearAll = () => {
  dispatch(clearAllCart());
  showToast("All items cleared from cart!", "remove");
};

    if (cartItems.length === 0) {
        return (
            <div className="empty-cart">
                <h2>Your Cart is Empty 🛒</h2>
                <p>No products added yet.</p>
                <Link to="/">
                    <button>Continue Shopping</button>
                </Link>
            </div>
        );
    }

    return (
        <main className="cart-page">
            <h1>My Cart ({cartItems.length} items)</h1>

            <div className="cart-layout">
                <div className="cart-items">
                    {cartItems.map((item) => (
                        <div key={item.id} className="cart-item">
                            <img src={item.image} alt={item.name} />
                            <div className="cart-item-info">
                                <h3>{item.name}</h3>
                                <p>
                                    {item.brand} | {item.category}
                                </p>
                                <p>Qty: {item.quantity}</p>
                                <h4>
                                    ₹{item.price * item.quantity}{" "}
                                    <del>₹{item.oldPrice * item.quantity}</del>
                                </h4>
                                <button
                                    className="remove-btn"
                                    onClick={() => handleRemove(item)}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h3>Price Details</h3>
                    <p>
                        Total MRP: <span>₹{totalMRP}</span>
                    </p>
                    <p>
                        You Save: <span className="green">- ₹{savings}</span>
                    </p>
                    <hr />
                    <h3>Total: ₹{totalPrice}</h3>

                    <button className="checkout-btn" onClick={handlePlaceOrder}>
                        Place Order
                    </button>

                    <button className="clear-btn" onClick={handleClearAll}>
                        Clear All Cart
                    </button>

                    <Link to="/">
                        <button className="back-btn">Continue Shopping</button>
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default CartPage;