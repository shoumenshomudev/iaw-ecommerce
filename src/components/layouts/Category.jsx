import React from "react";

import Container from "../common/Container";
import Image from "../common/Image";
import Sofa from "../../assets/Sofa.png"
import Bitmap from "../../assets/Bitmap.png"
import Table from "../../assets/table.png"
import cr from "../../assets/cr.png"
import lamp from "../../assets/lamp.png"
import gach from "../../assets/gach.png"

const Category = () => {

    
  return (
    <section className="mb-50 ">
      <Container>
        <div className="flex flex-row gap-7.5 absolute -bottom-180 z-10">
          <div className="flex flex-col gap-7.5">
            <div className="pt-8.25 pb-13 bg-[#F4F7FA] w-87.5 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Living Room</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">23 Items</p>
              </div>
              <Image className="m-auto" imgSrc={Sofa} imgAlt={"Sofa"}/>
            </div>
            <div className="pt-8.25 pb-13 bg-[#F4F7FA] w-87.5 h-88.75 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Kitchen</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">11 Items</p>
              </div>
              <Image className="m-auto" imgSrc={Bitmap} imgAlt={"Sofa"}/>
            </div>
          </div>
          <div className="flex flex-col gap-7.5">
            <div className="pt-8.25 pb-13 bg-[#F4F7FA] w-87.5 h-77.75 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Dining Room</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">36 Items</p>
              </div>
              <Image className="m-auto" imgSrc={Table} imgAlt={"Sofa"}/>
            </div>
            <div className="pt-8.25 pb-13 bg-[#F4F7FA] w-87.5 h-110.75 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Office</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">09 Items</p>
              </div>
              <Image className="m-auto" imgSrc={cr} imgAlt={"Sofa"}/>
            </div>
          </div>
          <div className="flex flex-col gap-7.5">
            <div className="pt-8.25 pb-13 bg-[#F4F7FA] w-87.5 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Bed Room</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">17 Items</p>
              </div>
              <Image className="m-auto" imgSrc={lamp} imgAlt={"Sofa"}/>
            </div>
            <div className="pt-8.25 pb-11 bg-[#F4F7FA] w-87.5 h-88.25 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Outdoor</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">45 Items</p>
              </div>
              <Image className="m-auto" imgSrc={gach} imgAlt={"Sofa"}/>
            </div>
          </div>
        </div>
      </Container>
    </section>

  );
};

export default Category;
