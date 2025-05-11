"use client";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React, { useState } from "react";

interface Props {
  src: string;
  alt: string;
  className?: string;
}

const CustomImage = ({ alt, src, className }: Props) => {
  const [loading, setLoading] = useState(true);
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className={cn(
        "scale-100 object-cover blur-0 grayscale-0 transition-all duration-700 ease-in-out",
        loading && "scale-110 blur-2xl grayscale",
        className,
      )}
      onLoad={() => setLoading(false)}
    />
  );
};

export default CustomImage;
