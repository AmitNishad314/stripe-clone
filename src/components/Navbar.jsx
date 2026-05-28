import React from 'react'
import { ChevronRight} from 'lucide-react';
import { ChevronDown} from 'lucide-react';


const Navbar = () => {
  return (
    <div className='  h-[25px] flex  m-5 p-2  justify-between items-center px-5 py-8 shadow'>
     <div className='flex flex-row '>
     
        <h3 className='text-3xl font-bold mr-3 text-[#0a2540]'>Stripe</h3>

        <h6 className='text-sm p-3 flex'>Products <ChevronDown size={20}/></h6>
        <h6 className='text-sm p-3 flex'>Solutions <ChevronDown size={20}/></h6>
        <h6 className='text-sm p-3 flex'>Developers <ChevronDown size={20} /></h6>
        <h6 className='text-sm p-3 flex'>Resources <ChevronDown size={20}/></h6>
        <h6 className='text-sm p-3 flex'>Pricing <ChevronDown size={20}/></h6>
     </div>
      <div className=' p-5 m-3 flex  gap-5 '>
        <button className='text-sm bg-gray-500 font-semibold p-2 rounded'>sign in</button>
        <button className='text-sm  bg-blue-700 font-semibold p-2 rounded flex text-white'>Contact Sales <ChevronRight size={20}/></button>
      </div>
    </div>
  )
}

export default Navbar
