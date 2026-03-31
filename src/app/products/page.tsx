"use client"
import React from 'react'
import {Plus, Edit, Trash, Package, IndianRupee} from 'lucide-react'
import Image from 'next/image'
import { products } from '@/assets/data'
import CreateProduct from '@/components/CreateProduct'
import EditProduct from '@/components/EditProduct'
import Link from 'next/link'
const page = () => {

    const [open, setOpen] = React.useState<boolean>(false)
    const [editOpen, setEditOpen] = React.useState<boolean>(false)
    
  return (
    <div className='p-4 relative'>
        <h1 className='text-2xl font-bold text-[#4AB44C]'>Products</h1>
        <div className='mt-4 flex flex-col md:flex-row justify-between items-center'>
            <div className='bg-white p-4 rounded-lg w-full md:w-1/4 shadow-sm border border-gray-100'>
                <h2 className='text-lg font-medium'>Total Products</h2>
                <p className='text-2xl font-bold'>10</p>
            </div>
            <div className='mt-4 md:mt-0 flex flex-col gap-3'>
               <Link href={'/orders'} className='bg-[#4AB44C] text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm'><Package/>view orders</Link>
                <button onClick={() => setOpen(true)} className='bg-[#4AB44C] text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm'><Plus size={20}/>Add Product</button>
            </div>
        </div>
        <div className={`absolute z-10 inset-0 h-full bg-white p-4 ${open ? 'block' : 'hidden'}`}>
            <CreateProduct setOpen={setOpen}/>
        </div>
        <div className={`absolute inset-0 h-full bg-white p-4 ${editOpen ? 'block' : 'hidden'}`}>
            <EditProduct setEditOpen={setEditOpen}/>
        </div>
        <div className='mt-8'>
          <h1 className='text-sm md:text-2xl font-bold text-[#4AB44C] mt-4'>Products</h1>
          <div className='grid grid-cols-2 gap-6 mt-5'>
                {
                    products.map((data,i)=>{
                        return(
                            <Link href={'/product'}  key={i} className='grid grid-cols-3 justify-between gap-2 p-2 shadow-md rounded-lg'>
                                <div className='relative'>
                                    <Image src={data.image} alt={data.name} width={200} height={200} className='rounded-md'/>
                                    <p className='p-1 px-3 absolute top-2 left-2 rounded-full bg-green-500 text-white text-xs uppercase tracking-widest'>verified</p>
                                </div>
                                <div className='flex flex-col gap-1'>
                                    <h1 className='text-gray-700'>{data.name}</h1>
                                    <p className='text-xs capitalize text-gray-400'>chennai,tamilnadu</p>
                                    <p className='text-xs capitalize'>2 tons</p>
                                </div>
                                <div className='flex flex-col items-end text-xs gap-2'>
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