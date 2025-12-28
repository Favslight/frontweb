/* eslint-disable @next/next/no-img-element */
import Hero from "./components/Hero";
import Carousel from "./components/Carousel";
import FeaturedVendors from "./components/FeaturedVendors";

export default function Home() {
  return (
    <div className="">
      <Hero />
      <div className="relative">
        <img
          src="/ellipse.svg"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          alt=""
        />
        <Carousel />
        <FeaturedVendors />
      </div>
    </div>
  );
}
