import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import { AuthContext } from "./AuthContext";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addingWishlistId, setAddingWishlistId] = useState(null);
  const [removingWishlistId, setRemovingWishlistId] = useState(null);

  // Get wishlist
  const getWishlist = async ({ silent = false } = {}) => {
    if (!user) return;

    try {
      if (!silent) {
        setLoading(true);
      }
      const res = await api.get("/wishlist");

      // ✅ ensure wishlist is ALWAYS valid
      const safeWishlist = Array.isArray(res.data)
        ? res.data.filter((item) => item && item.book)
        : [];

      setWishlist(safeWishlist);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load wishlist");
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (user) {
      getWishlist();
    } else {
      setWishlist([]);
    }
  }, [user]);

  // Add to wishlist
  const addToWishlist = async (bookId) => {
    try {
      setAddingWishlistId(bookId);
      await api.post(`/wishlist/${bookId}`);
      toast.success("Book added to wishlist");
      await getWishlist({ silent: true });
    } catch (error) {
      console.error(error);
      toast.error("Failed to add book to wishlist");
    } finally {
      setAddingWishlistId(null);
    }
  };

  // Remove from wishlist
  const removeFromWishlist = async (bookId) => {
    try {
      setRemovingWishlistId(bookId);
      await api.delete(`/wishlist/${bookId}`);
      toast.success("Book removed from wishlist");
      await getWishlist({ silent: true });
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove book from wishlist");
    } finally {
      setRemovingWishlistId(null);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loading,
        addingWishlistId,
        removingWishlistId,
        getWishlist,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
