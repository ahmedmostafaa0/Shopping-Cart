import { useCart } from "../context/cartContext";

const CartButtons = ({ item, fromCart }) => {
  const { addToCart, removeFromCart, updateQuantity } = useCart();
  return (
    <div className={`absolute top-5 right-5 ${fromCart && 'scale-90'}`}>
      <div className="space-x-3">
        {!item.inCart ? (
          <button
            onClick={() => addToCart(item)}
            className="cursor-pointer bg-zinc-400 px-2 py-1 rounded-md text-sm text-white border hover:bg-zinc-500 transition-colors"
          >
            +Add to cart
          </button>
        ) : (
            
          <div>
            <div className="flex">
                <button className="border border-gray-400 rounded-lg px-3 cursor-pointer flex items-end" onClick={() => {
                    if(item.quantity === 1){
                        removeFromCart(item)
                    }else{
                        updateQuantity(item, -1)
                    }
                }}>-</button>
                <p className="flex items-center gap-x-1 mx-1">
                <span className="min-w-7 bg-green-100 grid place-items-center rounded-full border border-gray-400">{item.quantity}</span> <span className="text-xs">in cart</span>
                </p>
                <button onClick={() => {updateQuantity(item, +1)}} className="border border-gray-400 rounded-lg px-3 cursor-pointer">+</button>
            </div>
            <button onClick={() => removeFromCart(item)} className="cursor-pointer block mx-auto bg-pink-300 rounded-md mt-2 px-2 py-1 text-sm text-white hover:bg-pink-400">Remove</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartButtons;
