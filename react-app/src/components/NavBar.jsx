import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";
import { GoHeart } from "react-icons/go";
import { BsBagCheck } from "react-icons/bs";
import { HiBars3BottomLeft } from "react-icons/hi2";
import { LiaSearchSolid } from "react-icons/lia";
import CartContext from "../Context/CartContext";
import { useCart } from "../Context/CartContext";


function NavBar() {
  const {totalItems} = useCart(CartContext);

    return (


        <nav className="navbar navbar-expand-lg">
            <div className="container-fluid">
                <Link to="/"><img src={logo} alt="logo" /></Link>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-5 mt-4 ">
                        <li className="nav-item " >
                            <div class="dropdown me-4 ">
                                <button className="top-dropdown-btn dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                                    <Link to="/" className="nav-link active fw-bold">Home</Link>
                                </button>
                                <ul className="dropdown-menu mt-3" aria-labelledby="dropdownMenuButton1">
                                    <li><Link to="/" className="dropdown-item">Home</Link></li>

                                    <li><Link to="/Pharmacy" className="dropdown-item">Pharmacy Store</Link></li>
                                    <li>  <Link to="/Furniture" className="dropdown-item">Furniture Store</Link>
                                    </li>
                                    <li>  <Link to="/Grocery" className="dropdown-item">Grocery Store</Link></li>
                                </ul>
                            </div>

                        </li>
                        <li className="nav-item me-3 mb-3">

                            <Link to="/About" className="nav-link fw-bold">About</Link>

                        </li>
                        <li className="nav-item">
                            <div class="dropdown me-4 ">
                                <button className="top-dropdown-btn dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                                    <Link to="/Shop" className="nav-link fw-bold">Shop</Link>

                                </button>
                                <ul className="dropdown-menu mt-3" aria-labelledby="dropdownMenuButton1">
                                    <li><Link to="/Product" className="dropdown-item">Shop</Link></li>
                                    <li><Link to="/Product" className="dropdown-item">Product</Link></li>
                                    <li>  <Link to="/ProductDetails" className="dropdown-item">Product Details</Link>
                                    </li>
                                    <li>  <Link to="/Wishlist" className="dropdown-item">Wishlist</Link></li>
                                    <li>  <Link to="/Cart" className="dropdown-item">Cart</Link></li>
                                </ul>
                            </div>
                        </li>
                        <li className="nav-item">
                            <div class="dropdown me-4 ">
                                <button className="top-dropdown-btn dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                                    <Link to="/Pages" className="nav-link  fw-bold">Pages</Link>

                                </button>
                                <ul className="dropdown-menu mt-3" aria-labelledby="dropdownMenuButton1">
                                    <li><Link to="/About" className="dropdown-item">Pages</Link></li>
                                    <li><Link to="/About" className="dropdown-item">About Us</Link></li>
                                    <li>  <Link to="/Find" className="dropdown-item"> Find a Store</Link></li>
                                    <li>  <Link to="/Portfolio" className="dropdown-item">Portfolio</Link></li>
                                    <li>  <Link to="/PortfolioDetails" className="dropdown-item">Portfolio Details</Link></li>
                                    <li>  <Link to="/ComingSoon" className="dropdown-item">Coming Soon</Link></li>

                                    <li>  <Link to="/Error" className="dropdown-item">404</Link></li>
                                </ul>
                            </div>
                        </li>
                        <li className="nav-item">
                            <div className="dropdown me-4 ">
                                <button className="top-dropdown-btn dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                                    <Link to="/Blog" className="nav-link  fw-bold">Blog</Link>
                                </button>
                                <ul className="dropdown-menu mt-3" aria-labelledby="dropdownMenuButton1">
                                    <li><Link to="/BlogDefault" className="dropdown-item">Blog</Link></li>
                                    <li><Link to="/BlogDefault" className="dropdown-item">Blog Default</Link></li>
                                    <li>  <Link to="/BlogGrid" className="dropdown-item">Blog Grid</Link>
                                    </li>
                                    <li>  <Link to="/BlogDefault" className="dropdown-item">Blog Details</Link></li>
                                </ul>
                            </div>

                        </li>
                        <li className="nav-item">

                            <Link to="/Contact" className="nav-link  fw-bold">Contact</Link>


                        </li>
                    </ul>
                </div>

                <div className="search">
                    <form action="">
                        <div class="input-group mb-3">
                            <input type="text" className="form-control me-2 rounded-pill " placeholder="search" aria-label="search" />
                            <button className="btn btn-outline-secondary me-5 rounded-circle" type="button" id="button-addon2"><LiaSearchSolid /></button>
                        </div>
                    </form>
                </div>


                <div className="d-flex justify-content-end align-items-center">
                    <div className="fav me-4">
                        <Link to="/Wishlist" className="dropdown-item">
                            <span><GoHeart size={"30px"} /></span>
                                <span> </span>
                        </Link>
                    </div>
                    <div className="cart me-4 position-relative">
                        <Link to="/Cart" className="dropdown-item">
                            <span><BsBagCheck size={"27px"} className="mb-1" /></span>
                                <span className="cart-qnty position-absolute top-0 start-100 translate-middle badge rounded-pill ">{totalItems}</span>
                           
                        </Link>
                    </div>
                    <div className="bar me-5">
                        <button className="navbar-toggler border-0 text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="true" aria-label="Toggle navigation">
                            <span> <HiBars3BottomLeft size={"40px"} /></span>
                        </button>
                    </div>
                </div>
            </div>


        </nav>



    );
};
export default NavBar;



