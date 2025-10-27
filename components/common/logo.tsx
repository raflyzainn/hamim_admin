import Image from "next/image";

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/login page/Group 7.png"
        alt="HAMIM Logo"
        width={100}
        height={100}
        className="h-auto w-auto"
        priority
      />
      <div className="flex flex-col justify-center">
        <h1 className="text-base font-bold text-gray-900 leading-tight">
          Hafalan Al-Quran
        </h1>
        <p className="text-base font-bold text-gray-900  leading-tight">
          Metode Irama Maqdis
        </p>
      </div>
    </div>
  );
}
