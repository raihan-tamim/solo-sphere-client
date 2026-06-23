import Slide from "./Slide";
import Img1 from "../../assets/carousel1.jpg"
import Img2 from "../../assets/carousel2.jpg"
import Img3 from "../../assets/carousel3.jpg"
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function Carousel() {
    return (
        <>
            <Swiper
            loop={true}
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper"
            >
                
                <SwiperSlide>
                    <Slide image={Img1}></Slide>
                </SwiperSlide>

                <SwiperSlide>
                    <Slide image={Img2}></Slide>
                </SwiperSlide>

                <SwiperSlide>
                    <Slide image={Img3}></Slide>
                </SwiperSlide>

            </Swiper>
        </>
    );
}
