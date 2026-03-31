import { products } from '@/assets/data'
import { FilterIcon, IndianRupee, Search } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div className=''>
        <div className='flex justify-between items-center flex-wrap gap-2'>
            <div className='flex items-center bg-gray-100 w-fit p-3 px-5 rounded-md text-sm'>
                <input type="text" className='w-full outline-none' placeholder='search'/>
                <Search size={15}/>
            </div>
            <div className='flex items-center justify-between p-2 pr-4 border border-gray-400'>
                <FilterIcon size={16} className='text-green-600'/>
                <div className='text-sm ml-1'>
                    <select name="" id="" className='outline-none capitalize text-gray-800'>
                        <option value="">sort by date</option>
                        <option value="">sort by date</option>
                        <option value="">sort by date</option>
                        <option value="">sort by date</option>
                        <option value="">sort by date</option>
                    </select>
                </div>
            </div>
        </div>
        <div className='mt-10'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {
                    products.map((data,i)=>{
                        return(
                            <Link href={'/product'}  key={i} className='grid grid-cols-1 md:grid-cols-3 justify-between gap-2 p-2 shadow-md rounded-lg'>
                                <div className='relative'>
                                    <Image src={data.image} alt={data.name} width={200} height={200} className='rounded-md w-full'/>
                                    <p className='p-1 px-3 absolute top-2 left-2 rounded-full bg-green-500 text-white text-xs uppercase tracking-widest'>verified</p>
                                </div>
                                <div className='flex flex-col gap-1'>
                                    <h1 className='text-gray-700'>{data.name}</h1>
                                    <p className='text-xs capitalize text-gray-400'>chennai,tamilnadu</p>
                                    <p className='text-xs capitalize'>2 tons</p>
                                </div>
                                <div className='flex flex-row md:flex-col  md:items-end text-xs gap-2'>
                                    <p className='capitalize text-gray-500'>sep 10 2023</p>
                                    <p className='flex items-center text-green-500'><IndianRupee size={15}/> 2000/ tons</p>
                                </div>
                            </Link>
                        )
                    })
                }
            </div>
        </div>
    </div>
  )
}

export default page