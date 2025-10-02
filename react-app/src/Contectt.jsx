import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import { CiLocationOn } from "react-icons/ci";
import { FaRegEnvelope } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { GrNext } from "react-icons/gr";
function Contactt() {
    return (
        <>
            <section className="aboutt-bg">
                <div className="container ">
                    <div className="row pt-5">
                        <div className="col-md-12 mt-4 w-25">
                            <div className="about-title text-center fs-5 ">
                                <h1 className="display-2 fw-bold text-white">Contact</h1>
                                <div className="d-flex justify-content-center">
                                    <span className="me-2"><Link to="/" className="dropdown-item">Home</Link></span>
                                    <TbPointFilled className="mt-1 text-white" />
                                    <p className="ms-2 text-white"> Contact</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container">
                    <div className="row mt-5 ">
                        <div className="col-md-4  ">
                            <div className="shadow-lg p-4 mb-3">
                                <div className="contact1-icon text-center">
                                    <CiLocationOn className="contact-icon rounded-circle p-2" />
                                </div>
                                <div className="text-center mt-3">
                                    <h5>Our Location</h5>
                                    <p>House #5, Street Number #98, brasilia- <br />
                                        70000-000, Brazil.</p>

                                </div>
                            </div>

                        </div>
                        <div className="col-md-4  ">
                            <div className="shadow-lg p-3 mb-3">
                                <div className="contact1-icon text-center">
                                    <FaRegEnvelope className="contact-icon rounded-circle p-2" />
                                </div>
                                <div className="text-center  mt-3">
                                    <h5>Our Email Address</h5>
                                    <p>contact@DOGRI.com</p>
                                    <p>support@DOGRI.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 ">
                            <div className="shadow-lg p-3 mb-3">
                                <div className="contact1-icon text-center">
                                    <FiPhone className="contact-icon rounded-circle p-2" />
                                </div>
                                <div className="text-center  mt-3">
                                    <h5>Contact Phone Number</h5>
                                    <p>+380961381876</p>
                                    <p>+380961381877</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container">
                    <div className="row mt-5">
                        <div className="col-md-6">
                            <div className="map">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d4216.433331900906!2d90.36996032419312!3d23.83718617432321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1693682874850!5m2!1sen!2sbd" className="map "></iframe>
                            </div>
                        </div>
                              <div className="col-md-6">
                                <div className="form">
                                    <form action="" className="p-4">
                                        <div className="inputt">
                                            <input type="text" placeholder="Full Name*" className="me-3 input mb-4 "/>
                                            <input type="text" placeholder="Email Address*" className="input mb-4"/>
                                            <br />
                                            <input type="tel" placeholder="Phone Number" className="me-3 input mb-4" />
                                          <input type="date"  className="input mb-4"/>
                                            <br />
                                      <select    className="me-3 input mb-4">
                                       <option value="0">Pediatric Clinic</option>
                                       <option value="2">DOGRIsis Clinic</option>
                                       <option value="3">Cardiac Clinic</option>
                                       <option value="1">Medical Pharmacy</option>
                                       <option value="1">Rehabilitation Therapy</option>
                                       <option value="1">Laryngological Clinic</option>
                                    </select>
                                          <select     className="input mb-4">
                                       <option value="0">Choose Doctor</option>
                                       <option value="2">Dr. Jalen Kothenbeutel</option>
                                       <option value="3">Dr. Jade Dayal</option>
                                       <option value="1">Dr. Zander Nishida</option>
                                       <option value="1">Dr. Mattie Tellers</option>
                                       <option value="1">Dr. Jade Dayal </option>
                                    </select>
                                            <br />
                                            <textarea name="message" id="" placeholder="Your Message" className="text-eara mt-5 "></textarea>

                                        </div>
                                        <button className="mt-5 border-0 form-btn">SEND NOW <GrNext size={"15px"} /> </button>
                                    </form>
                                </div>
                              </div>
                           className="input mb-4"
                    </div>
                </div>
            </section>
        </>
    );
}
export default Contactt;