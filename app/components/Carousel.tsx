"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const slides = [
  { id: 1, image: "/slide1.png" },
  { id: 2, image: "/slide2.png" },
  { id: 3, image: "/slide3.png" },
  { id: 4, image: "/slide4.png" },
  { id: 5, image: "/slide5.png" },
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // Detect screen size
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 640);
      setIsTablet(width >= 640 && width < 1024);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const getSlidePosition = (index: number) => {
    const diff = index - currentIndex;
    const absDiff = Math.abs(diff);

    // Desktop: keep original implementation
    let cardWidth = 800;
    let overlap = 200;
    let scale = 1;
    let opacity = 1;
    let zIndex = 10;
    // let shadow = "";

    // Mobile and Tablet adjustments
    if (isMobile) {
      cardWidth = 280;
      overlap = 40;
    } else if (isTablet) {
      cardWidth = 500;
      overlap = 80;
    }

    const translateX = diff * (cardWidth - overlap);

    if (diff === 0) {
      // Active slide (center) - largest, sharp focus, clear shadow
      scale = 1;
      opacity = 1;
      zIndex = 20;
    //   shadow =
    //     "";
    } else if (absDiff === 1) {
      // Adjacent slides - slightly scaled, faded, subtle shadow
      if (isMobile) {
        scale = 0.75;
        opacity = 0.5;
      } else if (isTablet) {
        scale = 0.8;
        opacity = 0.6;
      } else {
        scale = 0.85;
        opacity = 0.7;
      }
      zIndex = 10;
    //   shadow = "";
    } else if (absDiff === 2) {
      // Two slides away
      if (isMobile) {
        scale = 0.6;
        opacity = 0.3;
      } else if (isTablet) {
        scale = 0.65;
        opacity = 0.4;
      } else {
        scale = 0.7;
        opacity = 0.5;
      }
      zIndex = 5;
    //   shadow = "";
    } else {
      // Further away
      if (isMobile) {
        scale = 0.5;
        opacity = 0.2;
      } else if (isTablet) {
        scale = 0.55;
        opacity = 0.25;
      } else {
        scale = 0.6;
        opacity = 0.3;
      }
      zIndex = 1;
    //   shadow = "";
    }

    return {
      transform: `translateX(${translateX}px) scale(${scale})`,
      opacity,
      zIndex,
      width: `${cardWidth}px`,
    //   boxShadow: shadow,
    };
  };

  return (
    <section className="relative w-full lg:py-16 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-linear-to-b from-white via-white to-[#e8f5e9]/30" />

      {/* Carousel Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 ">
        <div className="relative h-[250px] sm:h-[300px] md:h-[350px] lg:h-[450px] flex items-center justify-center py-4 lg:py-0">
          {/* Slides */}
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            {slides.map((slide, index) => {
              const position = getSlidePosition(index);
              return (
                <div
                  key={slide.id}
                  className="absolute transition-all duration-500 ease-in-out rounded-xl overflow-hidden"
                  style={position}
                >
                  <div
                    className="relative w-full"
                    style={{ paddingBottom: "133.33%" }}
                  >
                    <Image
                      src={slide.image}
                      alt={`Slide ${slide.id}`}
                      fill
                      className="object-contain"
                      priority={index === currentIndex}
                      //   sizes="(max-width: 640px) 280px, (max-width: 1024px) 500px, 800px"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-8 sm:mt-12 md:mt-16 lg:mt-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-secondary w-6 sm:w-8"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
