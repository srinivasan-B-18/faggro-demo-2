import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'

const LocationNav = () => {

    const path = usePathname();
    const pathArray = path.split("/");
    const pathName = pathArray[pathArray.length - 1];

  return (
    <div>
        <ul className='flex items-center gap-2 mb-5'>
            <Link href={'/'} className='capitalize text-xs'>Home</Link>
            {pathArray.length > 2 && <><p className='text-xs'>/</p>
            <Link href={`/${pathArray[pathArray.length - 2]}`} className='capitalize text-xs'>{pathArray[pathArray.length - 2]}</Link></>}
            <p className='text-xs'>/</p>
            <Link href={path} className='capitalize text-xs'>{pathName}</Link>
        </ul>
    </div>
  )
}

export default LocationNav