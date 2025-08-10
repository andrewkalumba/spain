"use client";

import Carousel from "@/components/Carousel";
import StartUp from "@/components/StartUp";

export default function Home() {

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white">

      <StartUp />
      <Carousel />
    </div>
  );
}
