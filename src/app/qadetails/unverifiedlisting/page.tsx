import { products } from '@/assets/data'
import { IndianRupee } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
        <h1 className='text-2xl font-bold p-4'>Unverified Listing</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-5'>
            {
                products.map((data,i)=>{
                    return(
                        <Link href={'/product/unverified'}  key={i} className='grid grid-cols-1 md:grid-cols-3 justify-between gap-2 p-2 shadow-md rounded-lg'>
                            <div className=''>
                                <Image src={data.image} alt={data.name} width={200} height={200} className='rounded-md w-full'/>
                            </div>
                            <div className='flex flex-col gap-1'>
                                <h1 className='text-gray-700'>{data.name}</h1>
                                <p className='text-xs capitalize text-gray-400'>chennai,tamilnadu</p>
                                <p className='text-xs capitalize'>2 tons</p>
                            </div>
                            <div className='flex flex-col md:items-end text-xs gap-2'>
                                <p className='capitalize text-gray-500'>sep 10 2023</p>
                                <p className='flex items-center text-green-500'><IndianRupee size={15}/> 2000/ tons</p>
                            </div>
                        </Link>
                    )
                })
            }
        </div>
    </div>
  )
}

export default page