import { useState, useEffect, useContext } from 'react';
import { CiStar } from "react-icons/ci";
import { Link } from "react-router-dom";
import CartContext from './Context/CartContext'; 

function Trendy() {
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
            isNew: false,
            isTopRated: true,
            isTrending: true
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
            isNew: true,
            isTopRated: false,
            isTrending: true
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
            isNew: false,
            isTopRated: true,
            isTrending: false
        },
        {
            id: 4,
            src: "./src/assets/product4.png",
            alt: "4",
            title: "Leather Chair",
            price: 19.25,
            dsc: "Disposable Surgical Face Mask",
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23.",
            isNew: false,
            isTopRated: false,
            isTrending: true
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
            isNew: false,
            isTopRated: true,
            isTrending: true
        },
        {
            id: 6,
            src: "./src/assets/product6.png",
            alt: "6",
            title: "Leather Chair",
            price: 19.25,
            dsc: "Disposable Surgical Face Mask",
            description: "Priyoshop has brought to you the Hijab 3 Pieces Combo Pack PS23.",
            isNew: true,
            isTopRated: false,
            isTrending: false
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
            isNew: true,
            isTopRated: true,
            isTrending: true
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
            isNew: false,
            isTopRated: true,
            isTrending: true
        },
    
    ];

    
    const cartContext = useContext(CartContext);
    
    
    if (!cartContext) {
        return <div>Loading...</div>;
    }

    const { addToCart } = cartContext;
    const [activeFilter, setActiveFilter] = useState("all");

    const filterProducts = (filterType) => {
        setActiveFilter(filterType);
    };

    const filteredProducts = products.filter((product) => {
        switch (activeFilter) {
            case "new":
                return product.isNew;
            case "top-rated":
                return product.isTopRated;
            case "trending":
                return product.isTrending;
            default:
                return true;
        }
    });

    
    const handleAddToCart = (product) => {
        addToCart(product);
       
    };


    const [days, setDays] = useState(107);
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setSeconds(prevSeconds => {
                if (prevSeconds > 0) {
                    return prevSeconds - 1;
                } else {
                    setMinutes(prevMinutes => {
                        if (prevMinutes > 0) {
                            return prevMinutes - 1;
                        } else {
                            setHours(prevHours => {
                                if (prevHours > 0) {
                                    return prevHours - 1;
                                } else {
                                    setDays(prevDays => {
                                        if (prevDays > 0) {
                                            return prevDays - 1;
                                        } else {
                                            clearInterval(timer);
                                            return 0;
                                        }
                                    });
                                    return 23;
                                }
                            });
                            return 59;
                        }
                    });
                    return 59;
                }
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <section>
                <div className="container">
                    <div className="row mb-5">
                        <div className="fproduct-span text-start mt-5">
                            <span className="p-2 fw-bold">THIS MONTH</span>
                        </div>
                        <div className="col-md-6">
                            <h1 className="display-4 fw-bold mt-4">Trendy Collection</h1>
                        </div>
                        <div className="col-md-6">
                            <div className="collection-list">
                                <ul className="list d-flex gap-3 fs-5 mt-5">
                                    <li className="list-group-item">
                                        <button
                                            className={`border-0 ${activeFilter === "all" ? "fw-bold " : "text-muted"}`}
                                            onClick={() => filterProducts("all")}
                                        >
                                            All Collection
                                        </button>
                                    </li>
                                    <li className="list-group-item">
                                        <button
                                            className={`border-0 ${activeFilter === "new" ? "fw-bold " : "text-muted"}`}
                                            onClick={() => filterProducts("new")}
                                        >
                                            New In
                                        </button>
                                    </li>
                                    <li className="list-group-item">
                                        <button
                                            className={`border-0 ${activeFilter === "top-rated" ? "fw-bold " : "text-muted"}`}
                                            onClick={() => filterProducts("top-rated")}
                                        >
                                            Top Rated
                                        </button>
                                    </li>
                                    <li className="list-group-item">
                                        <button
                                            className={`border-0 ${activeFilter === "trending" ? "fw-bold " : "text-muted"}`}
                                            onClick={() => filterProducts("trending")}
                                        >
                                            Trending Items
                                        </button>
                                    </li>
                                </ul>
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
                                                onClick={() => handleAddToCart(product)}
                                            >
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

    
            <section>
                <div className="container">
                    <div className="row mb-5">
                        <div className="col-md-7">
                            <div className="Furniture p-2">
                                <div className="Furniture-border">
                                    <div className="Furniture-title text-start p-5 text-white">
                                        <h6 className="ps-2 pt-5 fs-5">HOT DEAL furniture</h6>
                                        <h2 className="ps-2 fs-1 mt-5">Furniture limit offer</h2>
                                        <h2 className="ps-2 fs-1">30% Off</h2>
                                    </div>
                                    <button className="Furniture-btn ms-5 mb-5 p-4">
                                        <Link to="/ProductDetails" className="text-decoration-none p-3 fw-bold F-btn">BUY NOW &gt;</Link>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-5">
                            <div className="Deals p-2">
                                <div className="Furniture-border">
                                    <div className="Deals-title text-start p-5 text-white">
                                        <h6 className="ps-2 pt-5 fs-5">HOT DEAL furniture</h6>
                                        <h2 className="ps-2 fs-1 mt-4">Deals OF the Week</h2>
                                    </div>
                                    <div className="timer d-flex ps-4">
                                        <p className="time me-2 p-3 text-white">
                                            <span className='fs-3'>{days}</span>
                                            <br />
                                            DAYS
                                        </p>
                                        <p className="time me-2 p-3 text-white">
                                            <span className='fs-3'>{hours.toString().padStart(2, '0')}</span>
                                            <br />
                                            HRS
                                        </p>
                                        <p className="time me-2 p-3 text-white">
                                            <span className='fs-3'>{minutes.toString().padStart(2, '0')}</span>
                                            <br />
                                            MINS
                                        </p>
                                        <p className="time me-2 p-3 text-white">
                                            <span className='fs-3'>{seconds.toString().padStart(2, '0')}</span>
                                            <br />
                                            SECS
                                        </p>
                                    </div>
                                    <button className="Furniture-btn ms-5 mt-4 mb-5 p-3">
                                        <Link to="/ProductDetails" className="text-decoration-none p-3 fw-bold F-btn">BUY NOW &gt;</Link>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Trendy;