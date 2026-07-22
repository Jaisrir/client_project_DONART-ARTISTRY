import React from "react";
// @ts-ignore
import logoImg from "./logo.jpeg";

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 40 }: LogoProps) {
  return (
    <img
      src={logoImg}
      alt="Donart Artistry Logo"
      width={size}
      height={size}
      className={className}
      referrerPolicy="no-referrer"
    />
  );
}
