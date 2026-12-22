import React from "react";

const Banner = () => {
  return (
    <section className="bg-[url(././assets/bannerbg.png)] bg-cover bg-no-repeat bg-center pt-[251px] pb-[417px] mx-[15px] rounded-[5px] relative z-0">
      <div className="text-center">
        <p className="font-man font-bold text-[13px] text-white tracking-[1.63px] mb-[39px]">Minimal Interior Design</p>
        <h1 className="w-146.25 m-auto font-man font-bold text-[60px] text-white leading-[65px] -tracking-[2px]">We minimize your waste in every step of the process.</h1>
      </div>
    </section>
  );
};

export default Banner;
