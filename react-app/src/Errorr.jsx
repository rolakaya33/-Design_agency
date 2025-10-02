import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import img from "./assets/error.png";
function Errorr(){
    return(
        <>
                    <section className="aboutt-bg">
                <div className="container ">
                    <div className="row p-5">
                        <div className="col-md-12 mt-4 ">
                            <div className="about-title text-center fs-5 ">
                                <h1 className="display-2 fw-bold text-white"> Page Not Found</h1>
                                <div className="d-flex justify-content-center">
                                    <span className="me-2"><Link to="/" className="dropdown-item">Home</Link></span>
                                    <TbPointFilled className="mt-1 text-white" />
                                    <p className="ms-2 text-white"> 404</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container">
                    <div className="row">
                        <div className="col-md-12 text-center">
                            <div>
                                <img src={img} alt="" className="w-100" />
                            </div>
                            <div className="mt-4 ">
                                <h1 className="display-2 fw-bold">Whoops! This Page got
                                    <br />
                                    Lost in converstion
                                </h1>
                            </div>
                            <div>
                       <button className="rounded-pill cartbtn p-2 ps-4 pe-4 ms-2 fw-bold mt-4"><span>GO BACK HOME</span></button>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default Errorr;