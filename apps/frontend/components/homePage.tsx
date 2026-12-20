"use client";
import { Geist_Mono } from "next/font/google";
import Link from "next/link";
import { useState } from "react";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const HomePage = () => {
  const [tempVal, setTempVal] = useState("");
  return (
    <div className="flex">
      <div className="bg-zinc-950 w-1/2 border border-r border-zinc-800 text-white fixed top-20.25 left-0 h-[calc(100vh-81px)]">
        <div className="px-15 py-40 flex flex-col">
          <h1 className="text-4xl">
            Your space. Your code.
            <br />
            <span className="font-semibold">Your next big idea.</span>
          </h1>
          <h4 className="text-md w-6/7 text-zinc-300 pt-3">
            Everything starts with a single line of code. Build, experiment, and
            bring your ideas to life in a development environment designed
            around you.
          </h4>
          <div className="flex items-center pt-7">
            <Link href="/auth/signup">
              <div
                className={`flex gap-1 items-center ${geistMono.className} text-sm bg-white text-black p-2`}
              >
                GET STARTED{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-arrow-up-right preview-icon"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </div>
            </Link>
            <Link
              href=""
              className={`${geistMono.className} text-sm border border-white px-7 py-[9]`}
            >
              VISIT GITHUB
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-zinc-950 h-screen w-1/2 min-h-screen ml-[50%] text-white p-8">
        <h2 className="text-xl text-zinc-400">
          <span className="text-white">Great things start with curiosity.</span>{" "}
          Whether you're experimenting with a new idea, building your next
          project, or simply exploring what's possible, DevSpace gives you the
          freedom to create, learn, and bring your vision to life.
          <br />
          <br />
          Discover new possibilities, push beyond what you already know, and
          turn every experiment into an opportunity to grow. From your first
          line of code to your most ambitious creations, this is where ideas
          take shape and innovation begins.
        </h2>

        <div className="flex justify-between w-full mt-12 text-sm">
          <h4 className={`${geistMono.className} text-zinc-400`}>WHAT WE OFFER ?</h4>
          <h4 className={`${geistMono.className} text-left`}>
            {tempVal}
          </h4>
        </div>
        <div className="w-full h-85 pt-5">
          <div
            className="w-full h-1/2 flex"
            onMouseLeave={() => {
              setTempVal("There are lot more than this ;)");
            }}
          >
            <div
              className={`w-1/4 h-full border border-white hover:bg-white ease-in duration-150 cursor-pointer`}
              onMouseEnter={() => setTempVal("NextJs")}
            ></div>
            <div
              className={`w-1/4 h-full border border-white hover:bg-white ease-in duration-150 cursor-pointer`}
              onMouseEnter={() => setTempVal("ReactJs")}
            ></div>
            <div
              className={`w-1/4 h-full border border-white hover:bg-white ease-in duration-150 cursor-pointer`}
              onMouseEnter={() => setTempVal("NodeJs")}
            ></div>
            <div
              className={`w-1/4 h-full border border-white hover:bg-white ease-in duration-150 cursor-pointer`}
              onMouseEnter={() => setTempVal("Python")}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};
