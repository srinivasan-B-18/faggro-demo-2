'use client'
import LocationNav from '@/common/LocationNav'
import { Cake, ImageDown, IndianRupee, Briefcase, GraduationCap, Languages, Phone, Mail, LucideFacebook, MessageCircle, Linkedin, Instagram, Eye, EyeOff } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'

const page = () => {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div>
        <LocationNav/>
        <div className='flex flex-col md:flex-row gap-8 items-center p-6 rounded-md shadow-md bg-white w-full md:w-[80%] mx-auto'>
            <div className='flex flex-col md:flex-row items-center'>
                <div className='relative'>
                    <Image src={'/virat.webp'} alt='Profile' width={100} height={100} className='rounded-full border-2 border-black w-[60px] h-[60px] md:w-[80px] md:h-[80px] object-cover' />
                    <div className='absolute -bottom-2  p-2 rounded-full bg-green-500 border-2 border-white w-fit'>
                        <ImageDown className='text-white' size={15}/>
                    </div>
                </div>
                <div className='ml-4 mt-4 md:mt-0'>
                    <h1 className='text-gray-500 uppercase tracking-widest'>Virat Kohli</h1>
                    <p className='text-gray-500 text-sm'>+91 1234567890</p>
                </div>
            </div>
            <div className='hidden md:flex flex-col md:flex-row justify-between gap-6'>
                <div className='flex items-center gap-2 border-dashed border border-gray-300 p-3 rounded-md flex-col w-full md:w-[100px]'>
                    <h1 className='text-gray-500  text-xl font-bold'>18</h1>
                    <p className='text-gray-500 text-xs'>Products</p>
                </div>
                <div className='flex items-center gap-2 border-dashed border border-gray-300 p-3 rounded-md flex-col w-full md:w-[150px]'>
                    <h1 className='text-gray-500 text-xl font-bold'>77%</h1>
                    <p className='text-gray-500 text-xs'>success rate</p>
                </div>
                <div className='flex items-center gap-2 border-dashed border border-gray-300 p-3 rounded-md flex-col w-full md:w-[100px]'>
                    <h1 className='text-gray-500 text-xl font-bold flex items-center'><IndianRupee size={20}/>18999</h1>
                    <p className='text-gray-500 text-xs'>Earnings</p>
                </div>
            </div>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2  gap-5 md:gap-10 md:p-10'>
            <div className='flex flex-col gap-4 p-6 shadow-md rounded-md bg-white'>
            <div className='flex justify-between items-center border-b border-gray-300 pb-4'>
                <h1 className='text-gray-500 uppercase tracking-widest'>Personal Information</h1>
            </div>

            <p className='text-gray-500 capitalize text-xs leading-5 border-b border-gray-300 pb-4'>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
            <div className='flex flex-col gap-4'>
                <div className='flex items-center gap-2'>
                    <Cake size={17} className='text-gray-500'/>
                    <p className='text-gray-500 text-xs'><span className='font-bold text-gray-500'>Birth Date :</span> 06 June 1989</p>
                </div>
                 <div className='flex items-center gap-2'>
                    <Briefcase size={17} className='text-gray-500'/>
                    <p className='text-gray-500 text-xs'><span className='font-bold text-gray-500'>Position :</span> Full Stack Developer</p>
                </div>
                 <div className='flex items-center gap-2'>
                    <GraduationCap size={17} className='text-gray-500'/>
                    <p className='text-gray-500 text-xs'><span className='font-bold text-gray-500'>Education :</span> Stanford Univercity</p>
                </div>
                 <div className='flex items-center gap-2'>
                    <Languages size={17} className='text-gray-500'/>
                    <p className='text-gray-500 text-xs'><span className='font-bold text-gray-500'>Languages :</span> English, French, Spanish</p>
                </div>
                 <div className='flex items-center gap-2'>
                    <Phone size={17} className='text-gray-500'/>
                    <p className='text-gray-500 text-xs'><span className='font-bold text-gray-500'>Phone :</span> +91 23456 78910</p>
                </div>
                 <div className='flex items-center gap-2'>
                    <Mail size={17} className='text-gray-500'/>
                    <p className='text-gray-500 text-xs'><span className='font-bold text-gray-500'>Email :</span> mannat.theme@gmail.com</p>
                </div>
            </div>
        </div>
        <div>
            <div className='flex flex-col gap-4 p-6 shadow-md rounded-md bg-white w-full md:w-[80%] h-fit'>
            <div>
                <h1 className='text-gray-500 uppercase tracking-widest'>social links</h1>
            </div>
            <div className='flex items-center justify-between gap-2'>
                <div className='p-2 rounded-full bg-sky-800 w-fit'>
                    <LucideFacebook size={17} className='text-white'/>
                </div>
                <div className='p-2 rounded-full bg-green-800 w-fit'>
                    <FaWhatsapp size={17} className='text-white'/>
                </div>
                <div className='p-2 rounded-full bg-sky-600 w-fit'>
                    <Linkedin size={17} className='text-white'/>
                </div>
                <div className='p-2 rounded-full bg-pink-600 w-fit'>
                    <Instagram size={17} className='text-white'/>
                </div>
            </div>
            </div>
            <div className='p-4 mt-4 shadow-md rounded-md bg-white w-full md:w-[80%] h-fit'>
                <div className='flex justify-between items-center border-b border-gray-300 pb-4'>
                    <h1 className='text-gray-500 uppercase tracking-widest'>Change Password</h1>
                </div>
                <form className='flex flex-col gap-4 text-xs mt-4'>
                    <label htmlFor="" className='relative flex items-center'>
                        <input type={showPassword ? "text" : "password"} placeholder='New Password' className='border border-gray-300 p-2 rounded-md w-full'/>
                        {showPassword ? <EyeOff onClick={() => setShowPassword(!showPassword)} size={17} className='absolute right-2 top-2 text-gray-500'/> : <Eye onClick={() => setShowPassword(!showPassword)} size={17} className='absolute right-2 top-2 text-gray-500'/>}
                    </label>
                    <label htmlFor="" className='relative flex items-center'>
                        <input type={showConfirmPassword ? "text" : "password"} placeholder='Confirm Password' className='border border-gray-300 p-2 rounded-md w-full'/>
                        {showConfirmPassword ? <EyeOff onClick={() => setShowConfirmPassword(!showConfirmPassword)} size={17} className='absolute right-2 top-2 text-gray-500'/> : <Eye onClick={() => setShowConfirmPassword(!showConfirmPassword)} size={17} className='absolute right-2 top-2 text-gray-500'/>}
                    </label>
                    <button type='submit' className='bg-green-500 text-white p-2 rounded-md w-full cursor-pointer text-xs font-bold'>Change Password</button>
                </form>
            </div>
        </div>
        </div>
        <div className='p-4 md:p-10 md:mx-10 mt-4 shadow-md rounded-md bg-white w-full md:w-[50%] h-fit'>
            <h1 className='text-gray-500 uppercase tracking-widest mb-4 border-b border-gray-300 pb-4'>edit profile</h1>
            <form action="" className='flex flex-col gap-4 text-xs w-full'>
                <div className='flex gap-4'>
                    <label htmlFor="" className='relative flex items-center'>
                        <input type="text" placeholder='Name' className='border border-gray-300 p-2 rounded-md w-full'/>
                    </label>
                    <label htmlFor="" className='relative flex items-center'>
                        <input type="text" placeholder='Email' className='border border-gray-300 p-2 rounded-md w-full'/>
                    </label>
                </div>
                <div className='flex gap-4'>
                    <label htmlFor="" className='relative flex items-center'>
                        <input type="text" placeholder='Phone' className='border border-gray-300 p-2 rounded-md w-full'/>
                    </label>
                    <label htmlFor="" className='relative flex items-center'>
                        <input type="text" placeholder='Address' className='border border-gray-300 p-2 rounded-md w-full'/>
                    </label>
                </div>
                <div className='flex gap-4'>
                    <label htmlFor="" className='relative flex items-center'>
                        <input type="text" placeholder='Education' className='border border-gray-300 p-2 rounded-md w-full'/>
                    </label>
                    <label htmlFor="" className='relative flex items-center'>
                        <input type="text" placeholder='Languages' className='border border-gray-300 p-2 rounded-md w-full'/>
                    </label>
                </div>
                <div className='flex gap-4'>
                    <label htmlFor="" className='relative flex items-center'>
                        <input type="text" placeholder='Position' className='border border-gray-300 p-2 rounded-md w-full'/>
                    </label>
                    <label htmlFor="" className='relative flex items-center'>
                        <input type="text" placeholder='Birth Date' className='border border-gray-300 p-2 rounded-md w-full'/>
                    </label>
                </div>
                <button type='submit' className='bg-green-500 text-white p-2 rounded-md w-full cursor-pointer text-xs font-bold'>Update Profile</button>
            </form>
        </div>
    </div>
  )
}

export default page