import React from 'react'
import logo from '../../assets/img/FOOD_DASH.png'
import { RiInstagramLine, RiLinkedinFill, RiFacebookFill, RiTwitterLine, RiBasketballLine } from '@remixicon/react'

const Footer = () => {
    return (
        <>
            <footer className='px-8 sm:px-16 py-12 bg-[#FFEFE6] grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-4'>
                <div className='space-y-3'>
                    <img src={logo} />
                    <p className='text-[#939393]'>Food Dash ©2025 All Rights Reserved</p>
                    <p className='text-[#939393]'>By - Gazi Imran Hossen</p>
                    <h4 className='text-3xl font-wendy text-[#FF6000]'>Follow Us On</h4>
                    <div className='flex items-center gap-3'>
                        <RiInstagramLine color='#939393' />
                        <RiLinkedinFill color='#939393' />
                        <RiFacebookFill color='#939393' />
                        <RiTwitterLine color='#939393' />
                        <RiBasketballLine color='#939393' />
                    </div>
                </div>
                <div className='flex flex-col md:mx-auto space-y-3'>
                    <h4 className='text-3xl font-semibold text-[#FF6000]'>Menu</h4>
                    <a className='text-[#939393]' href=''>Home</a>
                    <a className='text-[#939393]' href=''>Offers</a>
                    <a className='text-[#939393]' href=''>Service</a>
                    <a className='text-[#939393]' href=''>About Us</a>
                </div>
                <div className='flex flex-col md:mx-auto space-y-3'>
                    <h4 className='text-3xl font-semibold text-[#FF6000]'>Information</h4>
                    <a className='text-[#939393]' href=''>Menu</a>
                    <a className='text-[#939393]' href=''>quality</a>
                    <a className='text-[#939393]' href=''>Make A Choice</a>
                    <a className='text-[#939393]' href=''>Fast Delivery</a>
                </div>
                <div className='flex flex-col md:mx-auto space-y-3'>
                    <h4 className='text-3xl font-semibold text-[#FF6000]'>Contact</h4>
                    <a className='text-[#939393]' href=''>+123456789</a>
                    <a className='text-[#939393]' href=''>Explore</a>
                    <a className='text-[#939393]' href=''>Info@Fooddash.com</a>
                    <a className='text-[#939393]' href=''>12, Maharashtra, Indian</a>
                </div>
            </footer>
        </>
    )
}

export default Footer;