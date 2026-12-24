import React from 'react'
import Container from '../common/Container'
import Image from '../common/Image'
import addimg from "../../assets/addImg.png"
import addchairimg from "../../assets/addchair.png"

const Add = () => {
  return (
    <section className='bg-[#473BF0] pt-[140px] pb-[148px] rounded-[10px] mx-[15px]'>
      <Container>

        <div className="flex">
            <div className="w-[50%] relative">
                <Image className="" imgSrc={addimg}/>
                <Image className="absolute top-[29%] left-[50%]" imgSrc={addchairimg}/>
            </div>
            <div className=""></div>
        </div>

      </Container>
    </section>
  )
}

export default Add
