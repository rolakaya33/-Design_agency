import { WishlistContext } from "../Context/wishlistContext.jsx";
import { useContext } from "react";
import { IoMdClose } from "react-icons/io";
const WishlistItem = ({ item }) => {
  const { removeFromWishlist } = useContext(WishlistContext);

  return (
    <tr>
      <td>
        <img src={item.src} alt={item.alt} className="w-25" />
      </td>
      <td className="text-muted align-middle">{item.title}</td>
      <td className="text-muted align-middle">${item.price}</td>
      <td>
        <button
          onClick={() => removeFromWishlist(item.id)}
          className="border-0 bg-transparent mt-4"
        >  <IoMdClose size={24} />
        </button>
      </td>
    </tr>
  );
};

export default WishlistItem;
