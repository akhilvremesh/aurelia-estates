import testimonials from "../../data/testimonials";

import { Star } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";

import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.3em] text-gray-500 text-sm">
            Testimonials
          </p>

          <h2 className="text-5xl font-light mt-4">
            What Our Clients Say
          </h2>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Trusted by homeowners and investors across the world.
          </p>

        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>

              <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-3xl mx-auto">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-yellow-400"
                />

                <div className="flex justify-center gap-1 mt-6">

                  {[...Array(item.rating)].map((_, index) => (
                    <Star
                      key={index}
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}

                </div>

                <p className="text-gray-600 text-lg leading-8 mt-8 italic">
                  "{item.review}"
                </p>

                <h3 className="text-2xl font-semibold mt-8">
                  {item.name}
                </h3>

                <p className="text-gray-500">
                  {item.role}
                </p>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );
}

export default Testimonials;