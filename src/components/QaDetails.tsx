import { X } from 'lucide-react'
import React from 'react'

const QaDetails = ({showQa}) => {
  return (
    <div className='p-10 rounded-md'>
        <div className='flex gap-70 items-center uppercase'>
            <h1 className='text-xl'>Qa Details</h1>
            <X onClick={()=>showQa(false)} size={20}/>
        </div>

        <div>
            <form className='flex flex-col gap-5 py-10 w-1/2'>
                <select name="" id="" className='outline-none p-2 border-2 border-gray-500 text-sm capitalize'>
                    <option value="">select designation</option>
                </select>
                <label htmlFor="">
                    <input type="text" placeholder='Name' className='outline-none p-2 border-2 border-gray-500 text-sm capitalize w-full'/>
                </label>
                <label htmlFor="">
                    <input type="email" placeholder='Email' className='outline-none p-2 border-2 border-gray-500 text-sm capitalize w-full'/>
                </label>
                <label htmlFor="">
                    <input type="password" placeholder='Password' className='outline-none p-2 border-2 border-gray-500 text-sm capitalize w-full'/>
                </label>
                <label htmlFor="">
                    <input type="text" placeholder='Employee id' className='outline-none p-2 border-2 border-gray-500 text-sm capitalize w-full'/>
                </label>
                <label htmlFor="">
                    <input type="text" placeholder='Vendor Id' className='outline-none p-2 border-2 border-gray-500 text-sm capitalize w-full'/>
                </label>
                <label htmlFor="">
                    <input type="text" placeholder='Designation' className='outline-none p-2 border-2 border-gray-500 text-sm capitalize w-full'/>
                </label>
                <label htmlFor="">
                    <input type="text" placeholder='Region' className='outline-none p-2 border-2 border-gray-500 text-sm capitalize w-full'/>
                </label>
                <button className='outline-none p-2 bg-green-600 text-white text-sm capitalize w-full'>
                    add
                </button>
            </form>
        </div>
    </div>
  )
}

export default QaDetails