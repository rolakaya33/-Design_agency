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
function Footer() {
    return (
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
    );
}
export default Footer;