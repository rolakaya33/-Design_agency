import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import { FaListUl } from "react-icons/fa";
import { CgMenuGridR } from "react-icons/cg";
import { FaBars } from "react-icons/fa";
import { useState } from 'react';
import { CiStar } from "react-icons/ci";
import { GrNext } from "react-icons/gr";
import { useCart } from './Context/CartContext'; 

function Productt() {
    const products = [
        {
            id: 1,
            src: "./src/assets/product1 (1).png",
            alt: "1",
            title: "Brasslegged Armchair",
            price: 19.25,
            discount: "10% Off",
            dsc: "Disposable Surgical Face Mask",
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23.",
        },
         {
            id: 2,
            src: "./src/assets/product2.png",
            alt: "2",
            title: "Alexander roll Arm sofa",
            price: 19.25,
            update: "new",
            dsc: "Disposable Surgical Face Mask",
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23.",
        },
        {
            id: 3,
            src: "./src/assets/product3.png",
            alt: "3",
            title: "Chair pillow",
            price: 19.25,
            discount: "15% Off",
            dsc: "Disposable Surgical Face Mask",
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23.",
        },
        {
            id: 4,
            src: "./src/assets/product4.png",
            alt: "4",
            title: "Leather Chair",
            price: 19.25,
            dsc: "Disposable Surgical Face Mask",
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23.",
        },
        {
            id: 5,
            src: "./src/assets/product5.png",
            alt: "5",
            title: "Leather Chair",
            price: 19.25,
            discount: "15% Off",
            dsc: "Disposable Surgical Face Mask",
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23.",
        },
        {
            id: 6,
            src: "./src/assets/product6.png",
            alt: "6",
            title: "Leather Chair",
            price: 19.25,
            dsc: "Disposable Surgical Face Mask",
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23.",
        },
        {
            id: 7,
            src: "./src/assets/product7.png",
            alt: "7",
            title: "Leather Chair",
            price: 19.25,
            update: "new",
            dsc: "Disposable Surgical Face Mask",
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23.",
        },
        {
            id: 8,
            src: "./src/assets/product8.png",
            alt: "8",
            title: "Leather Chair",
            price: 19.25,
            dsc: "Disposable Surgical Face Mask",
            discount: "15% Off",
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23.",
        },        
    ];

    
    const { addToCart } = useCart();
    const [activeFilter, setActiveFilter] = useState("all");

    const filterProducts = (filterType) => {
        setActiveFilter(filterType);
    };

    const filteredProducts = products.filter((product) => {
        switch (activeFilter) {
            case "new":
                return product.update === "new";
            case "top-rated":
                return product.discount; 
            case "trending":
                return product.id % 2 === 0; 
            default:
                return true;
        }
    });

    
    const handleAddToCart = (product) => {
        addToCart(product);
        
    };

    return (
        <>
            <section className="aboutt-bg">
                <div className="container ">
                    <div className="row p-5">
                        <div className="col-md-12 mt-4 ">
                            <div className="about-title text-center fs-5 ">
                                <h1 className="display-2 fw-bold text-white">Product </h1>
                                <div className="d-flex justify-content-center">
                                    <span className="me-2"><Link to="/" className="dropdown-item text-white">Home</Link></span>
                                    <TbPointFilled className="mt-1 text-white" />
                                    <p className="ms-2 text-white">Product</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container">
                    <div className="row d-flex justify-content-center mt-5">
                        <div className="col-md-6">
                            <div className="">
                                <p className="fw-bold fs-5">20 Item On List</p>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="fw-bold text-end">
                                <FaListUl size={"20px"} />
                                <span className="ms-2"> Filter</span>
                                <select className="ms-2" onChange={(e) => filterProducts(e.target.value)}>
                                    <option value="all">All Products</option>
                                    <option value="new">New</option>
                                    <option value="top-rated">Top Rated</option>
                                    <option value="trending">Trending</option>
                                </select>
                                <CgMenuGridR size={"30px"} className="ms-2" />
                                <FaBars size={"25px"} className="ms-2" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container mt-5 mb-5">
                    <div className="row mt-5">
                        {filteredProducts.map((product) => (
                            <div className="col-lg-3 col-md-4 col-sm-6 mt-4" key={product.id}>
                                <div className="card h-100 text-center border-0 mb-3 position-relative">
                                    {product.discount && (
                                        <span className="position-absolute top-0 start-0 bg-danger text-white p-1 rounded-3 m-2">
                                            {product.discount}
                                        </span>
                                    )}
                                    {product.update && (
                                        <span className="position-absolute top-0 start-0 bg-success text-white p-1 rounded-3 m-2">
                                            {product.update}
                                        </span>
                                    )}
                                    <img
                                        src={product.src}
                                        alt={product.alt}
                                        className="card-img-top product-img"
                                        style={{ height: "250px", objectFit: "cover" }}
                                    />
                                    <div className="product-info mt-3">
                                        <h5 className="card-title">{product.title}</h5>
                                        <div className="d-flex justify-content-center">
                                            <CiStar size={"20px"} color="#e8c54a" />
                                            <CiStar size={"20px"} color="#e8c54a" />
                                            <CiStar size={"20px"} color="#e8c54a" />
                                            <CiStar size={"20px"} color="#e8c54a" />
                                            <CiStar size={"20px"} color="#e8c54a" />
                                        </div>
                                        <div className="price-container mt-2">
                                            <span className="product-price fw-bold">${product.price}</span>
                                        </div>
                                        <button 
                                            className="product-btn p-2 w-75 mt-3 rounded-5 btn-primary"
                                            onClick={() => addToCart(product)}
                                        >
                                            Add to Cart
                                        </button>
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
                                <span className="p-2 ms-2 text-center mt-5 d-flex align-items-center rounded-circle filter-icon"> 
                                    <GrNext size={"15px"} />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Productt;