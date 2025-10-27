import { Header } from "@/components/common/header";
import { BRAND_NAME, BRAND_FULL_NAME, GOOGLE_PLAY_URL } from "@/lib/constants";
import Image from "next/image";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <div className="flex-1 flex flex-col lg:flex-row">
        <div className="relative w-full lg:w-1/2 bg-gradient-to-br from-[#C67610] via-[#D18020] to-[#CC8500] p-8 lg:p-16 flex flex-col justify-center min-h-[50vh] lg:min-h-[calc(100vh-64px)] overflow-hidden">
          <div className="absolute inset-0 bg-black/10 z-0"></div>
          
          <div className="relative z-10 flex flex-col justify-center items-start space-y-6 lg:space-y-8 max-w-xl">
            <div>
              <h1 className="text-white text-4xl sm:text-5xl lg:text-7xl font-bold mb-3 lg:mb-4 tracking-tight">
                {BRAND_NAME}
              </h1>
              <p className="text-white text-base sm:text-lg lg:text-xl font-light tracking-wide">
                {BRAND_FULL_NAME}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <p className="text-white text-base sm:text-lg font-medium">Download App</p>
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-transform hover:scale-105"
              >
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  width={180}
                  height={60}
                  className="h-12 sm:h-14 w-auto"
                />
              </a>
            </div>
          </div>

          <div className="absolute right-0 bottom-0 top-0 w-full lg:w-2/3 pointer-events-none">
            <div className="relative h-full flex items-center justify-end pr-8 lg:pr-12">
              <Image
                src="/login page/iPhone 16.png"
                alt="HAMIM App Preview"
                width={500}
                height={700}
                className="object-contain h-[55%] lg:h-[70%] w-auto opacity-80 lg:opacity-100"
                priority
              />
            </div>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="w-full lg:w-1/2 bg-white p-8 lg:p-16 flex items-center justify-center">
          {children}
        </div>
      </div>
    </div>
  );
}
