import { X } from "lucide-react";

function Cart({ cart, setCart }) {
  function increase(id) {
    setCart(cart.map((x) =>
      x.id === id
        ? { ...x, quantity: (x.quantity || 1) + 1 } : x
    ));
  }
  function decrease(id) {
    setCart(cart.map((x) =>
      x.id === id
        ? { ...x, quantity: Math.max(1, (x.quantity || 1) - 1) } : x
    ));
  }
  function remove(id) {
    setCart(cart.filter((x) => x.id !== id));
  }
  function placeorder(){
    alert("Your Order Placed Succesfully");
    setCart([]);
  }
  let totalQuantity = cart.reduce((sum, x) => sum + (x.quantity || 1), 0);
  let totalPrice = cart.reduce((sum, x) => sum + x.price * (x.quantity || 1), 0);
  return (
    <>
      <div className="display_shirts">
        {
          cart.map((x) => (

            <div key={x.id} className="display_card">
              <img src={x.image} alt="" />
              <h3>{x.name}</h3>
              <p>price:{x.price}</p>
              <p>discount:{x.discount}</p>
              <p>brand:{x.brand}</p>
              <div>
                <button onClick={() => decrease(x.id)}>-</button>
                <span>{x.quantity || 1}</span>
                <button onClick={() => increase(x.id)}>+</button>
              </div>
              <p> Subtotal:{x.price * (x.quantity || 1)}</p>
              <button onClick={() => remove(x.id)}> Remove </button>
            </div>

          ))}
      </div>

      {cart.length > 0 && (
        <div className="cart_total">
          <b>Total Quantity: {totalQuantity}</b>
          <b>Total Price: ₹{totalPrice}</b>
          <button className="cart_bt" onClick={placeorder}>Buy now</button>
        </div>
      )}
    </>
  )
}
export default Cart;