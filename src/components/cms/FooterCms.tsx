import { Image, X } from 'lucide-react'
import React from 'react'

const FooterCms = ({openCms}) => {
  return (
    <div>
        <div className='flex justify-between p-4'>
            <h2 className='text-gray-600'>Footer CMS</h2>
            <X className='cursor-pointer text-gray-700' onClick={()=>openCms(false)}/>
        </div>
        <div className=''>
            <form className='flex flex-col gap-5'>
                <input type="text" placeholder='Title' className='p-2 outline-none border-2 border-green-500'/>
                <input type="text" placeholder='Adderss line 1' className='p-2 outline-none border-2 border-green-500'/>
                <input type="text" placeholder='Address line 2' className='p-2 outline-none border-2 border-green-500'/>
                <input type="number" placeholder='Contact number' className='p-2 outline-none border-2 border-green-500'/>
                <button className='text-white bg-green-600 uppercase text-sm tracking-widest p-3 w-fit'>update</button>
            </form>
        </div>
    </div>
  )
}

export default FooterCms;