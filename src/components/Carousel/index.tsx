'use client';

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const Carousel = () => {
  return (
    <div className="relative py-12 flex justify-center">
      <img
        src="/andre6.jpeg"
        alt="waters"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />
      <Swiper
        className="w-[50%] relative z-10"
        centeredSlides
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        spaceBetween={40}
        slidesPerView={3}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
      >
        {["/andre.jpeg", "/oliva.jpeg", "/andre1.jpg", "/oliva2.jpeg", "/andre3.jpeg", "/andre6.jpeg"].map(
          (image, i) => (
            <SwiperSlide key={i}>
              <img
                src={image}
                alt={`andre ${i}`}
                className="mx-auto rounded-lg"
              />
            </SwiperSlide>
          )
        )}
      </Swiper>
    </div>
  );
};

export default Carousel;
