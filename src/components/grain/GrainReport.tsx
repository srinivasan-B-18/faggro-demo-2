import React from 'react'
import greenpeas from "@/assets/greenpeas1.png"
import Image from 'next/image'
import { TbSeedlingFilled } from "react-icons/tb";
import { Download } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

const GrainReport = () => {
  const  { t } = useAppContext()

  return (
    <div className='bg-white border border-gray-200 rounded-xl p-5 shadow-sm'>
         <div className='flex items-center gap-2 border-b border-gray-200 pb-3 mb-3'>
            <TbSeedlingFilled className='text-xl text-[#4AB44C]'/>
            <h1 className="text-sm font-semibold text-[#4AB44C]">{t.grainReport}</h1>
         </div>
         <div className='grid grid-cols-2 items-center justify-between gap-10'>
            <div className='flex flex-col gap-3 justify-between text-xs'>
                <h1 className='flex justify-between'>{t.grainSize} <span >60</span></h1>
                <h1 className='flex justify-between'>{t.moisture} <span >13.5%</span></h1>
                <h1 className='flex justify-between'>{t.protein} <span >10%</span></h1>
                <h1 className='flex justify-between'>{t.brokengrain} <span >2%</span></h1>
            </div>
            <div className='flex items-center justify-center'>
                <Image src={greenpeas} alt='greenpeas' className='rounded-xl h-32 w-32 object-cover'/>
            </div>
         </div> 
         <button className='flex items-center gap-2 justify-center w-full mt-4 py-2 text-xs bg-[#4AB44C] text-green-100 rounded-sm font-semibold'><Download size={16}/> {t.downloadReport}</button>
    </div>
  )
}

export default GrainReport