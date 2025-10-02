import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import { useContext } from "react";
import { WishlistContext } from "./Context/wishlistContext.jsx";
import WishlistItem from "./components/WishlistItem.jsx";

function Wishlistt() {
  const { wishlist } = useContext(WishlistContext);

  if (wishlist.length === 0) {
    return (
      <>
        <h2 className="text-center">Your Wishlist is Empty</h2>
        <div className="text-center mt-4 ">
          <Link to="/" className="back-home-btn">
            Go to Home
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <section className="aboutt-bg">
        <div className="container">
          <div className="row p-5">
            <div className="col-md-12 mt-4">
              <div className="about-title text-center fs-5">
                <h1 className="display-2 fw-bold text-white">Wishlist</h1>
                <div className="d-flex justify-content-center">
                  <span className="me-2">
                    <Link to="/" className="dropdown-item">Home</Link>
                  </span>
                  <TbPointFilled className="mt-1 text-white" />
                  <p className="ms-2 text-white">Wishlist</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <div className="container mt-5 ">
        <div className="row">
          <div className="col-md-12 item-overflow">
       
        <table className="table table-bordered text-center">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Unit Price</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {wishlist.map((item) => (
              <WishlistItem key={item.id} item={item} />
            ))}
          </tbody>
        </table>
         </div>
          </div>
      </div>
    </>
  );
}

export default Wishlistt;
