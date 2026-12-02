import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((p) => p.id === item.id);
      if (existingItem) {
        // aumenta a quantidade se já existir
        return prevCart.map((p) =>
          p.id === item.id ? { ...p, quantidade: p.quantidade + 1 } : p
        );
      }
      return [...prevCart, item];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const totalItems = () =>
    cart.reduce((acc, item) => acc + (item.quantidade || 1), 0);

  const totalPrice = () =>
    cart.reduce((acc, item) => acc + item.preco * (item.quantidade || 1), 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
