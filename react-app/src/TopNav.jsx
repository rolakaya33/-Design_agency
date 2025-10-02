import { PiPhoneCall } from "react-icons/pi";
import { Link } from "react-router-dom";
function TopNav() {
    return (
        <>
            <section className="bg-top d-none d-sm-flex">
                <div className="container-fluid ms-5 mt-3">
                    <div className="row">
                        <div className="col-md-4 ">
                            <div className="top-contact d-flex align-items-center justify-content-start">
                                <span><PiPhoneCall size={"23px"}  color="white" /></span>
                                <a href="#" className="text-decoration-none phone">+380961381876</a>
                            </div>

                        </div>
                        <div className="col-md-4 ">
                            <p className="d-flex align-items-center justify-content-center fw-bold ">TAKE CARE OF YOUR Health 25% OFF  USE CODE “ DOFIX03 ”</p>
                        </div>
                        <div className="col-md-4">
                            <div className="top-menu d-flex align-items-center justify-content-center">
                                <div class="dropdown me-4 ">
                                    <button className="top-dropdown-btn dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                                        English
                                    </button>
                                    <ul className="dropdown-menu mt-3" aria-labelledby="dropdownMenuButton1">
                                        <li><a className="dropdown-item" href="#">Spanish</a></li>
                                        <li><a className="dropdown-item" href="#">Russian</a></li>
                                        <li><a className="dropdown-item" href="#">Portuguese</a></li>
                                    </ul>
                                </div>

                                  <div class="dropdown me-4 ms-4 ">
                                    <button className="top-dropdown-btn dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
USD                                    </button>
                                    <ul className="dropdown-menu mt-3 p-" aria-labelledby="dropdownMenuButton1">
                                        <li><a className="dropdown-item" href="#">CHF</a></li>
                                        <li><a className="dropdown-item" href="#">GBP</a></li>
                                        <li><a className="dropdown-item" href="#">KWD</a></li>
                                    </ul>
                                </div>

                                  <div class="dropdown ms-4">
                                    <button className="top-dropdown-btn dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                                        Setting
                                    </button>
                                    <ul className="dropdown-menu mt-3" aria-labelledby="dropdownMenuButton1">
                                        <li><a className="dropdown-item" href="#">My Profile</a></li>
                                        <li><a className="dropdown-item" href="#">Wishlist</a></li>
                                        <li><Link to = "/Cart"  className="dropdown-item">Cart</Link></li>
                                           <li><a className="dropdown-item" href="#">Logout</a></li>
                                        <li></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default TopNav;