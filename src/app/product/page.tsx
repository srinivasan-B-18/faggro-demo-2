"use client";
import Image, { StaticImageData } from 'next/image'
import React from 'react'
import img from "@/assets/KaruppuKavuniPaddy.jpg"
import img3 from "@/assets/KudaiVazhaiPaddy.jpg"
import img4 from "@/assets/iceapple.png"
import { IndianRupee } from "lucide-react"
const Product = () => {

    const [image, setImage] = React.useState(img);

    const handleImageClick = (image: StaticImageData) => {
        setImage(image);
    }

  return (
    <div className='flex flex-col gap-4 p-4'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='w-full flex flex-col gap-4'>
                <div className='border border-gray-200 rounded-lg'>
                    <Image src={image} alt="Product" className='w-full mx-auto object-cover rounded-lg' width={400} height={400}/>
                </div>
                <div className='flex gap-2'>
                    <div className='border border-gray-200 rounded-lg'>
                        <Image src={img} onClick={() => handleImageClick(img)} alt="Product" className='w-full mx-auto object-cover rounded-lg' width={60} height={60}/>
                    </div>
                    <div className='border border-gray-200 rounded-lg'>
                        <Image src={img3} onClick={() => handleImageClick(img3)} alt="Product" className='w-full mx-auto object-cover rounded-lg' width={60} height={60}/>
                    </div>
                    <div className='border border-gray-200 rounded-lg'>
                        <Image src={img4} onClick={() => handleImageClick(img4)} alt="Product" className='w-full mx-auto object-cover rounded-lg' width={60} height={60}/>
                    </div>
                </div>
            </div>
            <div className='w-full p-4 flex flex-col gap-2'>
                <h2 className='text-xl md:text-2xl font-bold text-gray-700'>karuppu kavuni paddy</h2>
                <h3 className='capitalize text-sm text-gray-500'>chennai tamilnadu</h3>
                <h4 className='capitalize text-xs text-gray-500'>posted on jan 1 2023</h4>
                <div className='flex flex-col gap-3 text-sm capitalize'>
                    <h1 className='p-2 bg-gray-50 text-sm uppercase tracking-widest'>details</h1>
                    <p className='flex justify-between'>variety <span className='text-gray-500'>paddy</span></p>
                    <p className='flex justify-between'>quantity <span className='text-gray-500'>500 kg</span></p>
                    <p className='flex justify-between'>grade <span className='text-gray-500'>1- grade</span></p>
                    <p className='flex justify-between'>payment mode <span className='text-gray-500'>online</span></p>
                    <p className='flex justify-between'>Price / kg <span className='text-gray-500'>39/kgs</span></p>
                    <p className='flex justify-between p-2 border-t border-gray-200'>total <span className='flex text-green-600 items-center'><IndianRupee size={17}/>1000</span></p>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                        <button className='p-2 px-6 bg-red-700 text-white'>Mark Expire</button>
                        <button className='p-2 px-6 bg-green-600 text-white'>Edit</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Product