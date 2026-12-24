import React from "react";
import Container from "../common/Container";
import Product from "../common/Product";
import Chair from "../../assets/chair.png";
import jhuri from "../../assets/jhuri.png";
import { Link } from "react-router";

const Products = () => {
  return (
    <section className="my-50">
      <Container>
        <h2 className="text-center font-man font-bold text-[32px] leading-11 tracking-[-1.2px] text-primary mb-14.5">
          Explore All Products
        </h2>
        <div className="flex flex-wrap gap-y-18.5 gap-x-7.5">
          <Product
            img={Chair}
            price={"$899"}
            discountPrice={"$1350"}
            productName={"Safavieh Couture"}
          />
          <Product img={jhuri} price={"$34"} productName={"Fair Trade Ghana"} />
          <Product
            img={Chair}
            price={"$899"}
            discountPrice={"$1350"}
            productName={"Safavieh Couture"}
          />
          <Product
            img={Chair}
            price={"$899"}
            discountPrice={"$1350"}
            productName={"Safavieh Couture"}
          />
          <Product
            img={Chair}
            price={"$899"}
            discountPrice={"$1350"}
            productName={"Safavieh Couture"}
          />
          <Product
            img={Chair}
            price={"$899"}
            discountPrice={"$1350"}
            productName={"Safavieh Couture"}
          />
          <Product
            img={Chair}
            price={"$899"}
            discountPrice={"$1350"}
            productName={"Safavieh Couture"}
          />
          <Product
            img={Chair}
            price={"$899"}
            discountPrice={"$1350"}
            productName={"Safavieh Couture"}
          />
        </div>

        <Link to={"/all-products"}>
        <h2 className="mt-[88px] cursor-pointer text-center font-man font-bold text-[17px] leading-8 tracking-[-0.6px] text-primary">Check all products</h2></Link>
      </Container>
    </section>
  );
};

export default Products;
