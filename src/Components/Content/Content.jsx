import React from 'react'
import Image1 from '../../assets/img/Image_1.png'
import Image2 from '../../assets/img/Image_2.png'
import Image3 from '../../assets/img/Image_3.png'

const Content = () => {
    return (
        <>
            <section className='px-8 sm:px-16 pt-8 pb-12 border-b-2 border-dashed border-[#FF6000]'>
                <div className='flex flex-col md:flex-row items-center gap-5 sm:gap-10'>
                    <img className='w-full md:w-[526px]' src={Image1} />
                    <div className='space-y-5 sm:space-y-10'>
                        <img className='' src={Image2} />
                        <img className='' src={Image3} />
                    </div>
                </div>

            </section>
        </>
    )
}

export default Content