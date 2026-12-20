import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [addingItemId, setAddingItemId] = useState(null);
  const [updatingItemId, setUpdatingItemId] = useState(null);
  const [removingItemId, setRemovingItemId] = useState(null);

  async function fetchCart({ silent = false } = {}) {
    if (!user) return;
    try {
      if (silent) {
        setIsRefreshing(true);
      } else {
        setLoading(true);
      }
      const res = await api.get("/cart");
      setCart(res.data);
      // console.log(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      if (silent) {
        setIsRefreshing(false);
      } else {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart([]);
    }
  }, [user]);

  //Add To Cart
  const addToCart = async (bookId) => {
    try {
      setAddingItemId(bookId);
      await api.post("/cart", { bookId });
      await fetchCart({ silent: true });
      toast.success("Item Added to Cart");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add item to cart");
    } finally {
      setAddingItemId(null);
    }
  };

  //Update Cart
  const updateCartItem = async (bookId, quantity) => {
    try {
      setUpdatingItemId(bookId);
      await api.put(`/cart/${bookId}`, { quantity });
      await fetchCart({ silent: true });
      toast.success("Cart Updated");
    } catch (error) {
      console.error(error);
      toast.error("Failed to Update Cart");
    } finally {
      setUpdatingItemId(null);
    }
  };

  //Remove From Cart
  const removeCartItem = async (bookId) => {
    try {
      setRemovingItemId(bookId);
      await api.delete(`/cart/${bookId}`);
      await fetchCart({ silent: true });
      toast.success("Item removed from cart");
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove item from cart");
    } finally {
      setRemovingItemId(null);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        isRefreshing,
        addingItemId,
        updatingItemId,
        removingItemId,
        fetchCart,
        addToCart,
        updateCartItem,
        removeCartItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
