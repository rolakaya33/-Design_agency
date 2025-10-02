import { Link } from "react-router-dom";
import { GrNext } from "react-icons/gr";
import blog1 from "./assets/blog-image1.jpg";
import blog2 from "./assets/blog-image2.jpg";
import store1 from "./assets/play-store.png";
import store2 from "./assets/apple-store.png";
import brand1 from "./assets/brand-01.png";
import brand2 from "./assets/brand-02.png";
import brand3 from "./assets/brand-03.png";
import brand4 from "./assets/brand-04.png";
import brand5 from "./assets/brand-05.png";




function Blog() {
    return (
        <>
            <section className="bloggg-bg ">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12 mt-5">
                            <div className="fproduct-span text-center mt-5">
                                <span className="p-2 fw-bold">Read blog</span>
                            </div>
                            <h1 className="display-4 fw-bold mt-4 text-center">Recent Blog</h1>
                        </div>

                    </div>

                    <div className="row mb-5 pb-5">
                        <div className="col-md-6 mt-5">
                            <div class="card mb-3 border-0 blog-card p-4" >
                                <div class="row  ">

                                    <div class="col-md-7 ">
                                        <div class="card-body ">
                                            <span className=" ">
                                                <Link to="/BlogDetails" className="text-decoration-none blog-span p-2 rounded-4 fw-bold ">Chair Design</Link>
                                            </span> <br /><br />
                                            <small className="text-muted me-3 ">By Alex Manie</small>
                                            <small className="text-muted  ">07 jan, 2024</small>
                                            <br /><br />
                                            <h4 class="card-title fs-3">
                                                <Link to="/BlogDetails" className="text-decoration-none blog-title ">arrangement that's nearly perfect.</Link>
                                            </h4>
                                            <br />
                                            <Link to="/BlogDetails" className="text-decoration-none p-3 rounded-circle   blog-icon"><GrNext size={"20px"} /></Link>

                                        </div>
                                    </div>
                                    <div class="col-md-5 g-2 ">
                                        <Link to="/BlogDetails" className="text-decoration-none text-dark fw-bold ">
                                            <img src={blog1} class="sellers-img h-100 w-100" alt="..." /></Link>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="col-md-6 mt-5">
                            <div class="card mb-3 border-0 blog-card p-4" >
                                <div class="row  ">

                                    <div class="col-md-7 ">
                                        <div class="card-body ">
                                            <span className=" ">
                                                <Link to="/BlogDetails" className="text-decoration-none blog-span p-2 rounded-4 fw-bold ">Sofa Design</Link>
                                            </span> <br /><br />
                                            <small className="text-muted me-3 ">By Alex Manie</small>
                                            <small className="text-muted  ">07 jan, 2024</small>
                                            <br /><br />
                                            <h4 class="card-title fs-3">
                                                <Link to="/BlogDetails" className="text-decoration-none blog-title ">Eworkstation arrangement that's</Link>
                                            </h4>
                                            <br />
                                            <Link to="/BlogDetails" className="text-decoration-none p-3 rounded-circle   blog-icon"><GrNext size={"20px"} /></Link>

                                        </div>
                                    </div>
                                    <div class="col-md-5 g-2 ">
                                        <Link to="/BlogDetails" className="text-decoration-none text-dark fw-bold ">
                                            <img src={blog2} class="sellers-img h-100 w-100" alt="..." /></Link>
                                    </div>
                                </div>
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
                <div className="container ">
                    <div className="row d-flex justify-content-center mt-5 mb-5 ">
                        <div className="col-md-2 me-3 mb-4">
                            <div className="brand-img d-flex  ">
                                <img src={brand1} alt="" className="" />

                                 
                            </div>
                        </div>
                             <div className="col-md-2 mt-2 mb-5">
                            <div className="brand-img d-flex ">
                                <img src={brand2} alt="" />

                                 
                            </div>
                        </div>
                             <div className="col-md-2 mb-5">
                            <div className="brand-img d-flex ">
                                <img src={brand3} alt="" />

                                 
                            </div>
                        </div>
                             <div className="col-md-2 mt-3 me-3 mb-5">
                            <div className="brand-img d-flex ">
                                <img src={brand4} alt="" />

                                 
                            </div>
                        </div>
                             <div className="col-md-2">
                            <div className="brand-img d-flex ">
                                <img src={brand5} alt="" />

                                 
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default Blog;