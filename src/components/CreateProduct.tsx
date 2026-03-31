import React from 'react'
import { X,ImageUp, IndianRupee } from "lucide-react"
const CreateProduct = ({setOpen}: {setOpen: (open: boolean) => void}) => {
  return (
    <div className='pb-10'>
        <div className='flex justify-between items-center'>
            <h1 className='text-2xl font-bold text-[#4AB44C] mt-4'>Create Product</h1>
            <X size={20} className='cursor-pointer' onClick={() => setOpen(false)}/> 
        </div>
        <div className='mt-4 w-1/2'>
            <form className='flex flex-col gap-6 p-4 text-sm bg-white rounded-lg shadow-sm border border-gray-100'>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="category">Category</label>
                    <select id="category" name="category" className='w-full border border-gray-400 rounded-md p-2'>
                        <option value="">Select Category</option>
                        <option value="coconut">Coconut</option>
                        <option value="palm">Palm</option>
                        <option value="rice">Rice</option>
                        <option value="spices">Spices</option>
                        <option value="oil seeds">Oil Seeds</option>
                        <option value="natural fibers">Natural Fibers</option>
                        <option value="pulses">Pulses</option>
                        <option value="nuts and dry fruits">Nuts and Dry Fruits</option>
                    </select>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="category">Variety</label>
                    <select id="category" name="category" className='w-full border border-gray-400 rounded-md p-2'>
                        <option value="">Select Variety</option>
                        <option value="coconut">Coconut</option>
                        <option value="palm">Palm</option>
                        <option value="rice">Rice</option>
                        <option value="spices">Spices</option>
                        <option value="oil seeds">Oil Seeds</option>
                        <option value="natural fibers">Natural Fibers</option>
                        <option value="pulses">Pulses</option>
                        <option value="nuts and dry fruits">Nuts and Dry Fruits</option>
                    </select>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="category">Product</label>
                    <select id="category" name="category" className='w-full border border-gray-400 rounded-md p-2'>
                        <option value="">Select Product</option>
                        <option value="coconut">Coconut</option>
                        <option value="palm">Palm</option>
                        <option value="rice">Rice</option>
                        <option value="spices">Spices</option>
                        <option value="oil seeds">Oil Seeds</option>
                        <option value="natural fibers">Natural Fibers</option>
                        <option value="pulses">Pulses</option>
                        <option value="nuts and dry fruits">Nuts and Dry Fruits</option>
                    </select>
                </div>
                <div className='flex flex-col gap-2'>
                    <label>Quanitity</label>
                    <select name="" id="" className='w-full border border-gray-400 rounded-md p-2'>
                        <option value="">Select Type</option>
                    </select>
                </div>
                <div className='flex flex-col gap-2'>
                    <label>Grade</label>
                    <select name="" id="" className='w-full border border-gray-400 rounded-md p-2'>
                        <option value="">Select Grade</option>
                    </select>
                </div>
                <div className='flex flex-col gap-2'>
                    <label>Payment Method</label>
                    <select name="" id="" className='w-full border border-gray-400 rounded-md p-2'>
                        <option value="">Select Method</option>
                    </select>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="">Image</label>
                    <div>
                        <ImageUp/>
                        <input type="image" className='hidden'/>
                    </div>
                </div>
                <div className='flex items-center'>
                    <input type="number" placeholder='Price' className='p-2 border border-gray-500 rounded-md'/>
                </div>
                <div className='flex gap-2'>
                    <button type="submit" className='bg-[#4AB44C] text-white px-8 py-2 rounded-md flex items-center gap-2 text-sm w-fit text-center uppercase tracking-widest font-semibold'>Create</button>
                    <button type="button" className='bg-gray-900 text-white px-8 py-2 rounded-md flex items-center gap-2 text-sm w-fit text-center uppercase tracking-widest font-semibold' onClick={() => setOpen(false)}>Cancel</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default CreateProduct