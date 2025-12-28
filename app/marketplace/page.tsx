import Link from "next/link";
import Image from "next/image";

export default function Marketplace() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-b from-white to-[#e8f5e9]/20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Image
            src="/adminLogo.svg"
            alt="Bflexi Logo"
            width={80}
            height={80}
            className="w-auto h-[60px]"
          />
        </div>

        {/* Coming Soon Text */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-safiro font-medium text-secondary mb-6">
          Marketplace Coming Soon
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-md mx-auto">
          Our marketplace is under construction. Get ready to shop smarter with
          Bflexi&apos;s flexible payment options!
        </p>

        {/* Back to Home Button */}
        <Link
          href="/"
          className="inline-block bg-primary text-white px-8 py-3 rounded-full text-base font-medium hover:bg-[#35a569] transition-colors shadow-lg hover:shadow-xl"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
