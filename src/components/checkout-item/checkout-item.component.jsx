import "./checkout-item.styles.scss";
import { useContext } from "react";
import { CartContext } from "../../context/cart-context";

const CheckOutItem = ({ cartItem }) => {
  const { removedCart, addItemToCart, removeItemToCart } =
    useContext(CartContext);
  const { name, imageUrl, price, quantity } = cartItem;

  const removedCartHandler = () => removedCart(cartItem);
  const addItemtHandler = () => addItemToCart(cartItem);
  const removeItemHandler = () => removeItemToCart(cartItem);

  return (
    <div className="checkout-item-container">
      <div className="image-container ">
        <img src={imageUrl} alt={`${name}`} />
      </div>
      <span className="name">{name}</span>
      <span className="quantity">
        <div className="arrow" onClick={removeItemHandler}>
          &#10094;
        </div>
        <span className="value"> {quantity} </span>
        <div className="arrow" onClick={addItemtHandler}>
          &#10095;
        </div>
      </span>
      <span className="price"> {price}</span>

      <div className="remove-button" onClick={removedCartHandler}>
        &#10005;
      </div>
    </div>
  );
};

export default CheckOutItem;
