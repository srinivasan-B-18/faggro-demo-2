import React from 'react'
import { GiWheat, GiBrokenBone, GiFallingLeaf, GiStonePile , GiGrassMushroom, GiSpottedBug } from 'react-icons/gi';

const GrainSummary = () => {

  return (
    <div className='border border-gray-200 rounded-xl p-4 bg-[#4AB44C] text-white'>
        <h1 className='text-sm font-semibold text-green-200 uppercase'>summary</h1>
        <div className='flex flex-col gap-2 mt-4'>
            <div className='flex items-center justify-between gap-10'>
                <div className='flex items-center'>
                    <div className='flex items-center justify-center'>
                        <h1 className='text-lg  font-bold'>92%</h1>
                    </div>
                </div>
                <div>
                    <h3 className='text-md font-medium capitalize mb-2'>grade</h3>
                    <p className='px-2 py-1 bg-green-200 text-green-700 rounded-sm font-semibold text-xs'>Good Quality</p>
                </div>
            </div>
            <div className='flex flex-col gap-3 mt-5'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        <GiWheat size={24} className='text-green-900'/>
                        <p className='text-xs'>Good Grains</p>
                    </div>
                    <h1 className='text-sm font-bold'>92%</h1>
                </div>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        <GiBrokenBone size={24} className='text-green-900'/>
                        <p className='text-xs'>Defective Grains</p>
                    </div>
                    <h1 className='text-sm font-bold'>2%</h1>
                </div>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        <GiFallingLeaf size={24} className='text-green-900'/>
                        <p className='text-xs'>Organic Foreign Matter</p>
                    </div>
                    <h1 className='text-sm font-bold'>3%</h1>
                </div>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        <GiStonePile size={24} className='text-green-900'/>
                        <p className='text-xs'>Inorganic Foreign Matter</p>
                    </div>
                    <h1 className='text-sm font-bold'>5%</h1>
                </div>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        <GiGrassMushroom size={24} className='text-green-900'/>
                        <p className='text-xs'>Fungus</p>
                    </div>
                    <h1 className='text-sm font-bold'>12%</h1>
                </div>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        <GiSpottedBug size={24} className='text-green-900'/>
                        <p className='text-xs'>Weevilled</p>
                    </div>
                    <h1 className='text-sm font-bold'>12%</h1>
                </div>
            </div>
        </div>
    </div>
  )
}

export default GrainSummary