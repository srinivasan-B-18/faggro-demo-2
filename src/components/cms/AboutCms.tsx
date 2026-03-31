import { Image, X } from 'lucide-react'
import React from 'react'

const AboutCms = ({openCms}) => {
  return (
    <div>
        <div className='flex justify-between p-4'>
            <h2 className='text-gray-600'>About CMS</h2>
            <X className='cursor-pointer text-gray-700' onClick={()=>openCms(false)}/>
        </div>
        <div className=''>
            <form className='flex flex-col gap-5'>
                <label htmlFor="" className='flex items-center mx-auto p-10 border-dashed border-2'>
                    <Image/>
                </label>
                <input type="text" placeholder='Title' className='p-2 outline-none border-2 border-green-500'/>
                <input type="text" placeholder='SubTitle' className='p-2 outline-none border-2 border-green-500'/>
                <textarea name="" id="" placeholder='Content' rows={6} className='p-2 w-full h-full outline-none border-2 border-green-500'></textarea>
                <button className='text-white bg-green-600 uppercase text-sm tracking-widest p-3 w-fit'>update</button>
            </form>
        </div>
    </div>
  )
}

export default AboutCms;