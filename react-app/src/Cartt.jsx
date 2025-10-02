import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import { useContext } from "react";
import CartItem from "./components/CartItem.jsx";
import CartContext from "./Context/CartContext.jsx";
import Cart from "./components/Cart.jsx";

function Cartt() {
  const { cart, totalPrice } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <>
        <h2 className="text-center">Your Cart is Empty</h2>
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
                <h1 className="display-2 fw-bold text-white">Cart</h1>
                <div className="d-flex justify-content-center">
                  <span className="me-2">
                    <Link to="/" className="dropdown-item">Home</Link>
                  </span>
                  <TbPointFilled className="mt-1 text-white" />
                  <p className="ms-2 text-white">Cart</p>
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
                 <th>Quantity</th>
              <th>Total</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </tbody>
        </table>
        </div>
        </div>
      </div>


      <div className="container mt-5">
        <div className="row">
          <div className="col-md-6 ">
            <h4>Cart totals</h4>
            <div className="mt-3 
            d-flex justify-content-between align-items-center total-border p-3">
              <p className="total-text fs-4 fw-bold">Total:</p>
              <span className="fw-bold fs-5">{totalPrice} USD</span>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default Cartt;
