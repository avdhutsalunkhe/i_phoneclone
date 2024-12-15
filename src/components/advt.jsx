import React from 'react'
import Hero from './Hero'

const advt = () => {
  return (
   <div> <div className='flex justify-center items-center'>
      <div className=' mb-3 sm:p-4 m-2 sm:m-4 bg-gray-900 rounded-lg sm:rounded-xl max-w-7xl' style={{display: 'block', marginBlockStart: '1em', marginBlockEnd: '1em', marginInlineStart: '0px', marginInlineEnd: '0px', unicodeBidi: 'isolate'}}>
        <p className='text-sm sm:text-base md:text-lg font'>
          Get iPhone 16 Pro from just ₹9575.00/mo. for 12 mo. with instant cashback◊ and No Cost EMI.
          <a href="#" className='underline text-blue'>Buy</a>
        </p>
      </div>
    </div>
	<div>
		< Hero/>
	</div>
	</div>
  )
}

export default advt