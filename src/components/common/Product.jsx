import React from 'react'
import Image from './Image'
import chair from "../../assets/chair.png"

import { FaStar } from "react-icons/fa";

const Product = ({img,price,discountPrice,productName}) => {
  return (
    <div className=' w-63.75 cursor-pointer group'>
      <div className="pt-17 px-11.25 pb-8.75 bg-[#F4F7FA] rounded-[10px] ">
        <Image imgSrc={img}/>
        <div className="bg-[#473BF0] px-6.25 py-3.75 rounded-[10px] opacity-0 group-hover:opacity-100 transition-all duration-300">
            <p className='font-man font-bold text-[17px] tracking-[-0.5px] text-secendary'><span className='mr-2'>+</span>Add to Cart</p>
        </div>
      </div>
      <div className="mt-6">
        <div className="flex gap-3 justify-center mb-2">
            <p className='font-man font-bold text-[17px] leading-7.25 tracking-[-0.2px] text-[#68D585]'>{price}</p>
        <p className='font-man font-normal text-[15px] leading-6.5 tracking-[-0.2px] text-[#161C2D] line-through'>{discountPrice}</p>
        </div>
        <h2 className='text-center font-man font-bold text-[21px] leading-8 tracking-[-0.5px] text-[#161C2D]'>{productName}</h2>
        <div className="flex gap-1 justify-center mt-3.75">
            <FaStar className='text-[#FCAD38]' size={25} />
            <FaStar className='text-[#FCAD38]' size={25} />
            <FaStar className='text-[#FCAD38]' size={25} />
            <FaStar className='text-[#FCAD38]' size={25} />
            <FaStar className='text-[#FCAD38]' size={25} />
            
        </div>
      </div>
    </div>
  )
}

export default Product
