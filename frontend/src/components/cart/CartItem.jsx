import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import Spinner from "../common/Spinner";
import ButtonLoader from "../common/ButtonLoader";
import "./CartItem.css";

export default function CartItem({ item }) {
  const { updateCartItem, removeCartItem, updatingItemId, removingItemId } =
    useContext(CartContext);

  const isUpdating = updatingItemId === item.book._id;
  const isRemoving = removingItemId === item.book._id;
  const isBusy = isUpdating || isRemoving;

  const handleIncrease = () => {
    updateCartItem(item.book._id, item.quantity + 1);
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateCartItem(item.book._id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeCartItem(item.book._id);
  };

  return (
    <div className="cart-item">
      {/* Book information */}
      <Link to={`/books/${item.book._id}`} className="cart-item-book">
        <img
          src={item.book.image}
          alt={item.book.title}
          className="cart-item-img"
        />

        <div className="cart-item-info">
          <h3 className="cart-item-title">{item.book.title}</h3>

          <p className="cart-item-price">₹ {item.book.price}</p>
        </div>
      </Link>

      {/* Controls */}
      <div className="cart-item-controls">
        <div className="quantity-controls">
          <button
            className="qty-btn"
            onClick={handleDecrease}
            disabled={item.quantity <= 1 || isBusy}
            aria-label="Decrease quantity"
          >
            −
          </button>

          <span className="qty">
            {isUpdating ? (
              <Spinner size="sm" variant="primary" label="Updating quantity" />
            ) : (
              item.quantity
            )}
          </span>

          <button
            className="qty-btn"
            onClick={handleIncrease}
            disabled={isBusy}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          className="remove-btn"
          onClick={handleRemove}
          disabled={isBusy}
        >
          {isRemoving ? <ButtonLoader text="Removing..." /> : "Remove"}
        </button>
      </div>
    </div>
  );
}
