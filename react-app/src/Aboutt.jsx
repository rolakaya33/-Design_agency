import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import { useEffect, useState } from "react";
import img1 from "./assets/about-image2.jpg";
import img2 from "./assets/about-image1.jpg";
import { VscDebugStart } from "react-icons/vsc";
import store1 from "./assets/play-store.png";
import store2 from "./assets/apple-store.png";
import { GrNext } from "react-icons/gr";
import { TfiFacebook } from "react-icons/tfi";
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import logo from "./assets/logo-light.svg";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import cards1 from "./assets/payoneer.png";
import cards2 from "./assets/maser.png";
import cards3 from "./assets/paypal.png";
function Aboutt() {
    const [crafts, setCrafts] = useState(0);
    const [handmade, setHandmade] = useState(0);
    const [furniture, setFurniture] = useState(0);

    useEffect(() => {
        animateProgress(70, setFurniture);
        animateProgress(52, setHandmade);
        animateProgress(80, setCrafts);
    }, []);

    const animateProgress = (target, setter) => {
        let start = 0;
        const interval = setInterval(() => {
            start += 1;
            if (start <= target) {
                setter(start);
            } else {
                clearInterval(interval);
            }
        }, 15);
    };

    return (
        <>
            <section className="aboutt-bg">
                <div className="container ">
                    <div className="row p-5">
                        <div className="col-md-12 mt-4 ">
                            <div className="about-title text-center fs-5 ">
                                <h1 className="display-2 fw-bold text-white">About us</h1>
                                <div className="d-flex justify-content-center">
                                    <span className="me-2"><Link to="/" className="dropdown-item">Home</Link></span>
                                    <TbPointFilled className="mt-1 text-white" />
                                    <p className="ms-2 text-white">About Us</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container">
                    <div className="row mb-5">
                        <div className="col-md-6 mt-5">
                            <div className="Divisions">
                                <div className="Divisions-text mt-5 w-75">
                                    <span>WE DESIGN FURNITURE</span>
                                    <br />
                                    <h3 className=" fs-2">Our Core Divisions</h3>
                                    <p className="text-muted">Ut leo. Vivamus aliquet elit ac nisl. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac enim. Sed cursus turpis vitae tortor. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Fusce id</p>
                                </div>
                            </div>
                            <div className=" ">




                                <div className="">
                                    <div className=" ">
                                        <div className="d-flex justify-content-between w-75">
                                            <span className="fw-bold ">Furniture</span>
                                            <span className="g-no fw-bold">{furniture}%</span>
                                        </div>
                                    </div>

                                    <div className="">
                                        <div
                                            className=""
                                            style={{ width: `${furniture}%` }}
                                        >
                                            <progress value={70} max={100} className="progress w-100" />
                                        </div>
                                    </div>
                                </div>


                                <div className="">
                                    <div className=" ">
                                        <div className="d-flex justify-content-between w-75">
                                            <span className="fw-bold ">Handmade</span>
                                            <span className="g-no fw-bold">{handmade}%</span>
                                        </div>
                                    </div>
                                    <div className="">
                                        <div
                                            className=""
                                            style={{ width: `${crafts}%` }}
                                        >
                                            <progress value={52} max={100} className="progress " />
                                        </div>
                                    </div>
                                </div>

                                <div className="">
                                    <div className=" ">
                                        <div className="d-flex justify-content-between w-75">
                                            <span className="fw-bold ">Crafts</span>
                                            <span className="g-no fw-bold">{crafts}%</span>
                                        </div>
                                    </div>
                                    <div className="">
                                        <div
                                            className=""
                                            style={{ width: `${crafts}%` }}
                                        >
                                            <progress value={80} max={100} className="progress" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="g-igm mt-5">
                                <img src={img1} alt="" className=" w-75" />
                            </div>
                        </div>
                        <div className="col-md-6 mt-5">
                            <div className="f-img mt-5">
                                <img src={img2} alt="" className="full-img w-75" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="v-bg">
                <div className="container">
                    <div className="row p-5 mb-5">
                        <div className="col-md-12 p-5 mt-5 ">
                            <div className=" mt-5 text-center">
                                <VscDebugStart size={"50px"} className=" mt-5 v-icon rounded-circle p-3" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container ">
                    <div className="row mt-5 pb-5 ">
                        <div className="col-md-4">
                            <div className="offers-bg">
                                <div className="text p-5">
                                    <h3>Exclusive offers for you</h3>
                                    <br />
                                    <p className="text-muted">Get weekly deals, valuable health information and more.</p>
                                    <br />
                                    <Link to="/BlogDetails" className="text-decoration-none p-3 off-btn ps-5 pe-5  ">SİNG UP <GrNext size={"15px"} /> </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="join-bg">
                                <div className="text p-5">
                                    <h3>Join Our Community</h3>
                                    <br />
                                    <p className="text-muted">Get weekly deals, valuable health information and more.</p>
                                    <br />
                                    <Link to="/BlogDetails" className="text-decoration-none p-3 off-btn ps-5 pe-5  ">JOIN FREE NOW <GrNext size={"15px"} /> </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="get-bg">
                                <div className="text p-5">
                                    <h3>Get our FREE app Now!</h3>
                                    <br />
                                    <p className="text-muted">Get weekly deals, valuable health information and more.</p>
                                    <div className="store-btns d-flex">
                                        <Link to="/BlogDetails" className="text-decoration-none p-2 mt-1 me-2 store-btn   "><img src={store1} alt="" /> </Link>
                                        <Link to="/BlogDetails" className="text-decoration-none  p-2 mt-1 store-btn   "><img src={store2} alt="" /> </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
                 <section className="footer-bg">
                        <div className="container">
                            <div className="row mt-5 border-bottom ">
                                <div className="col-md-3 mt-5">
                                    <div className="footer-logo">
                                        <img src={logo} alt="" />
                                    </div>
                                    <div className="footer-text fs-5  mt-5 mb-5">
                                        <p>It helps designers plan out where the content will sit, the content to be written and approved.</p>
                                        <div className="social-icon p-3 mt-5 d-flex text-center">
                                            <div className="scl-icon me-3 rounded-circle"><TfiFacebook /></div>
                                            <div className="scl-icon me-3 rounded-circle"><FaTwitter /></div>
                                            <div className="scl-icon me-3 rounded-circle"><FaLinkedinIn /></div>
                                            <div className="scl-icon me-3 rounded-circle"><FaInstagram /></div>
                                        </div>
                                    </div>
                                </div>
            
                                <div className="col-md-3 mt-5">
                                    <div className="Servi-title">
                                        <h4 className="text-white ms-5">Services</h4>
                                    </div>
                                    <div className="Servi-ul">
                                        <ul class="list ms-3 mt-4 fs-5 footer-text-ul">
                                            <li class="list-group-item">Log In</li>
                                            <li class="list-group-item">Wishlist</li>
                                            <li class="list-group-item">Return Policy</li>
                                            <li class="list-group-item">Privacy policy</li>
                                            <li class="list-group-item">Shopping FAQs</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-md-3 mt-5">
                                    <div className="Servi-title">
                                        <h4 className="text-white ms-5">Company</h4>
                                    </div>
                                    <div className="Servi-ul">
                                        <ul class="list ms-3 mt-4 fs-5 footer-text-ul">
                                            <li class="list-group-item">Home</li>
                                            <li class="list-group-item">About us </li>
                                            <li class="list-group-item">Pages</li>
                                            <li class="list-group-item">Blog</li>
                                            <li class="list-group-item">Contact us</li>
                                        </ul>
                                    </div>
                                </div>
            
                                <div className="col-md-3 mt-5">
                                    <div className="Servi-title">
                                        <h4 className="text-white ms-5">Contact</h4>
                                    </div>
                                    <div className="footer-text fs-5  mt-5 mb-5">
                                        <p>4517 Washington Ave.
                                            <br />
                                            Manchester, Kentucky 39495</p>
                                        <div className="social-icon text-white  mt-5  text-center">
                                            <div className="d-flex">
                                                <div className="contact-icon me-3 rounded-circle"><FaLocationDot />
                                                </div>
                                                <p>711-2880 Nulla St.</p>
                                            </div>
                                            <div className="d-flex mt-4 ">
                                                <div className="contact-icon me-3 rounded-circle"><FaPhoneAlt />
                                                </div>
                                                <p>+964 742 44 763
                                                    <br />
                                                    <small>Mon - Sat: 9 AM - 5 PM</small>
                                                </p>
                                            </div>
            
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-5 text-white">
                                <div className="col-md-4 text-start">
                                    <div className="">
                                        <p>© All Copyright 2024 by <span className="footer-hove">Addina</span> </p>
                                    </div>
                                </div>
                                <div className="col-md-4 mb-2 text-center">
                                    <img src={cards1} alt="" className="ms-3" />
                                    <img src={cards2} alt="" className="ms-3" />
                                    <img src={cards3} alt="" className="ms-3" />
                                </div>
                                   <div className="col-md-4 mb-2 text-end">
                                    <div>
                                        <p className="">Terms & Condition <span className="footer-hove">Privacy Policy</span></p>
                                    </div>
                                   </div>
                            </div>
                        </div>
                    </section>
        </>
    );
}
export default Aboutt;