import React from "react";
import Main from "./Main";
import Section1 from "./Section1";
import Section3 from "./Section3";
import BestSection from "./BestSection";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import home3 from '../assets/images/home3.png';
import image10 from '../assets/images/image10.png';
import image6 from '../assets/images/image6.png';

const Home = () => {
  return (
    <div className="mt-5 pt-4">

      <Swiper
        modules={[Pagination, Autoplay, Navigation]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        className="hero-swiper"
      >
        
        {[ 
          { title: "75% Off For Your First Shopping", img: home3 },
          { title: "35% Off For Your First Shopping", img: image10 },
          { title: "55% Off For Your First Shopping", img: image6 },
        ].map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="bg-primary bg-opacity-10 py-3 py-md-5">
              <div className="container">
                <div className="row align-items-center text-center text-md-start">

                  <div className="col-12 col-md-6 mb-3 mb-md-0">
                    <h1 className="fw-bold mb-2 fs-3 fs-md-1">
                      {slide.title}
                    </h1>

                    <p className="text-muted mb-3 small">
                      Discover the best products with high quality and prices for everyone.
                    </p>

                    <Link to="/shop">
                      <button className="btn btn-dark rounded-pill px-3 px-md-4 py-2 btn-sm btn-md">
                        Shop Now
                      </button>
                    </Link>
                  </div>

                  <div className="col-12 col-md-6 text-center">
                    <img
                      src={slide.img}
                      alt="shopping"
                      className="img-fluid"
                      style={{
                        maxHeight: window.innerWidth < 768 ? "200px" : "350px",
                        objectFit: "contain",
                      }}
                    />
                  </div>

                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <Main />
      <Section1 />
      <Section3 />
      <BestSection />
   
    </div>
  );
};

export default Home;
