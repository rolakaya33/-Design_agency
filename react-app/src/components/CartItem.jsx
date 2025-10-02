import { useContext } from "react";
import { IoMdClose } from "react-icons/io";
import CartContext from "../Context/CartContext.jsx";
import { GoPlus } from "react-icons/go";
import { HiMiniMinusSmall } from "react-icons/hi2";
const CartItem = ({ item }) => {
  const { removeFromCart , updateQuantity } = useContext(CartContext);

  return (
    <tr>
      <td>
        <img src={item.src} alt={item.alt} className="w-25" />
      </td>
      <td className="text-muted align-middle">{item.title}</td>
       
       <td className="text-muted align-middle">${item.price}</td>
         <td className="text-muted align-middle"><span className="quantity-border p-3 "><button className="border-0 bg-transparent me-1" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
            <HiMiniMinusSmall size={"20px"}/></button> {item.quantity}
          <button className="border-0 bg-transparent ms-2" onClick={() => updateQuantity(item.id, item.quantity + 1)}><GoPlus size={"20px"}/></button></span></td>
        <td className="text-muted align-middle">{item.price * item.quantity} USD</td>

      <td>
        <button
          onClick={() => removeFromCart(item.id)}
          className="border-0 bg-transparent mt-4"
        >  <IoMdClose size={24} />
        </button>
      </td>
    </tr>
  );
};

export default CartItem;
