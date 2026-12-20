"use client";
import LogoImage from "@/public/Logo.png";
import Image from "next/image";
import Link from "next/link";
import { Geist_Mono } from "next/font/google";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const Navbar = () => {
  return (
    <div
      className={`${geistMono.className} bg-zinc-950 text-white flex items-center justify-between px-12 py-5 text-sm border border-b border-zinc-800 sticky top-0 z-50`}
    >
      <Link href="/"><Image src={LogoImage} alt="Devspace logo" width={80} /></Link>
      <div className="flex gap-5 items-center justify-center">
        <Link href="">TECH STACK</Link>
        <Link href="">PRICING</Link>
        <Link href="">ABOUT US</Link>
      </div>
      <Link href="/auth/signup">
        <div className="flex gap-1 items-center justify-center">
          CREATE ACCOUNT{" "}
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
    </div>
  );
};
