import { useUIStore } from "../../store/useUIStore";
import { useCartStore } from "../../store/useCartStore";

const CartDrawer = () => {
  const { isCartOpen, toggleCart } = useUIStore();
  const { cart } = useCartStore();

  return (
    <div
      className={`fixed top-0 right-0 w-80 h-full bg-white shadow transition ${
        isCartOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <button onClick={toggleCart}>Close</button>

      {cart.map((item) => (
        <div key={item._id}>
          <p>{item.name}</p>
          <p>{item.qty}</p>
        </div>
      ))}
    </div>
  );
};

export default CartDrawer;