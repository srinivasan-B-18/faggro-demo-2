'use client';
import LocationNav from '@/common/LocationNav';
import QaDetails from '@/components/QaDetails'
import { Edit, Eye, Trash } from 'lucide-react';
import Image from 'next/image';
import React, { useState } from 'react'

const page = () => {

    const [showQa,setShowQa] = useState(false);

    const qadetails = [
        {
            id:2,
            name:"srinivasan",
            designation:"qa manager",
            region:"india"
        },
        {
            id:2,
            name:"srinivasan",
           designation:"qa manager",
            region:"india"
        },
        {
            id:2,
            name:"srinivasan",
            designation:"qa manager",
            region:"india"
        },
        {
            id:2,
            name:"srinivasan",
           designation:"qa manager",
            region:"india"
        }
    ]

  return (
    <div className='relative p-4'>
        <LocationNav/>
        <div className='flex flex-col gap-5 w-fit'>
            <button onClick={()=>setShowQa(!showQa)} className='p-2 bg-green-600 text-white px-6 text-sm uppercase shadow-md rounded-md'>Add qa detaiils</button>
            {/* <button className='p-2 bg-green-600 text-white px-6 text-sm capitalize shadow-md rounded-md w-fit'>invoice</button> */}
        </div>
        <div>
            <div>
                <h1 className='text-xl uppercase my-7'>QA LISTING</h1>
                <div className='grid grid-cols-3 gap-8'>
                    <div className='p-3 rounded-xl flex gap-4 border border-gray-200 items-center shadow-md'>
                        <div>
                            <Image src={'/virat.webp'} alt='img' width={100} height={100} className='rounded-md w-25 h-25 object-cover'/>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <h1 className='text-sm uppercase font-semibold tracking-wider'>Viratkohli</h1>
                            <p className='text-sm capitalize text-gray-600'>qa manager</p>
                            <div className='flex gap-2'>
                                <div className='p-2 bg-green-200 text-green-600 rounded-xl'>
                                    <Edit size={15}/>
                                </div>
                                <div className='p-2 bg-red-200 text-red-600 rounded-xl'>
                                    <Trash size={15}/>
                                </div>
                                <div className='p-2 bg-blue-200 text-blue-600 rounded-xl'>
                                    <Eye size={15}/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        {
            showQa ? 
            <div className='absolute top-0 inset-0 bg-white h-screen'>
                <QaDetails showQa={setShowQa}/>
            </div> : <></>
        }
    </div>
  )
}

export default page