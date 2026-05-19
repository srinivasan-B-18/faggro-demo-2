"use client"
import { products } from '@/assets/data'
import { Edit2, IndianRupee, Trash } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useAppContext } from '@/context/AppContext'
import EditUserDetails from '@/components/EditUserDetails'
import { useState } from 'react'
import LocationNav from '@/common/LocationNav'

const page = () => {

    const {userDetails} = useAppContext();

    const [edit,setEdit] = useState(false);

  return (        
    <div className='relative p-4'>
        <LocationNav/>
        <div className='grid grid-cols-1 md:grid-cols-2'>
            <div className='p-3 shadow-md rounded-md flex flex-col md:flex-row gap-4'>
                <div className='w-full md:w-1/2'>
                    <Image src={'/virat.webp'} alt='virat' width={100} height={100} className='rounded-full w-[100px] h-[100px] object-cover border-4 border-gray-900 mx-auto'/>
                </div>
                <div className='w-full text-sm flex flex-col gap-2'>
                    <h1 className='flex justify-between'>Id <span className='text-gray-500'>{userDetails?._id}</span></h1>
                    <h1 className='flex justify-between'>Name <span className='text-gray-500'>{userDetails?.name}</span></h1>
                    <p className='flex justify-between'>Email <span className='text-gray-500'>{userDetails?.email}</span></p>
                    <p className='flex justify-between'>Total Listing <span>4</span></p>
                    <div className='flex justify-between gap-6'>
                        <div className='p-2 rounded-full bg-green-100'>
                            <Edit2 onClick={()=>setEdit(!edit)} className='text-green-800' size={16}/>
                        </div>
                        <div className='p-2 rounded-full bg-red-100'>
                            <Trash className='text-red-500' size={16}/>
                        </div>
                    </div>
                </div>
            </div>
            {/*  */}
        </div>
        <div className='p-4 shadow-md mt-10'>
            <h1 className='text-green-600 uppercase text-xl'>customer listing</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-5'>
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
        {edit && <div className="absolute inset-0 h-full w-full bg-white">
        <EditUserDetails setEdit={setEdit}/>
      </div>}
    </div>
  )
}

export default page