import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'

import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'

import { swiperValue } from '../../assets/Data'

const ActiveSlider = () => {
    return (
        <>
            <div className='py-2 bg-[#FFEFE6] overflow-hidden'>
                <Swiper
                    modules={[Autoplay]}
                    slidesPerView={1.5}
                    autoplay={true}
                    loop={true}
                    spaceBetween={20}
                    breakpoints={{
                        765: {
                            slidesPerView: 4.5
                        },
                        635: {
                            slidesPerView: 2.5
                        }
                    }}
                    speed={1000}
                >
                    <SwiperSlide><img className='mx-auto' src={swiperValue.frame1} /></SwiperSlide>
                    <SwiperSlide><img className='mx-auto' src={swiperValue.frame2} /></SwiperSlide>
                    <SwiperSlide><img className='mx-auto' src={swiperValue.frame3} /></SwiperSlide>
                    <SwiperSlide><img className='mx-auto' src={swiperValue.frame4} /></SwiperSlide>
                    <SwiperSlide><img className='mx-auto' src={swiperValue.frame5} /></SwiperSlide>
                    <SwiperSlide><img className='mx-auto' src={swiperValue.frame1} /></SwiperSlide>
                    <SwiperSlide><img className='mx-auto' src={swiperValue.frame2} /></SwiperSlide>
                    <SwiperSlide><img className='mx-auto' src={swiperValue.frame3} /></SwiperSlide>
                    <SwiperSlide><img className='mx-auto' src={swiperValue.frame4} /></SwiperSlide>
                    <SwiperSlide><img className='mx-auto' src={swiperValue.frame5} /></SwiperSlide>
                </Swiper>
            </div>
        </>
    )
}

export default ActiveSlider;