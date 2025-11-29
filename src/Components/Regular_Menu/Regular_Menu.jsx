import React from 'react'
import { RegularMenu } from '../../assets/Data';
import { RiStarFill } from '@remixicon/react';

const Regular_Menu = () => {
    return (
        <>
            <section className='px-8 sm:px-16 py-14 overflow-hidden'>
                <div className='flex flex-col md:flex-row items-start justify-between'>
                    <div className='space-y-8'>
                        <h1 className='text-3xl sm:text-5xl font-bold text-[#2A2A2A]'>Our <span className='text-[#FF6000]'>Regular</span> Menu</h1>
                        <p className='text-[#939393] w-auto sm:max-w-2xs'>There Are Our Regular Menus.
                            You Can Order Anything You Like</p>
                    </div>
                    <button type='button' className='mt-6 md:mt-0 bg-[#FF6000] px-8 py-3 text-lg font-semibold rounded-full text-white hover:text-[#2A2A2A] hover:bg-[#FF7B2B] duration-300 cursor-pointer'>See All</button>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 items-center mt-30'>
                    <div className='bg-[#FFEFE6] rounded-xl h-80 w-[280px] mx-auto'>
                        <div className='relative'>
                            <img className='absolute -top-15 -right-10 w-[180px] border-2 border-dashed border-[#FF6000] rounded-full p-2'
                                src={RegularMenu.rasmalai} />
                        </div>
                        <div className='pt-32 px-4'>
                            <h4 className='text-2xl text-[#2A2A2A] font-semibold'><span className='text-[#FF6000]'>Indian Dessert</span> Angoori Rasmalai</h4>
                            <div className='flex items-center gap-1 pt-4'>
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <small className='text-[#939393]'>(100)</small>
                            </div>
                            <div className='flex items-center justify-between pt-6'>
                                <h3 className='text-3xl text-[#2A2A2A] font-semibold'>₹250</h3>
                                <button className='bg-[#FF7B2B] hover:bg-[#FF6000] duration-300 text-white px-4 py-2 rounded-full cursor-pointer' type='button'>Buy Now</button>
                            </div>
                        </div>
                    </div>
                    <div className='bg-[#FFEFE6] rounded-xl h-80 w-[280px] mx-auto'>
                        <div className='relative'>
                            <img className='absolute -top-15 -right-10 w-[180px] border-2 border-dashed border-[#FF6000] rounded-full p-2'
                                src={RegularMenu.snacks1} />
                        </div>
                        <div className='pt-32 px-4'>
                            <h4 className='text-2xl text-[#2A2A2A] font-semibold'><span className='text-[#FF6000]'>Indian</span> Tea Time Snacks</h4>
                            <div className='flex items-center gap-1 pt-4'>
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <small className='text-[#939393]'>(80)</small>
                            </div>
                            <div className='flex items-center justify-between pt-6'>
                                <h3 className='text-3xl text-[#2A2A2A] font-semibold'>₹250</h3>
                                <button className='bg-[#FF7B2B] hover:bg-[#FF6000] duration-300 text-white px-4 py-2 rounded-full cursor-pointer' type='button'>Buy Now</button>
                            </div>
                        </div>
                    </div>
                    <div className='bg-[#FFEFE6] rounded-xl h-80 w-[280px] mx-auto'>
                        <div className='relative'>
                            <img className='absolute -top-15 -right-10 w-[180px] border-2 border-dashed border-[#FF6000] rounded-full p-2'
                                src={RegularMenu.snacks2} />
                        </div>
                        <div className='pt-32 px-4'>
                            <h4 className='text-2xl text-[#2A2A2A] font-semibold'><span className='text-[#FF6000]'>Indian</span> Tea Time Snacks</h4>
                            <div className='flex items-center gap-1 pt-4'>
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <small className='text-[#939393]'>(50)</small>
                            </div>
                            <div className='flex items-center justify-between pt-6'>
                                <h3 className='text-3xl text-[#2A2A2A] font-semibold'>₹200</h3>
                                <button className='bg-[#FF7B2B] hover:bg-[#FF6000] duration-300 text-white px-4 py-2 rounded-full cursor-pointer' type='button'>Buy Now</button>
                            </div>
                        </div>
                    </div>
                    <div className='bg-[#FFEFE6] rounded-xl h-80 w-[280px] mx-auto'>
                        <div className='relative'>
                            <img className='absolute -top-15 -right-10 w-[180px] border-2 border-dashed border-[#FF6000] rounded-full p-2'
                                src={RegularMenu.dosa} />
                        </div>
                        <div className='pt-32 px-4'>
                            <h4 className='text-2xl text-[#2A2A2A] font-semibold'><span className='text-[#FF6000]'>South Indian</span> Masala Dosa</h4>
                            <div className='flex items-center gap-1 pt-4'>
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <small className='text-[#939393]'>(120)</small>
                            </div>
                            <div className='flex items-center justify-between pt-6'>
                                <h3 className='text-3xl text-[#2A2A2A] font-semibold'>₹150</h3>
                                <button className='bg-[#FF7B2B] hover:bg-[#FF6000] duration-300 text-white px-4 py-2 rounded-full cursor-pointer' type='button'>Buy Now</button>
                            </div>
                        </div>
                    </div>
                    <div className='bg-[#FFEFE6] rounded-xl h-80 w-[280px] mx-auto'>
                        <div className='relative'>
                            <img className='absolute -top-15 -right-10 w-[180px] border-2 border-dashed border-[#FF6000] rounded-full p-2'
                                src={RegularMenu.pavbhaji} />
                        </div>
                        <div className='pt-32 px-4'>
                            <h4 className='text-2xl text-[#2A2A2A] font-semibold md:w-30'><span className='text-[#FF6000]'>Gujarati</span> Pav Bhaji</h4>
                            <div className='flex items-center gap-1 pt-4'>
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <small className='text-[#939393]'>(50)</small>
                            </div>
                            <div className='flex items-center justify-between pt-6'>
                                <h3 className='text-3xl text-[#2A2A2A] font-semibold'>₹250</h3>
                                <button className='bg-[#FF7B2B] hover:bg-[#FF6000] duration-300 text-white px-4 py-2 rounded-full cursor-pointer' type='button'>Buy Now</button>
                            </div>
                        </div>
                    </div>
                    <div className='bg-[#FFEFE6] rounded-xl h-80 w-[280px] mx-auto'>
                        <div className='relative'>
                            <img className='absolute -top-15 -right-10 w-[180px] border-2 border-dashed border-[#FF6000] rounded-full p-2'
                                src={RegularMenu.dalbati} />
                        </div>
                        <div className='pt-32 px-4'>
                            <h4 className='text-2xl text-[#2A2A2A] font-semibold'><span className='text-[#FF6000]'>Rajasthan</span> Dal Bati Churma</h4>
                            <div className='flex items-center gap-1 pt-4'>
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <RiStarFill size={21} color='#FFC700' />
                                <small className='text-[#939393]'>(500)</small>
                            </div>
                            <div className='flex items-center justify-between pt-6'>
                                <h3 className='text-3xl text-[#2A2A2A] font-semibold'>₹450</h3>
                                <button className='bg-[#FF7B2B] hover:bg-[#FF6000] duration-300 text-white px-4 py-2 rounded-full cursor-pointer' type='button'>Buy Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Regular_Menu;