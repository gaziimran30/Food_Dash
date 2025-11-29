import React from 'react'
import Navbar from './Navbar';
import { assets } from '../../assets/Data';

const Header = () => {
    return (
        <>
            <header className='w-full h-auto md:h-screen bg-[#FFEFE6] relative'>
                <Navbar />

                <div className='grid grid-cols-1 md:grid-cols-2 px-8 sm:px-16'>
                    <div className='flex flex-col justify-center h-auto md:h-screen mt-26 md:mt-0'>
                        <h1 className='text-3xl sm:text-5xl font-extrabold text-[#FF6000] w-auto md:max-w-lg leading-9 sm:leading-14'>Quick <span className='text-[#2A2A2A]'>and</span> Tasty
                            Food Delivered <span className='text-[#2A2A2A]'>with</span> a
                            Dash of <span className='text-[#2A2A2A]'>Speed</span></h1>
                        <div className='flex flex-col gap-4 mt-8'>
                            <button type='button' className='bg-[#FF7B2B] hover:bg-transparent text-white hover:text-[#FF7B2B] duration-500 border border-transparent hover:border-[#FF7B2B] max-w-[180px] py-2 rounded-full cursor-pointer'>Order Now</button>
                            <button type='button' className='bg-transparent hover:bg-[#FF7B2B] text-[#FF7B2B] hover:text-white duration-500 border border-[#FF7B2B] hover:border-transparent max-w-[180px] py-2 rounded-full cursor-pointer'>Track Order</button>
                        </div>
                    </div>
                    <div className='h-auto md:h-screen flex justify-center items-center mt-10 md:mt-0 mb-60 sm:mb-50 md:mb-0'>
                        <img className='w-auto md:max-w-md' src={assets.hero} />
                    </div>
                </div>

                <div className='absolute -bottom-50 sm:-bottom-30 md:-bottom-15 left-10 sm:left-20 right-10 sm:right-20 bg-white h-auto md:h-[20vh] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-center gap-4 md:gap-10 px-6 py-2 rounded-2xl shadow-lg'>
                    <div className='flex items-center gap-4'>
                        <div>
                            <img className='w-40 md:w-25' src={assets.delivery} />
                        </div>
                        <div>
                            <h4 className='text-xl md:text-3xl font-semibold text-[#2A2A2A]'>Fast Delivery</h4>
                            <p className='text-[#939393]'>Promise To Deliver Within 30 Mins</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-4'>
                        <div>
                            <img className='w-40 md:w-25' src={assets.fresh} />
                        </div>
                        <div>
                            <h4 className='text-xl md:text-3xl font-semibold text-[#2A2A2A]'>Fresh Food</h4>
                            <p className='text-[#939393]'>Your Food Will Be Delivered 100% Fresh To Your Home. </p>
                        </div>
                    </div>
                    <div className='flex items-center gap-4'>
                        <div>
                            <img className='w-40 md:w-25' src={assets.box} />
                        </div>
                        <div>
                            <h4 className='text-xl md:text-3xl font-semibold text-[#2A2A2A]'>Free Delivery</h4>
                            <p className='text-[#939393]'>Your Food Delivery Is Absolutely Free. No Cost Just Order </p>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header;