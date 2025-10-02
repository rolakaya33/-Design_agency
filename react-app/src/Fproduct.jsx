import { WishlistContext } from "./Context/wishlistContext.jsx";
import { useContext } from "react";
import { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { LuEye } from "react-icons/lu";
import { RiShoppingBag3Line } from "react-icons/ri";
import { IoHeartOutline } from "react-icons/io5";
import { Modal} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { CiStar } from "react-icons/ci";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { FiMinus } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { IoBagCheckSharp } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from './Context/CartContext'; 

function Fproduct() {
  const { wishlist, Wishlistt } = useContext(WishlistContext);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);


      const { addToCart } = useCart();
    const [activeFilter, setActiveFilter] = useState("all");

  const handleShowModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    arrows: false,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  const products = [
    {
      id: 1,
      src: "./src/assets/product1.png",
      alt: "1",
      title: "Brasslegged Armchair",
      price: 19.25,
      discount: "10% Off",
      dsc: "Disposable Surgical Face Mask",
      description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23. It is a completely modern design and you feel comfortable to put on this hijab. Buy it at the best price.",
    },
    {
      id: 2,
      src: "./src/assets/product2.png",
      alt: "2",
      title: "Alexander roll Arm sofa",
      price: 19.25,
      dsc: "Disposable Surgical Face Mask",
      description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23. It is a completely modern design and you feel comfortable to put on this hijab. Buy it at the best price.",
    },
    {
      id: 3,
      src: "./src/assets/product3.png",
      alt: "3",
      title: "Chair pillow",
      price: 19.25,
      discount: "15% Off",
      dsc: "Disposable Surgical Face Mask",
      description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23. It is a completely modern design and you feel comfortable to put on this hijab. Buy it at the best price.",
    },
    {
      id: 4,
      src: "./src/assets/product4.png",
      alt: "4",
      title: "Leather Chair",
      price: 19.25,
      dsc: "Disposable Surgical Face Mask",
      description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23. It is a completely modern design and you feel comfortable to put on this hijab. Buy it at the best price.",
    }
  ];


    const handleAddToCart = (product) => {
        addToCart(product);
        
    };

  return (
    <>
      <section className="fproduct-section mb-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 mt-5 text-center">
              <div className="fproduct-span text-center mt-5">
                <span className="p-2 fw-bold">TOP SALE</span>
              </div>
              <h1 className="display-4 fw-bold mt-4 text-center">Featured Product</h1>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <Slider {...settings}>
                {products.map((product) => {
                  return (
                    <div key={product.id} >
                      <div
                        className="product-card ms-3"
                        onMouseEnter={() => setHoveredProduct(product.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                      >
                        <div className="product-img">
                          {product.discount && (
                            <span className="product-discount p-1 rounded-3">{product.discount}</span>
                          )}
                          <img src={product.src} alt={product.alt} className="" />

                          <div className={`product-icon ${hoveredProduct === product.id ? 'show' : ''}`}>
                            <button className="p-icon p-1 border-0"    onClick={() => handleAddToCart(product)}><RiShoppingBag3Line size={"28px"} /></button>
                            <span className="p-icon p-1 border-0" onClick={() => handleShowModal(product)}>
                              <LuEye size={"30px"} />
                            </span>
                            <button className="p-icon p-1 border-0" onClick={() => Wishlistt(product)} > 
                              <IoHeartOutline size={"30px"} /> 
                            </button>
                          </div>
                        </div>
                        <div className="product-info">
                          <h3>{product.title}</h3>
                          <span><CiStar size={"20px "} color="#e8c54a" /> <CiStar size={"20px "} color="#e8c54a" /> <CiStar size={"20px "} color="#e8c54a" /> <CiStar size={"20px "} color="#e8c54a" /> <CiStar size={"20px "} color="#e8c54a" /></span>
                          <p className="product-price">{product.price}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </Slider>
            </div>
          </div>
        </div>
      </section>

      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton className="border-0">
        </Modal.Header>
        <Modal.Body>
          {selectedProduct && (
            <div className="modal-product-content">
              <img src={selectedProduct.src} alt={selectedProduct.alt} className="img-fluid mb-3" />
              <div className="reviews d-flex">
                <p className="r-const me-2 p-1 rounded-2 ">Construction</p>
                <span><FaStar size={"20px "} color="#b18b5e" /><FaStar size={"20px "} color="#b18b5e" /><FaRegStarHalfStroke size={"20px "} color="#b18b5e" /> </span>
                <p className="review ms-2">10 Reviews</p>
              </div>
              <p className="fs-2 fw-bold">{selectedProduct.dsc}</p>
              <p className="product-price fw-bold"> <span className="text-decoration-line-through text-muted fw-light">$30.35 </span>{selectedProduct.price}</p>
              <p>Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23. It is a completely modern design and you feel comfortable to put on this hijab. Buy it at the best price.</p>
              <button className="rounded-pill p-2 ps-3 pe-3 countbtn">
                <span><FiMinus /></span>
                <span><GoPlus /></span>
              </button>
              <button className="rounded-pill cartbtn p-2 ps-4 pe-4 ms-2" ><span>ADD TO CART <IoBagCheckSharp /></span></button>
              <button className="rounded-circle p-2 ms-2 modal-fav" onClick={() => Wishlistt(selectedProduct)}>
                <FaHeart />
              </button>
              {selectedProduct.discount && (
                <span className="product-discount">{selectedProduct.discount}</span>
              )}
            </div>
          )}
        </Modal.Body>
      </Modal>

      <section>
        <div className="container-fluid">
          <div className="row mb-5">
            <div className="col-xl-12 ">
              <div className="hot-bg1 d-flex align-items-center justify-content-center ">
                <div className="hot-bg2 w-75 m-4 p-1">
                  <div className="hot-border  ">
                    <div className="hot-text text-center p-5  ">
                      <p className="text-white fw-bold">HOT DEAL furniture</p>
                      <h2 className="text-white fs-1 fw-bold mb-4">Live Furniture
                        <br />
                        Your Love
                      </h2>
                      <Link to="/ProductDetails" className="text-decoration-none text-dark p-3 fw-bold hot-btn">BUY NOW &gt;</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Fproduct;