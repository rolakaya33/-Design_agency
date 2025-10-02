import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function ComingSoonn() {

  const [timeLeft, setTimeLeft] = useState(107 * 24 * 60 * 60); 

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  
  const days = Math.floor(timeLeft / (24 * 60 * 60));
  const hours = Math.floor((timeLeft % (24 * 60 * 60)) / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <section className="Deals h-100 w-100">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className=" p-2">
              <div className="">
                <div className="Deals-title text-start p-5 text-white">
                  <h6 className="ps-2 pt-5 fs-5">HOT DEAL furniture</h6>
                  <h2 className="ps-2 fs-1 mt-4">Deals OF the Week</h2>
                </div>

                <div className="timer d-flex ps-4">
                  <p className="time me-2 p-3 text-white">
                    <span className="fs-3">{days}</span>
                    <br />
                    DAYS
                  </p>
                  <p className="time me-2 p-3 text-white">
                    <span className="fs-3">
                      {hours.toString().padStart(2, "0")}
                    </span>
                    <br />
                    HRS
                  </p>
                  <p className="time me-2 p-3 text-white">
                    <span className="fs-3">
                      {minutes.toString().padStart(2, "0")}
                    </span>
                    <br />
                    MINS
                  </p>
                  <p className="time me-2 p-3 text-white">
                    <span className="fs-3">
                      {seconds.toString().padStart(2, "0")}
                    </span>
                    <br />
                    SECS
                  </p>
                </div>

                <button className="Furniture-btn ms-5 mt-4 mb-5 p-3">
                  <Link
                    to="/ProductDetails"
                    className="text-decoration-none p-3 fw-bold F-btn"
                  >
                    BUY NOW &gt;
                  </Link>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ComingSoonn;
