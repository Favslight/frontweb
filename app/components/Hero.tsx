import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[400px] lg:min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/background.svg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Grid Pattern Overlay */}
      {/* <div
        className="absolute inset-0 z-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      /> */}

      {/* Grid Cells with Green Fill */}
      {/* <div className="absolute inset-0 z-10">
        <div
          className="absolute w-[40px] h-[40px] bg-[#3cb878]/20"
          style={{ top: "20%", left: "15%" }}
        />
        <div
          className="absolute w-[40px] h-[40px] bg-[#3cb878]/20"
          style={{ top: "35%", left: "25%" }}
        />
        <div
          className="absolute w-[40px] h-[40px] bg-[#3cb878]/20"
          style={{ top: "50%", left: "18%" }}
        />
        <div
          className="absolute w-[40px] h-[40px] bg-[#3cb878]/20"
          style={{ top: "65%", left: "30%" }}
        />
        <div
          className="absolute w-[40px] h-[40px] bg-[#3cb878]/20"
          style={{ top: "25%", right: "20%" }}
        />
        <div
          className="absolute w-[40px] h-[40px] bg-[#3cb878]/20"
          style={{ top: "45%", right: "15%" }}
        />
        <div
          className="absolute w-[40px] h-[40px] bg-[#3cb878]/20"
          style={{ top: "60%", right: "25%" }}
        />
      </div> */}

      {/* Gray Dots at Intersections */}
      {/* <div className="absolute inset-0 z-10">
        <div
          className="absolute w-1 h-1 bg-gray-400/40 rounded-full"
          style={{ top: "30%", left: "20%" }}
        />
        <div
          className="absolute w-1 h-1 bg-gray-400/40 rounded-full"
          style={{ top: "40%", left: "30%" }}
        />
        <div
          className="absolute w-1 h-1 bg-gray-400/40 rounded-full"
          style={{ top: "55%", left: "22%" }}
        />
        <div
          className="absolute w-1 h-1 bg-gray-400/40 rounded-full"
          style={{ top: "70%", left: "35%" }}
        />
        <div
          className="absolute w-1 h-1 bg-gray-400/40 rounded-full"
          style={{ top: "28%", right: "22%" }}
        />
        <div
          className="absolute w-1 h-1 bg-gray-400/40 rounded-full"
          style={{ top: "48%", right: "18%" }}
        />
        <div
          className="absolute w-1 h-1 bg-gray-400/40 rounded-full"
          style={{ top: "63%", right: "28%" }}
        />
      </div> */}

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        {/* Main Heading */}
        <h1 className="text-secondary mb-4">
          <span className="block text-4xl lg:text-5xl font-safiro md:text-6xl font-medium leading-tight mb-2">
            Elevate your Shopping Experience <br />
            with Bflexi
          </span>
        </h1>

        {/* Sub-heading */}
        <p className="text-secondary text-lg md:text-xl mb-10 mt-6 font-medium">
          Shop smarter with Bflexi&apos;s flexible payment options.
        </p>

        {/* CTA Button */}
        <Link
          href="/marketplace"
          className="inline-block bg-primary text-[#1A3C64] px-[62px] py-[10px] rounded-full text-lg font-normal hover:bg-[#35a569] transition-colors shadow-lg hover:shadow-xl"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
