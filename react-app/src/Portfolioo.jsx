import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import { GrNext } from "react-icons/gr";
function Portfolioo() {
    const images = [
        "/src/assets/project-01.jpg",
        "/src/assets/project-02.jpg",
        "/src/assets/project-03.jpg",
        "/src/assets/project-04.jpg",
        "/src/assets/project-05.jpg",
        "/src/assets/project-06.jpg",
        "/src/assets/project-07.jpg",
        "/src/assets/project-08.jpg",
        "/src/assets/project-09.jpg",
    ];

    return (
        <>
            <section className="aboutt-bg">
                <div className="container ">
                    <div className="row p-5">
                        <div className="col-md-12 mt-4 ">
                            <div className="about-title text-center fs-5 ">
                                <h1 className="display-2 fw-bold text-white">Portfolio</h1>
                                <div className="d-flex justify-content-center">
                                    <span className="me-2"><Link to="/" className="dropdown-item">Home</Link></span>
                                    <TbPointFilled className="mt-1 text-white" />
                                    <p className="ms-2 text-white">Portfolio</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section>
                <div className="container">
                    <div className="row mt-5">
                        {images.map((src, index) => (
                            <div className="col-md-4">
                                <div className="d-flex justify-content-center mb-4 item">

                                    <div key={index} className="">
                                        <img
                                            src={src}
                                            alt=""
                                            className="w-100"
                                        />
                                    </div>
                                    <div className="inner">
                                        <div className="project text-white">
                                            <span>Decoration</span>
                                            <h4>Mestre Beardom </h4>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        ))}

                    </div>
                             <div className="row">
                                            <div className="col-md-12">
                                                <div className="d-flex justify-content-center">
                                                <span className="p-2 ms-2 text-center mt-5 d-flex align-items-center rounded-circle filter-icon">1</span>
                                                <span className="p-2 ms-2 text-center mt-5 d-flex align-items-center rounded-circle filter-icon">2</span>
                                                <span className="p-2 ms-2 text-center mt-5 d-flex align-items-center rounded-circle filter-icon">3</span>
                                                <span className="p-2 ms-2 text-center mt-5 d-flex align-items-center rounded-circle filter-icon"> <GrNext size={"15px"} /></span>
                                                </div>
                                            </div>
                                        </div>
                </div>
            </section>
        </>
    );
}
export default Portfolioo;