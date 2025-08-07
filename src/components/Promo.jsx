import React from 'react'
import { FaApple } from "react-icons/fa";

const Promo = () => {
    return (
        <>
            {/* Trade */}
            <div className='w-full bg-white relative mt-5'>
                <div className='relative w-full'>
                    <img src="https://miro.medium.com/v2/resize:fit:1000/1*vudCX_FRfPcNhe94Yu25Ww.jpeg" alt="" className='w-screen h-45' />
                    <div className='absolute inset-0 md:inset-y-20 inset-x-0 flex flex-col items-center text-center gap-1 md:gap-3'>
                       
                        
                        <p className='text-gray-400 text-xs md:text-xl'>Now through 6.18</p>
                        <button className='text-xs md:text-lg rounded-full bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 transition'>Get your Estimate</button>
                    </div>
                </div>
            </div>

            {/* MacBook*/}
            <div className='w-full bg-white relative mt-5'>
                <div className='relative w-full'>
                    <img src="https://images.indianexpress.com/2020/05/iPhone-SE-2020-fb.jpg?w=414" alt="" className='w-screen h-45' />
                    <div className='absolute inset-0 md:inset-y-20 inset-x-0 flex flex-col items-center text-center gap-1 md:gap-3'>
                        <h2 className='flex items-center font-semibold md:font-bold md:text-6xl text-2xl '>MacBook         </h2>
                        <p className='md:text-2xl md:w-96 text-wrap text-xs w-48'>Sky blue color.</p>
                        <p className='md:text-2xl md:w-96 text-wrap text-xs w-48'>Sky high performance with M4.</p>
                        <div className='flex gap-3 md:text-lg text-xs'>
                            <button className='rounded-full bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 transition'>Learn more</button>
                            <button className="border border-blue-500 text-blue-500 px-5 py-2 rounded-full hover:bg-blue-600 hover:text-white transition">Buy</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid Section */}

            <div className='grid grid-clos-1 md:grid-cols-2 gap-4 p-4 bg-white'>

                <div className='relative'>
                    <img src="https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1ukFOO.img?w=768&h=432&m=6" alt="" className='w-screen' />
                    <div className='absolute md:inset-24 inset-10 items-center text-center gap-2 flex flex-col'>
                        <h2 className='flex items-center font-semibold text-2xl md:text-3xl'>College Students</h2>
                        <div>
                            <p className='md:text-xl md:w-96 text-wrap text-xs w-48'>Mac and iPhone.</p>
                            <p className='md:text-xl md:w-96 text-wrap text-xs w-48'>Major.In any field.</p>
                        </div>
                        <div className='flex gap-3 md:text-lg text-xs'>
                            <button className='md:text-base rounded-full bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 transition'>Learn more</button>
                        </div>
                    </div>
                </div>

                <div className='relative'>
                    <img src="https://www.apple.com/v/iphone/home/cd/images/overview/essentials/airtag__furx99ax8rm2_xlarge_2x.jpg" alt="" className='w-screen' />
                    <div className='absolute md:inset-24 inset-7 items-center text-center gap-2 flex flex-col'>
                        <h2 className='flex items-center font-semibold text-3xl text-white'><FaApple />Privacy</h2>
                        <div>
                            <p className='md:text-xl md:w-96 text-wrap text-xs w-48 text-white'>That's iPhone.</p>
                        </div>
                        <div className='flex gap-3 md:text-lg text-xs'>
                            <button className='md:text-base rounded-full bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 transition'>Learn more</button>
                        </div>
                    </div>
                </div>

                <div className='relative'>
                    <img src="https://goodmockups.com/wp-content/uploads/2022/02/Free-MacBook-Pro-16%E2%80%B3-iPhone-13-Pro-Max-Responsive-Website-Mockup-PSD.jpg" alt="" className='w-screen' />
                    <div className='absolute md:inset-96 inset-52 items-center text-center gap-2 flex flex-col'>
                        <h2 className='flex items-center font-semibold text-3xl text-white text-nowrap'>AirPods Pro 2</h2>
                        <div>
                            <p className='md:text-xl md:w-96 text-wrap text-xs w-48 text-white'>Now with a Hearing Aid feature.</p>
                        </div>
                        <div className='flex gap-3 md:text-lg text-xs'>
                            <button className='text-nowrap md:text-base rounded-full bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 transition'>Learn more</button>
                            <button className=" md:text-base border border-blue-500 text-blue-500 px-5 py-2 rounded-full hover:bg-blue-600 hover:text-white transition">Buy</button>

                        </div>
                    </div>
                </div>

                <div className='relative'>
                    <img src="https://www.apple.com/in/iphone/home/images/overview/essentials/magsafe__dac2joyve8wi_xlarge_2x.jpg" alt="" className='w-screen' />
                    <div className='absolute md:inset-24 inset-10 items-center text-center gap-2 flex flex-col'>
                        <h2 className='flex items-center font-semibold text-3xl'><FaApple/>Card</h2>
                        <div>
                            <p className='md:text-xl md:w-80 text-wrap text-xs w-48'>Get up to 3% Daily Cash back with every purchase.</p>
                        </div>
                        <div className='flex gap-3 md:text-lg text-xs'>
                            <button className=' md:text-base rounded-full bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 transition'>Learn more</button>
                            <button className="md:text-base border border-blue-500 text-blue-500 px-5 py-2 rounded-full hover:bg-blue-600 hover:text-white transition">Apply now</button>

                        </div>
                    </div>
                </div>

                <div className='relative'>
                    
                    <div className='absolute md:inset-24 inset-10 items-center text-center gap-2 flex flex-col'>
                        <h2 className='flex items-center font-semibold md:text-3xl text-base'><img src="https://www.apple.com/newsroom/images/product/watch/standard/Apple_watch-series7_hero_09142021_big.jpg.slideshow-medium_2x.jpg" alt="" /></h2>
                        <div>
                            <p className='md:text-xl md:w-96 text-wrap text-xs w-48'>Thinstant classic.</p>
                        </div>
                        <div className='flex gap-3 md:text-lg text-xs'>
                            <button className='md:text-base rounded-full bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 transition'>Learn more</button>
                            <button className="md:text-base border border-blue-500 text-blue-500 px-5 py-2 rounded-full hover:bg-blue-600 hover:text-white transition">Buy</button>

                        </div>
                    </div>
                </div>

                <div className='relative'>
                    <img src="https://www.apple.com/v/iphone/home/cd/images/overview/consider_modals/privacy/modal_privacy__fztx4u51s8q6_large.jpg" alt="" className='w-screen' />
                    <div className='absolute md:inset-24 inset-10 items-center text-center gap-2 flex flex-col'>
                        <h2 className='flex items-center font-semibold md:text-3xl text-base'><img src="" alt="" /></h2>
                        <div>
                            <p className='md:text-xl md:w-96 text-wrap text-xs w-48'>Now supercharged by the M3 chip.</p>
                        </div>
                        <div className='flex gap-3 md:text-lg text-xs'>
                            <button className='md:text-base rounded-full bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 transition'>Learn more</button>
                            <button className="md:text-base border border-blue-500 text-blue-500 px-5 py-2 rounded-full hover:bg-blue-600 hover:text-white transition">Buy</button>
                        </div>
                    </div>
                </div>



            </div >

        </>
    )
}

export default Promo 