import React from "react";
import Container from "./Container";
import Button from "./Button";
import Image from "./Image";
import { Link } from "react-router";
import { FaCartShopping } from "react-icons/fa6";

const NavBar = () => {
  return (
    <header className="p-6 ">
      <nav className="flex items-center justify-between ">
        <div className="">
          <Link to={"/"}>
          <Image imgSrc={"/src/assets/navLogo.png"} imgAlt={"INDUSTRIAL"} />
          </Link>
        </div>
        <div className="">
          <ul className="flex gap-10">
            <li className="font-man font-bold text-[15px] text-[#161C2D] leading-[26px] -tracking-[0.1px] ">
              <Link to="/">Home</Link>
            </li>
            <li className="font-man font-bold text-[15px] text-[#161C2D] leading-[26px] -tracking-[0.1px] ">
              <Link to="/about-us">About Us</Link>
            </li>
            <li className="font-man font-bold text-[15px] text-[#161C2D] leading-[26px] -tracking-[0.1px] ">
              <Link to="/blog">Blog</Link>
            </li>
            <li className="font-man font-bold text-[15px] text-[#161C2D] leading-[26px] -tracking-[0.1px] ">
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div className="relative cursor-pointer ">
          <FaCartShopping className="text-[#2D2D2D]" size={"30"} />

          <div className="bg-[#68D585] w-5 h-5 rounded-full font-bold text-white text-xs flex justify-center items-center absolute -top-2 -right-2">2</div>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
