import CartButtons from "./CartButtons";

const CartItem = ({ item, fromCart }) => {
  const { id, name, price, imageUrl } = item;
  return (
    <div
      key={id}
      className={`relative group border border-zinc-200 rounded-md p-22 bg-white flex flex-col gap-y-2`}
    >
      <img
        src={imageUrl}
        alt={name}
        className={`${
          !fromCart && "group-hover:-translate-y-2 transition-all w-40 h-40"
        } object-cover duration-500 rounded-md`}
      />
      <div className="absolute bottom-5 left-5">
        <h1 className={`text-zinc-700 ${fromCart && "text-sm"}`}>{name}</h1>
        <span className={`text-pink-400 ${fromCart && "text-sm"}`}>
          ${price}
        </span>
      </div>
      <CartButtons item={item} fromCart={fromCart} />
    </div>
  );
};

export default CartItem;
