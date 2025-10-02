
import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import img1 from "./assets/about-image2.jpg";
import img2 from "./assets/about-image1.jpg";
import img3 from "./assets/store-image3.jpg";
import img4 from "./assets/store-image4.jpg";
function Findd() {
    return (
        <>
            <section className="aboutt-bg">
                <div className="container ">
                    <div className="row p-5">
                        <div className="col-md-12 mt-4 ">
                            <div className="about-title text-center fs-5 ">
                                <h1 className="display-2 fw-bold text-white">Find a Store</h1>
                                <div className="d-flex justify-content-center">
                                    <span className="me-2"><Link to="/" className="dropdown-item">Home</Link></span>
                                    <TbPointFilled className="mt-1 text-white" />
                                    <p className="ms-2 text-white">Find a Store</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
            <section>
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="row mb-5 mt-5">
                                <div className="col-md-12">
                                    <div className="join-bg">
                                        <div className="d-flex justify-content-between p-3 w-100">
                                            <h5 className="fs-4 fw-bold">California</h5>
                                            <h5 className="fs-4 fw-bold">01</h5>
                                        </div>
                                        <div className="p-3 text-muted d-flex justify-content-between ">
                                            <div className="">
                                                <p className="fs-5 fw-bold">Address</p>
                                                <p>4517 Washington Ave.</p>
                                                <p>Manchester, Kentucky 39495</p>
                                            </div>
                                            <div className="mt-4">
                                                <p>Lorem ipsum dolor sit amet,
                                                    <br />consectetur adipiscing elit.
                                                    <br />Nulla tellus turpis.
                                                </p>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="">
                                        <img src={img1} alt="" className=" w-100" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="">
                                <img src={img2} alt="" className="full-img2 mt-5" />
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6">
                            <div className="">
                                <img src={img3} alt="" className="full-img2 mt-5" />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="row mb-5 mt-5">
                                <div className="col-md-12">
                                    <div className="join-bg">
                                        <div className="d-flex justify-content-between p-3 w-100">
                                            <h5 className="fs-4 fw-bold">California</h5>
                                            <h5 className="fs-4 fw-bold">01</h5>
                                        </div>
                                        <div className="p-3 text-muted d-flex justify-content-between ">
                                            <div className="">
                                                <p className="fs-5 fw-bold">Address</p>
                                                <p>4517 Washington Ave.</p>
                                                <p>Manchester, Kentucky 39495</p>
                                            </div>
                                            <div className="mt-4">
                                                <p>Lorem ipsum dolor sit amet,
                                                    <br />consectetur adipiscing elit.
                                                    <br />Nulla tellus turpis.
                                                </p>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="">
                                        <img src={img4} alt="" className=" w-100" />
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
export default Findd;