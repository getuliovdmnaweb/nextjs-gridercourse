import Image from "next/image";
import type { StaticImageData } from "next/image";
import React from "react";

interface Props {
  imageData: StaticImageData;
  imageAlt: string;
  title: string;
}

const Hero = ({ imageAlt, imageData, title }: Props) => {
  return (
    <div className="absolute h-screen top-0 w-screen flex flex-col items-center pt-40 -z-10">
      <h1 className="text-white text-6xl tracking-wider font-bold">{title}</h1>
      <Image
        className="absolute top-0 -z-10"
        src={imageData}
        alt={imageAlt}
        fill
      ></Image>
      <div className="-z-10 h-screen w-screen bg-transparent absolute top-0 bg-linear-to-r from-slate-900"></div>
    </div>
  );
};

export default Hero;
