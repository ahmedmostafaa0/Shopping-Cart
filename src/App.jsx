import CartItem from "./Components/CartItem";
import ShoppingCart from "./Components/ShoppingCart";
import { useCart } from "./context/cartContext";
import { useEffect } from "react";

const App = () => {
  const { setItems, allItems, setCartItemsFromStorage } = useCart();
  useEffect(() => {
    setItems()
    if(localStorage.getItem('cartItems') !== null && JSON.parse(localStorage.getItem('cartItems')).length !== 0){
      setCartItemsFromStorage()
    }
  }, [setItems, setCartItemsFromStorage]);

  return (
    <div className="grid place-items-center py-20">
      <h1 className="lg:text-5xl md:text-4xl text-3xl italic text-gray-500 mb-16 text-center px-10">
        Trend Alert: Must-Have Outfits of the season
      </h1>
      <ShoppingCart />
      <div className="grid xl:grid-cols-3 lg:grid-cols-2 gap-10 place-items-start xl:px-6 lg:px-10">
        {allItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default App;
