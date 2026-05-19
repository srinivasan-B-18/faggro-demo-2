'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import img from "@/assets/farm-bg.jpg"
import { Edit, Trash } from 'lucide-react'
import HomeCms from '@/components/cms/HomeCms'
const page = () => {

    const [openCmsModel,setOpenCmsModel] = useState(false);

  return (
    <div className='relative h-screen p-4 md:p-10'>
        <div>
            <button onClick={()=>setOpenCmsModel(!openCmsModel)} className='p-2 px-6 rounded-md bg-green-600 uppercase text-white text-sm tracking-wider'>add home cms</button>
        </div>
        <div className='grid grid-cols-1 p-4 md:p-10'>
            <div className='p-4 rounded-md shadow-xl flex flex-col md:flex-row gap-8'>
                <div className='w-full md:w-1/2'>
                    <Image src={img} width={200} height={200} alt='img' className='w-full h-full'/>
                </div>
                <div className='flex flex-col gap-3 w-full md:w-1/2'>
                    <h1 className='text-xl'>why us?</h1>
                    <p className='text-xs md:text-sm text-justify'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iste veritatis facilis, commodi id libero itaque corporis ut aliquid illo repellat recusandae assumenda, explicabo modi, sint sed ad blanditiis deserunt dolores?</p>
                    <div className='flex gap-6'>
                        <Edit onClick={()=>setOpenCmsModel(!openCmsModel)} size={16} className='text-green-600'/>
                        <Trash size={16} className='text-red-700'/>
                    </div>
                </div>
            </div>
        </div>
        {
            openCmsModel ?
            <div className='absolute top-0 inset-0 p-4 bg-white shadow-md'>
                <HomeCms openCms={setOpenCmsModel}/>
            </div> : <></>
        }
    </div>
  )
}

export default page