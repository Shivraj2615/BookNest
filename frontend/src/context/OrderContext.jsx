import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import { AuthContext } from "./AuthContext";

export const OrderContext = createContext();

export function OrderProvider({ children }) {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [cancellingOrderId, setCancellingOrderId] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  //Single function that can fetch both user and admin orders
  async function fetchMyOrders(apiPath, { silent = false } = {}) {
    try {
      if (!silent) {
        setLoading(true);
      }
      const res = await api.get(apiPath);
      setOrders(res.data.orders);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch orders");
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }

    if (user.role === "user") {
      fetchMyOrders("/orders/user");
    } else if (user.role === "admin") {
      fetchMyOrders("/orders");
    }
  }, [user]);

  // Place Order
  const addOrder = async () => {
    try {
      setPlacingOrder(true);
      await api.post("/orders");
      toast.success("Order placed successfully");
      await fetchMyOrders("/orders/user", { silent: true });
      return true;
    } catch (error) {
      console.error(error);
      toast.error("Failed to place order");
      return false;
    } finally {
      setPlacingOrder(false);
    }
  };

  // Cancel Order
  const cancelOrder = async (orderId) => {
    try {
      setCancellingOrderId(orderId);
      await api.put(`/orders/${orderId}`);
      toast.success("Order cancelled successfully");
      await fetchMyOrders("/orders/user", { silent: true });
    } catch (error) {
      console.error(error);
      toast.error("Failed to cancel order");
    } finally {
      setCancellingOrderId(null);
    }
  };

  // Update Order(admin)
  const updateOrder = async (orderId, status) => {
    try {
      setUpdatingOrderId(orderId);
      await api.put(`/orders/${orderId}/status`, { status });
      toast.success("Order updated successfully");
      await fetchMyOrders("/orders", { silent: true });
    } catch (error) {
      console.error(error);
      toast.error("Failed to update order");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        loading,
        placingOrder,
        cancellingOrderId,
        updatingOrderId,
        fetchMyOrders,
        addOrder,
        cancelOrder,
        updateOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}
