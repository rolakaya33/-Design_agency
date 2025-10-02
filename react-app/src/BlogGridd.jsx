import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import { useState } from "react";
import img1 from "./assets/blog-1.jpg";
import img2 from "./assets/blog-2.jpg";
import img3 from "./assets/blog-3.jpg";
import img4 from "./assets/blog-4.jpg";
import img5 from "./assets/blog-5.jpg";
import img6 from "./assets/blog-6.jpg";
import img7 from "./assets/blog-7.jpg";
import img8 from "./assets/blog-8.jpg";
import img9 from "./assets/blog-9.jpg";
import { GrNext } from "react-icons/gr";
function BlogGridd() {
    const [blogs] = useState([
        {
            id: 1,
            img: img1,
            author: "Alex Manie",
            date: "03 Jan, 2024",
            title: "Stunning Furniture with Aesthetic Appeal",
        },
        {
            id: 2,
            img: img2,
            author: "Alex Manie",
            date: "03 Jan, 2024",
            title: "Stunning Furniture with Aesthetic Appeal",
        },
        {
            id: 3,
            img: img3,
            author: "Alex Manie",
            date: "03 Jan, 2024",
            title: "Colour ideas for kitchen and dining spaces",
        },
        {
            id: 4,
            img: img4,
            author: "Alex Manie",
            date: "03 Jan, 2024",
            title: "How to Make your Home a Showplace",
        },
        {
            id: 5,
            img: img5,
            author: "Alex Manie",
            date: "03 Jan, 2024",
            title: "How to Make your Home a Showplace",
        },
          {
            id: 6,
            img: img6,
            author: "Alex Manie",
            date: "03 Jan, 2024",
            title: "Stunning Furniture with Aesthetic Appeal",
        },
        {
            id: 7,
            img: img7,
            author: "Alex Manie",
            date: "03 Jan, 2024",
            title: "Stunning Furniture with Aesthetic Appeal",
        },
        {
            id: 8,
            img: img8,
            author: "Alex Manie",
            date: "03 Jan, 2024",
            title: "Colour ideas for kitchen and dining spaces",
        },
        {
            id: 9,
            img: img9,
            author: "Alex Manie",
            date: "03 Jan, 2024",
            title: "How to Make your Home a Showplace",
        },
    ]);

    return (
        <>
            <section className="aboutt-bg">
                <div className="container ">
                    <div className="row p-5">
                        <div className="col-md-12 mt-4 ">
                            <div className="about-title text-center fs-5 ">
                                <h1 className="display-2 fw-bold text-white">Blog Grid</h1>
                                <div className="d-flex justify-content-center">
                                    <span className="me-2"><Link to="/" className="dropdown-item">Home</Link></span>
                                    <TbPointFilled className="mt-1 text-white" />
                                    <p className="ms-2 text-white">Blog Grid </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="container mt-5">
                <div className="row">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="col-md-4 mb-4">
                            <div className="card cardd h-100 border-0 shadow-sm p-3">
                                <img src={blog.img} alt={blog.title} className="w-100" />
                                <div className="card-body">
                                    <p className="text-muted mb-1">
                                        By {blog.author} &nbsp; | &nbsp; {blog.date}
                                    </p>
                                    <h5 className="card-title fw-bold fs-3">{blog.title}</h5>
                                    <button className="b-btn border-0  mt-3 fs-5 mb-3">
                                        <Link to="/BlogDefault" className="text-decoration-none blog-btn">READ MORE  <GrNext size={"15px"} /></Link>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
export default BlogGridd;