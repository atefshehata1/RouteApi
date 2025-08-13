import React from 'react'
import userImage from '../../src/assets/user-image.png'
export default function Comment({Comment}) {
  return (
       <div>
    <div className="flex">
        <img onError={(e)=> e.target.src = userImage } className=" rounded-full w-10 h-10 mr-3" src={Comment?.commentCreator?.photo}  />
        <div>    
            <h3 className="text-md font-semibold ">{Comment?.commentCreator?.name}</h3>
            <p className="text-xs text-gray-500">{Comment?.createdAt}</p>
        </div>
        </div>
        <p className='ps-12 pt-2'>{Comment?.content}</p>
    </div>
  )
}
