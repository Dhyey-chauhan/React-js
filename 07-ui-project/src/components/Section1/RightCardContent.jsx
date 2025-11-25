import React from 'react'
import {MoveRight} from 'lucide-react';


const RightCardContent = (props) => {
  return (
    <div>
       <div className='h-full w-full absolute  top-0 left-0 p-8 flex flex-col  justify-between'>
                  <h2 className='bg-white rounded-full h-12 w-12 flex justify-center items-center text-xl font-semibold '>{props.id+1}</h2>
                  <div>
                      <p className='text-xl leading-relaxed text-white mb-14'>Prime customers, <br/>that have access <br/>to bank credit <br />and are satisfied <br />with the current <br />prodect </p>
                      <div className='flex justify-between'>
                          <button  className='bg-blue-500 text-white font-medium px-8 py-2 rounded-full '>{props.tag}</button>
                          <button  className='bg-blue-500 text-white font-medium px-4 py-2 rounded-full '><MoveRight size={20} strokeWidth={2.0} />
                          </button>
                      </div>
                  </div>
              </div>
    </div>
  )
}

export default RightCardContent
