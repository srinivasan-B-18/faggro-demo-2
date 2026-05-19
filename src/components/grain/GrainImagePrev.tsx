import Image from 'next/image'
import React from 'react'
import greenpeas from "@/assets/greenpeas1.png"
import { Trash2 } from 'lucide-react'
import { useAppContext } from '@/context/AppContext'


const GrainImagePrev = () => {
      const { t } = useAppContext();
  return (
    <div className='flex flex-col gap-4 border-2 border-gray-200 p-4 rounded-lg'>
        <div>
            <h1 className='text-sm font-semibold text-[#4AB44C]'>{t.previousGrainImages}</h1>
        </div>
        <div className='w-full h-[200px] relative'>
            <Image src={greenpeas} alt="" fill className='object-cover rounded-xl'/>
        </div>
        <div className='flex flex-col gap-2 mt-5'>
            <button className='flex items-center gap-2 text-xs font-medium text-gray-600 bg-gray-100 px-2 py-2 rounded-lg w-fit'>
                <Trash2 className='w-4 h-4 text-red-500'/>
                <span>{t.removeImage}</span>
            </button>
        </div>
    </div>
  )
}

export default GrainImagePrev