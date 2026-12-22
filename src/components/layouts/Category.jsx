import React from "react";

import Container from "../common/Container";
import Image from "../common/Image";

const Category = () => {

     // Category Data
//   const categories = [
//     [
//       {
//         id: 1,
//         title: "Living Room",
//         items: "23 Items",
//         image: "/src/assets/Sofa.png",
//         cardClass: "pt-8.25 pb-13 w-87.5",
//       },
//       {
//         id: 2,
//         title: "shfuehdf",
//         items: "11 Items",
//         image: "/src/assets/Bitmap.png",
//         cardClass: "pt-8.25 pb-13 w-87.5 h-88.75",
//       },
//     ],

//     [
//       {
//         id: 3,
//         title: "Dining Room",
//         items: "36 Items",
//         image: "/src/assets/table.png",
//         cardClass: "pt-8.25 pb-13 w-87.5 h-77.75",
//       },
//       {
//         id: 4,
//         title: "Office",
//         items: "09 Items",
//         image: "/src/assets/cr.png",
//         cardClass: "pt-8.25 pb-13 w-87.5 h-110.75",
//       },
//     ],

//     [
//       {
//         id: 5,
//         title: "Bed Room",
//         items: "17 Items",
//         image: "/src/assets/lamp.png",
//         cardClass: "pt-8.25 pb-13 w-87.5",
//       },
//       {
//         id: 6,
//         title: "Outdoor",
//         items: "45 Items",
//         image: "/src/assets/gach.png",
//         cardClass: "pt-8.25 pb-11 w-87.5 h-88.25",
//       },
//     ],
//   ];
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
              <Image className="m-auto" imgSrc={"/src/assets/Sofa.png"} imgAlt={"Sofa"}/>
            </div>
            <div className="pt-8.25 pb-13 bg-[#F4F7FA] w-87.5 h-88.75 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Kitchen</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">11 Items</p>
              </div>
              <Image className="m-auto" imgSrc={"/src/assets/Bitmap.png"} imgAlt={"Sofa"}/>
            </div>
          </div>
          <div className="flex flex-col gap-7.5">
            <div className="pt-8.25 pb-13 bg-[#F4F7FA] w-87.5 h-77.75 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Dining Room</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">36 Items</p>
              </div>
              <Image className="m-auto" imgSrc={"/src/assets/table.png"} imgAlt={"Sofa"}/>
            </div>
            <div className="pt-8.25 pb-13 bg-[#F4F7FA] w-87.5 h-110.75 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Office</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">09 Items</p>
              </div>
              <Image className="m-auto" imgSrc={"/src/assets/cr.png"} imgAlt={"Sofa"}/>
            </div>
          </div>
          <div className="flex flex-col gap-7.5">
            <div className="pt-8.25 pb-13 bg-[#F4F7FA] w-87.5 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Bed Room</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">17 Items</p>
              </div>
              <Image className="m-auto" imgSrc={"/src/assets/lamp.png"} imgAlt={"Sofa"}/>
            </div>
            <div className="pt-8.25 pb-11 bg-[#F4F7FA] w-87.5 h-88.25 rounded-lg">
              <div className="ml-10.75 mb-12">
                <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">Outdoor</h3>
                <p  className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">45 Items</p>
              </div>
              <Image className="m-auto" imgSrc={"/src/assets/gach.png"} imgAlt={"Sofa"}/>
            </div>
          </div>
        </div>
      </Container>
    </section>
//    <section className="mb-50">
//       <Container>

//         <div className="flex flex-row gap-7.5 absolute -bottom-180">

//           {categories.map((column, index) => (
//             <div key={index} className="flex flex-col gap-7.5">

//               {column.map((category) => (
//                 <div
//                   key={category.id}
//                   className={`${category.cardClass} bg-[#F4F7FA] rounded-lg`}
//                 >

//                   <div className="ml-10.75 mb-12">
//                     <h3 className="font-man font-bold text-[24px] leading-8.5 tracking-[-0.5px] text-[#161C2D]">
//                       {category.title}
//                     </h3>

//                     <p className="font-man font-normal text-[17px] leading-7.25 tracking-[-0.2px] text-[#161C2D]">
//                       {category.items}
//                     </p>
//                   </div>

//                   <Image
//                     className="m-auto"
//                     imgSrc={category.image}
//                     imgAlt={category.title}
//                   />

//                 </div>
//               ))}

//             </div>
//           ))}

//         </div>

//       </Container>
//     </section>
  );
};

export default Category;
