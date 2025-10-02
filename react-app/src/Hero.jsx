import { useState, useEffect } from 'react';
import chair1 from "./assets/chair1.png";
import chair2 from "./assets/chair2.png";
import chair3 from "./assets/chair3.png";
import { TbTruckDelivery } from "react-icons/tb";
import { IoCardOutline } from "react-icons/io5";
import { BiTimer } from "react-icons/bi";
import { GoShieldCheck } from "react-icons/go";
import { Link } from "react-router-dom";

function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = [
        {
            id: 1,
            image: chair1,     
            title: "Elevate Your Home Aesthetics",
            description: "A furniture e-commerce company operates in the digital space, offering a wide range of furniture products for sale through an online platform."
        },
        {
            id: 2,
            image: chair2,     
            title: "Elevate Your Home Aesthetics",
            description: "A furniture e-commerce company operates in the digital space, offering a wide range of furniture products for sale through an online platform."
        },
        {
            id: 3,
            image: chair3,     
            title: "Elevate Your Home Aesthetics",
            description: "A furniture e-commerce company operates in the digital space, offering a wide range of furniture products for sale through an online platform."
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 7000);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
        <section className='hero-bg'>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <div className="position-relative" style={{ height: '70vh', overflow: 'hidden' }}>
                            {slides.map((slide, index) => (
                                <div
                                    key={slide.id}
                                    className={`position-absolute w-100 h-100 ${index === currentSlide ? 'd-block' : 'd-none'}`}
                                >
                                    <div className="h-100 d-flex align-items-center">
                                        <div className="w-75">
                                            <h2 className="display-4 fw-bold">{slide.title}</h2>
                                            <p className="text-muted fs-5 mt-4">{slide.description}</p>
                                            <div className='btns mt-4'>
                                                <button className="btn-1 fw-bold p-3 me-3">BUY NOW &gt;</button>
                                                <button className="btn-2 fw-bold p-3">VIEW DETAILS &gt;</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="position-relative" style={{ height: '500px' }}>
                            {slides.map((slide, index) => (
                                <div
                                    key={slide.id}
                                    className={`position-absolute w-100 h-100 slide-img ${index === currentSlide ? 'd-block' : 'd-none'}`}
                                >
                                    <img 
                                        src={slide.image} 
                                        alt={`Chair ${slide.id}`} 
                                        className="img-fluid h-100 object-fit-cover"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="d-flex justify-content-center mt-5">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            className={`btn mx-1 p-2 rounded-circle ${index === currentSlide ? 'bg-dark' : 'bg-secondary'}`}
                            style={{ width: '15px', height: '15px' }}
                            onClick={() => goToSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        ></button>
                    ))}
                </div>
            </div>
        </section>


        <section>
<div className="container mt-5 mb-5">
    <div className="row">
        <div className="col-lg-3 col-6 d-flex">
            <TbTruckDelivery size={"50px"} className='me-3 hero-icon' />
            <div className='hero-text '>
                <p>Free Delivery</p>
                <p className='text-muted '>Free shipping on all order</p>
            </div>

        </div>
         <div className="col-lg-3 col-6 d-flex">
              <IoCardOutline size={"50px"} className='me-3 hero-icon'/>
                  <div className='hero-text '>
                <p>Money Return</p>
                <p className='text-muted '>Back guarantee under 7 day</p>
            </div>
         </div>
          <div className="col-lg-3 col-6 d-flex">
              <BiTimer size={"50px"} className='me-3 hero-icon'/>
                  <div className='hero-text '>
                <p>Online Support 24/7</p>
                <p className='text-muted '>Support online 24 hours a day</p>
            </div>
          </div>
           <div className="col-lg-3 col-6 d-flex">
             <GoShieldCheck size={"40px"} className='me-3 hero-icon'/>
                 <div className='hero-text '>
                <p>Reliable</p>
                <p className='text-muted '>Trusted by 1000+ brands</p>
            </div>
           </div>
    </div>
</div>


<div className="container mb-5">
    <div className="row">
        <div className="col-md-6">
            <div className='hero-bg-2 'style={{height:"300px"}}>
              
                <p className='p-4 pt-5 me-5 buy'>GET 30% OFF</p>
                <h2 className='p-4 fs-2 fw-bold'>wicker hanging 
                    <br />
                     chairs
                </h2>
<Link to="/ProductDetails" className="btn-1 text-decoration-none p-3 ms-5">BUY NOW</Link>

            </div>

        </div>
                <div className="col-md-6">
            <div className='hero-bg-3 ' style={{height:"300px"}}>
                <p className='p-4 pt-5 me-5 buy'>GET 15% OFF</p>
                <h2  className='p-4 fs-2 fw-bold'>Brasslegged 
                    <br />
                 Armchair
                </h2>
<Link to="/ProductDetails" className="btn-1 text-decoration-none p-3 ms-5">BUY NOW</Link>
            </div>

        </div>
    </div>
</div>
        </section>
        </>
    );
}

export default Hero;