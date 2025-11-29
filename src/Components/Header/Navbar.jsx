import React, { useEffect, useState } from 'react'
import { menuitem } from '../../assets/Data'
import { assets } from '../../assets/Data'
import { RiSearchLine, RiMenuLine, RiCloseLargeLine } from '@remixicon/react'

const Navbar = () => {
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    useEffect(() => {
        if (showMobileMenu) {
            document.body.style.overflow = 'hidden';
        }
        else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            document.body.style.overflow = 'auto';
        }
    }, [showMobileMenu])

    const handleMenuOn = () => {
        setShowMobileMenu(true);
    }

    const handleMenuOff = () => {
        setShowMobileMenu(false);
    }
    return (
        <>
            <nav className='absolute top-0 left-0 w-full z-20'>
                <div className=' flex items-center justify-between py-5 px-8 sm:px-16'>
                    <img src={assets.logo} className='w-36 cursor-pointer' />

                    <ul className='hidden md:flex items-center gap-10'>
                        {menuitem.map((val) => {
                            return <li key={val.id}>
                                <a className='text-lg font-semibold text-[#9A9898] hover:text-[#2A2A2A] duration-500' href={val.link}>{val.label}</a>
                            </li>
                        })}
                    </ul>

                    <div className='flex flex-1 md:flex-none mr-8 md:mr-0 justify-end items-center gap-4'>
                        <RiSearchLine size={37} style={{ padding: '8px', backgroundColor: '#FF6000', borderRadius: '100%', cursor: 'pointer' }} color='white' />
                        <img className='w-10' src={assets.person} />
                    </div>

                    <div className='inline-block md:hidden'>
                        <RiMenuLine onClick={handleMenuOn} size={30} style={{ color: '#FF6000', cursor: 'pointer' }} />
                    </div>
                </div>

                {/* Mobile Menu */}

                <div className={`md:hidden ${showMobileMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
                    <div className='flex justify-end pt-6 pr-14 cursor-pointer'>
                        <RiCloseLargeLine onClick={handleMenuOff} size={30} color='#FF6000' />
                    </div>

                    <ul className='flex flex-col items-center gap-4 mt-10 px-5 text-lg '>
                        {menuitem.map((val) => {
                            return <li key={val.id}>
                                <a onClick={handleMenuOff} href={val.link} className='cursor-pointer font-semibold hover:text-gray-400 hover:duration-300'>{val.label}</a>
                            </li>
                        })}
                    </ul>
                </div>
            </nav>
        </>
    )
}

export default Navbar;