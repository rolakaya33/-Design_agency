import React, { useRef } from "react";
import Slider from "react-slick";
import { LuQuote } from "react-icons/lu";
import { GoArrowLeft } from "react-icons/go";
import { GoArrowRight } from "react-icons/go";

const testimonials = [
    {
        name: "Jerome Bell",
        role: "Web Designer",
        feedback:
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Vestibulum viverra eget felis in fermentum fusce odio lacus.",
        stars: 4,
    },
    {
        name: "Annette Black",
        role: "Dog Trainer",
        feedback:
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Vestibulum viverra eget felis in fermentum fusce odio lacus.",
        stars: 5,
    },
    {
        name: "Ralph Edwards",
        role: "UI/UX Designer",
        feedback:
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Vestibulum viverra eget felis in fermentum fusce odio lacus.",
        stars: 5,
    },
];

function Testimonials() {
    const sliderRef = useRef(null);

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false, 
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    return (
        <section className="cleint-bg mb-5">
            <div className="container">
                <div className="row">
                    <div className="col-md-12 mt-5">
                        <div className="">
                            <div className="cleint-title">
                                <h6 className="text-white cleint mt-5 p-1 text-center">Testimonials</h6>
                                <h1 className="text-white display-3 fw-bold mt-4">Client Feedback</h1>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row mt-4">
                    <div className="col-md-12">


                        
                        <Slider ref={sliderRef} {...settings}>
                            {testimonials.map((item, index) => (
                                <div key={index} className="px-4">
                                    <div className="bg-white w-100 p-3 shadow-lg q-icon">
                                        <div className="flex mb-2 ms-3 pt-4 fs-4" style={{color:"#e8c54a"}}>
                                            {"★".repeat(item.stars) + "☆".repeat(5 - item.stars)}
                                        </div>
                                          <h3 className="font-bold ms-3">{item.name}</h3>
                                        <span className="text-muted ms-3 ">{item.role}</span>
                                        
                                           <LuQuote  size={"90px"} className="quo-icon" />
                                        <p className="ms-3  fs-5 text-muted mt-4 mb-4">{item.feedback}</p>
                                     
                                      
                                    </div>
                                </div>
                            ))}
                        </Slider>

                        
                        <div className="d-flex justify-content-center mb-5 mt-5">
                            <button
                                onClick={() => sliderRef.current.slickPrev()}
                                className="p-3 me-3 rounded-circle click-btn "
                            >
                                <GoArrowLeft size={"20px"} />
                            </button>
                            <button
                                onClick={() => sliderRef.current.slickNext()}
                                className="rounded-circle p-3 click-btn"
                            >
                                <GoArrowRight size={"20px"} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
