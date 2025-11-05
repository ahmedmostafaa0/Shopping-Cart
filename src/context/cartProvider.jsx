import { useCallback, useState } from "react";
import { allProducts } from "./../assets/data/index";
import { CartContext } from "./cartContext";

export const CartProvider = ({ children }) => {
  const [allItems, setAllItems] = useState([]);

  const setItems = useCallback(() => {
    setAllItems(allProducts);
  }, []);

  const addToCart = (item) => {
    setAllItems((prevItems) => {
      return prevItems.map((prevItem) => {
        if (prevItem.inCart) {
          return prevItem;
        }
        return prevItem.id === item.id
          ? { ...prevItem, inCart: true }
          : prevItem;
      });
    });
  };

  const removeFromCart = (item) => {
    setAllItems((prevItems) => {
      return prevItems.map((prevItem) => {
        return prevItem.id === item.id
          ? { ...prevItem, inCart: false, quantity: 1 }
          : prevItem;
      });
    });
  };

  const updateQuantity = (item, amount) => {
    setAllItems((prevItems) => {
      return prevItems.map((prevItem) => {
        return prevItem.id === item.id
          ? { ...prevItem, quantity: prevItem.quantity + amount }
          : prevItem;
      });
    });
  };

  const setLocalStorage = useCallback(() => {
    if (allItems.length !== 0) {
      const inCartItems = allItems.filter((item) => item.inCart);
      localStorage.setItem("cartItems", JSON.stringify(inCartItems));
    }
  }, [allItems]);

  const setCartItemsFromStorage = useCallback(() => {
    if (localStorage.getItem("cartItems") !== null) {
      const storageItems = JSON.parse(localStorage.getItem("cartItems"));

      setAllItems((prevItems) => {
        return prevItems.map((prevItem) => {
          const matchedItem = storageItems.find(storageItem => storageItem.id === prevItem.id)
          return matchedItem ? matchedItem : prevItem;
        });
      });
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        allItems,
        setItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        setLocalStorage,
        setCartItemsFromStorage
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
