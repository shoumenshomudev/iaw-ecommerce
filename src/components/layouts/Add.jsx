import React from "react";
import Container from "../common/Container";
import Image from "../common/Image";
import addimg from "../../assets/addImg.png";
import addchairimg from "../../assets/addchair.png";
import Button from "../common/Button";
import { FaArrowRight } from "react-icons/fa6";

const Add = () => {
  return (
    <section className="bg-[#473BF0] pt-35 pb-37 rounded-[10px] mx-3.75 ">
      <Container>
        <div className="flex gap-[219px] items-center">
          <div className="w-[50%] relative">
            <Image className="" imgSrc={addimg} />
            <Image
              className="absolute top-[29%] left-[50%]"
              imgSrc={addchairimg}
            />
          </div>
          <div className="">
            <h2 className="font-man font-bold text-[36px] leading-12 tracking-[-1.2px] text-secendary w-102.5 mb-5.25">
              Track your progress with our advanced site.
            </h2>
            <p className="font-man font-normal text-[19px] leading-8 tracking-[-0.2px] text-secendary w-102.5 mb-[21px] opacity-50">
              We share common trends and strategies for improving your rental
              income and making sure you stay in high demand.
            </p>
            <div className="flex items-center gap-5">
              <Button className="font-man font-bold text-[17px] leading-8 tracking-[-0.6px] text-secendary" btnText={"Start shopping"} />
              <FaArrowRight className="text-secendary" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Add;
