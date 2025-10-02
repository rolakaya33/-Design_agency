import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import img1 from "./assets/postbox-01.jpg";
import img2 from "./assets/postbox-02.jpg";
import img3 from "./assets/postbox-03.jpg";
import { GoPerson } from "react-icons/go";
import { MdAccessTime } from "react-icons/md";
import { FaRegComment } from "react-icons/fa";
import { GrNext } from "react-icons/gr";
import { LiaSearchSolid } from "react-icons/lia";



function BlogDefaultt() {
    return (
        <>
            <section className="aboutt-bg">
                <div className="container ">
                    <div className="row p-5">
                        <div className="col-md-12 mt-4 ">
                            <div className="about-title text-center fs-5 ">
                                <h1 className="display-2 fw-bold text-white">Blog Classic </h1>
                                <div className="d-flex justify-content-center">
                                    <span className="me-2"><Link to="/" className="dropdown-item">Home</Link></span>
                                    <TbPointFilled className="mt-1 text-white" />
                                    <p className="ms-2 text-white"> Blog Classic</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container">
                    <div className="row mt-5">
                        <div className="col-md-8 coll mt-4 ">
                            <div className="blog-bg  ">
                                <div>
                                    <div className="blog-img  ">
                                        <img src={img1} alt="" className="b-img mt-4" />
                                    </div>
                                    <div className="mt-3 ms-4 text-muted">
                                        <span className="me-2"><GoPerson /></span>
                                        <span className="me-3">By Alex Manie</span>
                                        <span className="me-2"><MdAccessTime /></span>
                                        <span className="me-4">January 22, 2022</span>
                                        <span className="me-2"><FaRegComment /></span>
                                        <span>35</span>
                                    </div>
                                    <div className="mt-3 ms-4 footer-hove">
                                        <h1>Colour ideas for kitchen and dining spaces</h1>
                                    </div>
                                    <div className="mt-3 ms-4 text-muted">
                                        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum.</p>

                                    </div>
                                    <button className="b-btn border-0 ms-4 mt-3 fs-5">
                                        <Link to="/BlogDefault" className="text-decoration-none blog-btn">EXOLORE NOW  <GrNext size={"15px"} /></Link>
                                    </button>
                                </div>

                                <div>
                                    <div className="blog-img ">
                                        <img src={img2} alt="" className="b-img mt-4" />
                                    </div>
                                    <div className="mt-3 ms-4 text-muted">
                                        <span className="me-2"><GoPerson /></span>
                                        <span className="me-3">By Alex Manie</span>
                                        <span className="me-2"><MdAccessTime /></span>
                                        <span className="me-4">January 22, 2022</span>
                                        <span className="me-2"><FaRegComment /></span>
                                        <span>35</span>
                                    </div>
                                    <div className="mt-3 ms-4 footer-hove">
                                        <h1>Colour ideas for kitchen and dining spaces</h1>
                                    </div>
                                    <div className="mt-3 ms-4 text-muted">
                                        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum.</p>

                                    </div>
                                    <button className="b-btn border-0 ms-4 mt-3 fs-5">
                                        <Link to="/BlogDefault" className="text-decoration-none blog-btn">EXOLORE NOW  <GrNext size={"15px"} /></Link>
                                    </button>
                                </div>

                                <div>
                                    <div className="blog-img  ">
                                        <img src={img3} alt="" className="b-img mt-4" />
                                    </div>
                                    <div className="mt-3 ms-4 text-muted">
                                        <span className="me-2"><GoPerson /></span>
                                        <span className="me-3">By Alex Manie</span>
                                        <span className="me-2"><MdAccessTime /></span>
                                        <span className="me-4">January 22, 2022</span>
                                        <span className="me-2"><FaRegComment /></span>
                                        <span>35</span>
                                    </div>
                                    <div className="mt-3 ms-4 footer-hove">
                                        <h1>Colour ideas for kitchen and dining spaces</h1>
                                    </div>
                                    <div className="mt-3 ms-4 text-muted">
                                        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum.</p>

                                    </div>
                                    <button className="b-btn border-0 ms-4 mt-3 fs-5 mb-3">
                                        <Link to="/BlogDefault" className="text-decoration-none blog-btn">EXOLORE NOW  <GrNext size={"15px"} /></Link>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mt-4">
                            <div className="blog-bg p-4">
                                <form action="">
                                    <div className="b-input p-2 ">
                                        <input type="text" placeholder="Enter your keywords..." className="border-0" />
                                        <LiaSearchSolid className="" />
                                    </div>
                                </form>
                            </div>
                            <div className="blog-bg p-4 mt-3">
                                <h3 className="mt-3">Category</h3>
                                <div className="b-catg">
                                    <ul>
                                        <li className="p-2 mb-3  fw-bold ">Business</li>
                                        <li className="p-2 mb-3  fw-bold ">Cleaning</li>
                                        <li className="p-2 mb-3  fw-bold ">Consultant</li>
                                        <li className="p-2 mb-3  fw-bold ">Creative</li>
                                        <li className="p-2 mb-3  fw-bold ">Technology</li>
                                    </ul>
                                </div>
                            </div>

                            <div className="blog-bg p-4 mt-3">
                                <h3 className="mt-3 mb-4">Tage</h3>
<div className="mt-2">
    <span className="border-1 p-1 ms-3  ">Techology</span><span className="border-1 p-1 ms-3  ">Food</span><span className="border-1 p-1 ms-3  ">Personality</span>
    <br />
    <br />
    <span className="border-1 p-1  ms-3 ">Life Style</span><span className="border-1 p-1 ms-3  ">Travel</span><span className="border-1 p-1 ms-3  ">Nature</span>
</div>
                            </div>
                        </div> 
                    </div>
                </div>
            </section>
        </>
    ); ms-3 
}
export default BlogDefaultt;