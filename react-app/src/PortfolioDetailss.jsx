import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import img from "./assets/project-details.jpg";
function PortfolioDetailss() {
    return (
        <>
            <section className="aboutt-bg">
                <div className="container ">
                    <div className="row p-5">
                        <div className="col-md-12 mt-4 ">
                            <div className="about-title text-center fs-5 ">
                                <h1 className="display-2 fw-bold text-white"> Portfolio Detailss</h1>
                                <div className="d-flex justify-content-center">
                                    <span className="me-2"><Link to="/" className="dropdown-item">Home</Link></span>
                                    <TbPointFilled className="mt-1 text-white" />
                                    <p className="ms-2 text-white">Portfolio Detailss </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container">
                    <div className="row mt-5">
                        <div className="col-md-12">
                            <div className="">
                                <h3 className="fw-bold">Portfolio Details</h3>
                                <p className="text-muted mt-4">Nulla faucibus malesuada. In placerat feugiat eros ac tempor. Integer euismod massa sapien, et consequat enim laoreet et. Nulla sit amet nisi dapibus, gravida turpis sit amet, accumsan nisl. Fusce vel semper risus. Morbi congue eros sagittis, sodales turpis venenatis, iaculis dui. Proin ac purus sed nibh dapibus neque. scelerisque sed quis ante eros suspendisse potenti. Mauris vitae sagittis diam. Vivamus imperdiet nulla ut nisi fermentum, vitae euismod mi egestas. In quis auctor magna. Maecenas sodales nunc tellus, non iaculis est iaculis placerat. Morbi suscipit,</p>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-5 border-top border-bottom ">
                        <div className="col-md-3 mt-3">
                            <div className="">
                                <p className="fw-bold">
                                    <span className="buy">Date: </span>10, February 2024
                                </p>
                            </div>
                        </div>
                          <div className="col-md-3 mt-3">
                            <div className="">
                                <p className="fw-bold">
                                    <span  className="buy">Category: </span>Felix Art
                                </p>
                            </div>
                        </div>
                              <div className="col-md-3 mt-3">
                            <div className="">
                                <p className="fw-bold">
                                    <span  className="buy">Client: </span> Robert Fox
                                </p>
                            </div>
                        </div>
                                 <div className="col-md-3 mt-3">
                            <div className="">
                                <p className="fw-bold">
                                    <span  className="buy">Location: </span>  fot kde, USA
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-5">
                        <div className="col-md-12">
                            <div>
                                <img src={img} alt="" className="w-100"/>
                            </div>
                            <p className="mt-4 text-muted">Pellentesque egestas rutrum nibh facilisis ultrices. Phasellus in magna ut orci malesuada sollicitudin. Aenean faucibus scelerisque convallis. Quisque interdum mauris id nunc molestie, ac tincidunt erat gravida. Nullam dui libero, mollis ac quam et, venenatis tincidunt quam. Proin nec volutpat ligula, id porttitor augue. Proin id volutpat massa. Vivamus tincidunt nunc justo, ac aliquam ex molestie id.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default PortfolioDetailss;