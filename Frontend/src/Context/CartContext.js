import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  const fetchCart = async () => {
    try {
      const res = await axios.get("http://localhost:5000/cart");
      console.log("Fetched cart:", res.data);
      setItems(res.data);
    } catch (err) {
      console.error("Failed to fetch cart", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addItem = async (book) => {
    try {
      await axios.post("http://localhost:5000/cart", {
        book_id: book.id,
      });
      fetchCart();
    } catch (err) {
      console.error("Failed to add item", err);
    }
  };

  const removeItem = async (cartId) => {
    try {
      await axios.delete(`http://localhost:5000/cart/${cartId}`);
      fetchCart();
    } catch (err) {
      console.error("Failed to remove item", err);
    }
  };

  const updateQuantity = async (cartId, quantity) => {
    try {
      await axios.put(`http://localhost:5000/cart/${cartId}`, { quantity });
      fetchCart();
    } catch (err) {
      console.error("Failed to update quantity", err);
    }
  };

  const clearCart = async () => {
    try {
      await axios.delete(`http://localhost:5000/cart`);
      fetchCart();
    } catch (err) {
      console.error("Failed to clear cart", err);
    }
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
