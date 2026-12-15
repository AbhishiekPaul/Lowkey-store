
"use client";

import Image from "next/image";
import { ReactNode } from "react";

interface ScrollPanSectionProps {
  src: string;
  children?: ReactNode;
}

export default function ScrollPanSection({
  src,
  children,
}: ScrollPanSectionProps) {
  return (
    <section className="scroll-pan-section">
      <div className="scroll-pan-image">
        <Image
          src={src}
          alt="Lowkey background"
          fill
          priority
          sizes="100vw"
          className="pan-image"
        />
      </div>

      <div className="scroll-pan-content">
        {children}
      </div>
    </section>
  );
}
