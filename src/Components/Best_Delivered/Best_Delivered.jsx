import React from 'react'
import { assets } from '../../assets/Data'
import { RiArrowRightSLine } from '@remixicon/react'

const Best_Delivered = () => {
    return (
        <>
            <section className='w-full h-auto mt-50 sm:mt-28 md:mt-24 px-8 sm:px-16 pb-8'>
                <div className='flex flex-col md:flex-row items-center justify-between pt-8 space-y-4 md:space-y-0'>
                    <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold text-[#2A2A2A] w-auto md:max-w-lg'>Our <span className='text-[#FF6000]'>Best Delivered</span> Indian Dish</h1>
                    <p className='text-[#939393] w-auto md:max-w-sm'>It’s Not Just About Bringing You Good Food From Restaurants, We Deliver You Experience</p>
                </div>
                <div className='mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-center gap-10'>
                    <div>
                        <div>
                            <img className='w-full sm:max-w-[280px] mx-auto border-2 border-dashed border-[#FF6000] rounded-full p-2' src={assets.pulao} />
                        </div>
                        <div className='pt-6 space-y-2'>
                            <h4 className='text-center text-2xl font-bold mx-auto max-w-[200px] text-[#2A2A2A]'>Indian Vegetable Pulao</h4>
                            <div className='flex items-center justify-center'>
                                <a className='text-[#FF6000] text-lg' href=''>Order Now</a>
                                <RiArrowRightSLine size={18} color='#FF6000' />
                            </div>
                        </div>
                    </div>
                    <div>
                        <div>
                            <img className='w-full sm:max-w-[280px] mx-auto border-2 border-dashed border-[#FF6000] rounded-full p-2' src={assets.bhuna} />
                        </div>
                        <div className='pt-6 space-y-2'>
                            <h4 className='text-center text-2xl font-bold mx-auto max-w-[200px] text-[#2A2A2A]'>Paneer Bhuna
                                Masala</h4>
                            <div className='flex items-center justify-center'>
                                <a className='text-[#FF6000] text-lg' href=''>Order Now</a>
                                <RiArrowRightSLine size={18} color='#FF6000' />
                            </div>
                        </div>
                    </div>
                    <div>
                        <div>
                            <img className='w-full sm:max-w-[280px] mx-auto border-2 border-dashed border-[#FF6000] rounded-full p-2' src={assets.upma} />
                        </div>
                        <div className='pt-6 space-y-2'>
                            <h4 className='text-center text-2xl font-bold mx-auto max-w-[200px] text-[#2A2A2A]'>Vermicelli
                                Upma</h4>
                            <div className='flex items-center justify-center'>
                                <a className='text-[#FF6000] text-lg' href=''>Order Now</a>
                                <RiArrowRightSLine size={18} color='#FF6000' />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Best_Delivered