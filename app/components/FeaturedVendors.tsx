/* eslint-disable @next/next/no-img-element */
// import Image from "next/image";

// const vendors = [
//   { id: 1, image: "/avatar.svg", name: "Vendor 1" },
//   { id: 2, image: "/avatar.svg", name: "Vendor 2" },
//   { id: 3, image: "/avatar.svg", name: "Vendor 3" },
//   { id: 4, image: "/avatar.svg", name: "Vendor 4" },
//   { id: 5, image: "/avatar.svg", name: "Vendor 5" },
// ];

export default function FeaturedVendors() {
  return (
    <section className="relative w-full py-16 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-linear-to-b from-[#e8f5e9]/40 via-[#e8f5e9]/20 to-white" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-secondary text-3xl font-bold text-center mb-12">
          Featured Vendors
        </h2>

        {/* Vendors and Text Container */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {/* Vendor Profiles */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* {vendors.map((vendor) => (
              <div
                key={vendor.id}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-white shadow-lg flex-shrink-0"
              >
                <Image
                  src={vendor.image}
                  alt={vendor.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
            ))} */}
            <img src="/vendors.svg" alt="" />
          </div>

          {/* Descriptive Text */}
          <div className="text-center md:text-left">
            <p className="text-[#1A3C64CC] text-lg md:text-xl mb-2">
              Some of our <span className="font-semibold text-[#1A3C64]">Top Vendors.</span>
            </p>
            <p className="text-[#1A3C64CC] text-lg md:text-xl">
              We have over <span className="font-semibold text-[#1A3C64]">1,000+</span> Vendors
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
