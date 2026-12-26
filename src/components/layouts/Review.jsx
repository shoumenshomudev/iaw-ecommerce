import React from "react";
import Container from "../common/Container";
import { BiSolidQuoteLeft } from "react-icons/bi";
import { IoStar } from "react-icons/io5";
import Image from "../common/Image";
import Women from "../../assets/women.png"

const Review = () => {
  return (
    <section className="bg-[#161C2D] pt-35 pb-37 rounded-[10px] mx-3.75 my-[17px]">
      <Container>
        <div className="flex gap-[180px] items-center">
          <div className="">
            <BiSolidQuoteLeft className="text-[#68D585] text-[35px]" />
            <div className="flex gap-1.25 my-[50px]">
              <IoStar className="text-[#FCAD38] text-[21px]" />
              <IoStar className="text-[#FCAD38] text-[21px]" />
              <IoStar className="text-[#FCAD38] text-[21px]" />
              <IoStar className="text-[#FCAD38] text-[21px]" />
              <IoStar className="text-[#FCAD38] text-[21px]" />
            </div>
            <p className="font-man font-normal text-[24px] leading-[34px] tracking-[-0.5px] text-secendary w-[540px] ">
              “OMG! I cannot believe that I have got a brand new room after
              getting your services. It was super easy to order and get
              started.”
            </p>
          </div>
          <div className="relative">
            <div className="w-[248px] h-[330px] bg-[#202636] rounded-[10px] "></div>
            <Image className="w-[463px] absolute top-[-25px] left-[25px] z-10" imgSrc={Women}/>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Review;
