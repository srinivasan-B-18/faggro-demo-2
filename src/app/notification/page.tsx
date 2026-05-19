import { Eye, Trash} from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import { BiNotification } from 'react-icons/bi'

const page = () => {
  return (
    <div>
        <div className='p-4 bg-orange-400 rounded-md shadow-md grid grid-cols-1 md:grid-cols-2 justify-between'>
            <div className='flex flex-col gap-2'>
                <h1 className='md:text-xl font-semibold text-white'>Notification</h1>
                <p className='text-white text-xs md:text-sm capitalize'>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.</p>
                <button className='bg-red-800 text-white p-2 rounded-md w-fit px-8 uppercase font-bold text-xs'>view</button>
            </div>
            <div className='hidden md:flex items-center justify-end'>
                <div className='bg-red-700 p-2'>
                    <BiNotification size={100} className='text-white'/>
                </div>
            </div>
        </div>
        <div className='mt-10'>
            <div className='flex items-center justify-between'>
                <h1 className='text-xl font-semibold flex items-center gap-2'>Today <span className='bg-red-800 text-white p-2 rounded-full w-8 h-8 flex items-center justify-center uppercase font-bold text-xs'>4</span></h1>
            </div>
            <div className='grid grid-cols-1 gap-4 mt-4'>
                <div className='p-4 bg-white rounded-md shadow-md flex items-center justify-between'>
                    <div className='grid grid-cols-1 md:flex items-center gap-4'>
                        <div>
                            <Image src={'/virat.webp'} alt='profile' width={100} height={100} className='w-15 h-15 rounded-full object-cover'/>
                        </div>
                        <div className='flex flex-col gap-2 md:gap-1'>
                            <h1 className='font-bold text-sm'>Appointment with Charles Reiter <span className='text-xs text-gray-500'>01:30 PM</span></h1>
                            <p className='text-xs text-gray-500'>Please ensure you have all necessary documents or items required for the appointment</p>
                            <div className='md:hidden flex mt-2 items-center gap-2'>
                                <button className='bg-green-300 p-2 text-green-800 rounded-md'><Eye size={17}/></button>
                                <button className='bg-red-300 p-2 text-red-800 rounded-md'><Trash size={17}/></button>
                            </div>
                        </div>
                    </div>
                    <div className='hidden md:flex items-center gap-2'>
                        <button className='bg-green-300 p-2 text-green-800 rounded-md'><Eye size={17}/></button>
                        <button className='bg-red-300 p-2 text-red-800 rounded-md'><Trash size={17}/></button>
                    </div>
                </div>
            </div>
        </div>
        <div className='mt-10'>
            <div className='flex items-center justify-between'>
                <h1 className='text-xl font-semibold flex items-center gap-2'>Older <span className='bg-red-800 text-white p-2 rounded-full w-8 h-8 flex items-center justify-center uppercase font-bold text-xs'>4</span></h1>
            </div>
            <div className='grid grid-cols-1 gap-4 mt-4'>
                <div className='p-4 bg-white rounded-md shadow-md flex items-center justify-between'>
                    <div className='grid grid-cols-1 md:flex items-center gap-4'>
                        <div>
                            <Image src={'/virat.webp'} alt='profile' width={100} height={100} className='w-15 h-15  rounded-full object-cover'/>
                        </div>
                        <div className='flex flex-col gap-2 md:gap-1'>
                            <h1 className='font-bold text-sm'>Appointment with Charles Reiter <span className='text-xs text-gray-500'>20/03/2026 - 01:30 PM</span></h1>
                            <p className='text-xs text-gray-500'>Please ensure you have all necessary documents or items required for the appointment</p>
                            <div className='md:hidden flex mt-2 items-center gap-2'>
                                <button className='bg-green-300 p-2 text-green-800 rounded-md'><Eye size={17}/></button>
                                <button className='bg-red-300 p-2 text-red-800 rounded-md'><Trash size={17}/></button>
                            </div>
                        </div>
                    </div>
                    <div className='hidden md:flex items-center gap-2'>
                        <button className='bg-green-300 p-2 text-green-800 rounded-md'><Eye size={17}/></button>
                        <button className='bg-red-300 p-2 text-red-800 rounded-md'><Trash size={17}/></button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default page