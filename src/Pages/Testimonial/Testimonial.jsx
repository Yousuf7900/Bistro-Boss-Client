import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { useEffect, useState } from "react";

const Testimonial = () => {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/review")
            .then(res => res.json())
            .then(data => setReviews(data));
    }, []);

    return (
        <section className="py-20 bg-base-100">
            <SectionTitle
                heading="TESTIMONIALS"
                subHeading="---What Our Clients Say---"
            />
            <div className="max-w-4xl mx-auto mt-12 px-4 text-center">
                <div className="text-5xl text-yellow-600 mb-6">❝</div>
                <Swiper navigation={true} modules={[Navigation]}>
                    {reviews.map(review => (
                        <SwiperSlide key={review._id}>
                            <div className="px-6 pb-10">
                                <p className="text-lg text-base-content/80 leading-relaxed">
                                    {review.details}
                                </p>

                                <div className="mt-6">
                                    <p className="text-yellow-600 text-xl mb-2">
                                        {"★".repeat(review.rating)}
                                    </p>

                                    <h3 className="text-xl font-semibold">
                                        {review.name}
                                    </h3>
                                    <p className="text-sm text-base-content/60">
                                        Customer
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Testimonial;
