import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";

import img1 from "../../Images/home/slide1.jpg";
import img2 from "../../Images/home/slide2.jpg";
import img3 from "../../Images/home/slide3.jpg";
import img4 from "../../Images/home/slide4.jpg";
import img5 from "../../Images/home/slide5.jpg";
import SectionTitle from "../../components/SectionTitle/SectionTitle";

const Category = () => {
    return (
        <section className="py-16">
            <SectionTitle
                subHeading="---From 11:00am to 10:00pm---"
                heading="ORDER ONLINE"
            />
            <div className="max-w-6xl mx-auto mt-10">
                <Swiper
                    spaceBetween={30}
                    
                    centeredSlides={true}
                    pagination={{ clickable: true }}
                    modules={[Pagination, Autoplay]}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 4 },
                    }}
                >
                    {[
                        { img: img1, title: "SALADS" },
                        { img: img2, title: "PIZZAS" },
                        { img: img3, title: "SOUPS" },
                        { img: img4, title: "DESSERTS" },
                        { img: img5, title: "DRINKS" },
                    ].map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="relative">
                                <img
                                    src={item.img}
                                    className="rounded-xl w-full"
                                />
                                <h3 className="absolute bottom-4 left-0 right-0 text-center text-2xl font-semibold text-white drop-shadow-lg">
                                    {item.title}
                                </h3>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Category;
