import { WishlistContext } from "./Context/wishlistContext.jsx";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { FiMinus } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { IoBagCheckSharp } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";
import { FaBehance } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

function ProductDetailss() {
    const productImages = [
        "./src/assets/chair1.png",
        "./src/assets/chair2.png",
        "./src/assets/chair3.png",
    ];

    const { wishlist, Wishlistt } = useContext(WishlistContext);

    const [mainImage, setMainImage] = useState(productImages[1]);

    
    const products = [
        {
            id: 1,
            title: "Alexander Roll Arm Sofa",
            price: 19.25,
            originalPrice: 30.35,
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23. It is a completely modern design and you feel comfortable to put on this hijab. Buy it at the best price.",
            sku: "BO1DOMX8SJ",
            categories: "Milk, Cream, Fermented",
            tags: "Cheese, Custard, Frozen",
        }
    ];

    return (
        <>
            <section className="aboutt-bg">
                <div className="container ">
                    <div className="row p-5">
                        <div className="col-md-12 mt-4 ">

                            <div className="about-title text-center fs-5 ">
                                <h1 className="display-2 fw-bold text-white">Product Details</h1>
                                <div className="d-flex justify-content-center">
                                    <span className="me-2"><Link to="/" className="dropdown-item">Home</Link></span>
                                    <TbPointFilled className="mt-1 text-white" />
                                    <p className="ms-2 text-white">Product Details </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>



            <section >
                <div className="container">
                    {products.map((product) => {
                        
                        const isInWishlist = wishlist.some(item => item.id === product.id);
                        
                        return (
                            <div className="row mt-5">

                                <div className="col-md-1">

                                    <div className="">
                                        {productImages.map((img, index) => (
                                            <img
                                                key={index}
                                                src={img}
                                                alt={`Product ${index}`}
                                                onClick={() => setMainImage(img)}
                                                className="w-100 border-1  mb-3 sp-img p-2 rounded-2"

                                            />
                                        ))}
                                    </div>

                                </div>

                                <div className="col-md-5">



                                    <div className="">
                                        <img
                                            src={mainImage}
                                            alt="Main Product"
                                            className="w-100 bp-img"
                                        />
                                    </div>

                                </div>

                                <div className="col-md-6">


                                    <div className="">
                                        <span className="me-3 r-const rounded-3 p-2">
                                            CONSTRUCTION
                                        </span>


                                        {[...Array(3)].map((_, i) => (
                                            <FaStar key={i} className="" color="#b18b5e" size={"20px"} />
                                        ))}
                                        <span className="ms-3 fw-bold">10 Reviews</span>


                                        <h2 className="mt-4">Alexander Roll Arm Sofa</h2>

                                        <p>
                                            <span className="text-muted text-decoration-line-through fs-4">$30.35</span>
                                            <span className="fs-2 fw-bold ms-3 p-price">$19.25</span>
                                        </p>

                                        <p className="fs-5 w-100">
                                            Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23. It is
                                            a completely modern design and you feel comfortable to put on this
                                            hijab. Buy it at the best price.
                                        </p>


                                        <div className="">
                                            <button className="rounded-pill p-2 ps-3 pe-3 countbtn">
                                                <span><FiMinus /></span>

                                                <span><GoPlus /></span>
                                            </button>
                                            <button className="rounded-pill cartbtn p-2 ps-4 pe-4 ms-2"><span>ADD TO CART <IoBagCheckSharp /></span></button>
                                            <button 
                                                className={`rounded-circle p-2 ms-2 modal-fav `}  
                                                onClick={() => Wishlistt(product)}
                                                title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
                                            >
                                                <FaHeart />
                                            </button>
                                        </div>


                                        <p className=" mt-4">
                                            <strong>SKU:</strong> BO1DOMX8SJ
                                        </p>
                                        <p className="">
                                            <strong>Categories:</strong> Milk, Cream, Fermented.
                                        </p>
                                        <p className="">
                                            <strong>Tags:</strong> Cheese, Custard, Frozen.
                                        </p>
                                        <p className="">
                                            <strong>Share:</strong> <FaFacebookF color="gray" size={"20px"} /> <FaTwitter color="gray" size={"20px"} />  <FaBehance color="gray" size={"20px"} /> <FaYoutube color="gray" size={"20px"} /> <FaLinkedinIn color="gray" size={"20px"} />
                                        </p>
                                    </div>
                                </div>
                           
                            </div>
                        );
                    })}
                </div>
            </section >
        </>
    );
}
export default ProductDetailss;