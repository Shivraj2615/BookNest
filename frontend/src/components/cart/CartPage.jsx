import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import SkeletonLoader from "../common/SkeletonLoader";
import Spinner from "../common/Spinner";
import "./CartPage.css";

export default function CartPage() {
  const { cart, loading, isRefreshing } = useContext(CartContext);

  if (loading) {
    return <SkeletonLoader variant="cart" count={3} />;
  }

  if (!cart || cart.length === 0)
    return <h3 className="cart-message">No Items in Cart</h3>;

  return (
    <div className="cart-page">
      <div className="cart-items">
        {isRefreshing && (
          <p className="cart-loading bn-inline-loader">
            <Spinner size="sm" variant="primary" label="Updating cart" />
            <span>Updating cart...</span>
          </p>
        )}
        {cart.map((item) => (
          <CartItem key={item._id} item={item} />
        ))}
      </div>
      <CartSummary cart={cart} />
    </div>
  );
}
