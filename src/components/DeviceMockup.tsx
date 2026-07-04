"use client";

import Image from "next/image";

function PlaceholderImage({ title }: { title: string }) {
  const initial = title.charAt(0);
  return (
    <div className="w-full h-full bg-gradient-to-br from-accent/20 via-accent/10 to-background flex items-center justify-center">
      <span className="text-4xl font-bold text-accent/30">{initial}</span>
    </div>
  );
}

export function TabletMockup({
  image,
  title,
}: {
  image?: string;
  title: string;
}) {
  return (
    <div className="relative w-full max-w-[700px] aspect-[4/3]">
      {/* Outer frame — the "bezel" */}
      <div className="absolute inset-0 rounded-[2rem] bg-[#1a1a1a] shadow-2xl p-[10px]">
        {/* Inner screen */}
        <div className="relative w-full h-full rounded-[1.4rem] overflow-hidden bg-card">
          {image ? (
            <Image
              src={image}
              alt={`${title} web preview`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 700px"
            />
          ) : (
            <PlaceholderImage title={title} />
          )}
        </div>
      </div>
      {/* Subtle reflection / highlight on top edge */}
      <div className="absolute top-0 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-full" />
    </div>
  );
}

export function MobileMockup({
  image,
  title,
}: {
  image?: string;
  title: string;
}) {
  return (
    <div className="relative w-[180px] sm:w-[200px] aspect-[9/19.5]">
      {/* Outer frame */}
      <div className="absolute inset-0 rounded-[2rem] bg-[#1a1a1a] shadow-2xl p-[6px]">
        {/* Side buttons (subtle detail) */}
        <div className="absolute -right-[2px] top-[20%] w-[3px] h-[10%] bg-[#2a2a2a] rounded-r-sm" />
        <div className="absolute -right-[2px] top-[35%] w-[3px] h-[15%] bg-[#2a2a2a] rounded-r-sm" />

        {/* Inner screen */}
        <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-card">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40%] h-[18px] bg-[#1a1a1a] rounded-b-xl z-10" />

          {image ? (
            <Image
              src={image}
              alt={`${title} mobile preview`}
              fill
              className="object-cover object-top"
              sizes="200px"
            />
          ) : (
            <PlaceholderImage title={title} />
          )}
        </div>
      </div>
    </div>
  );
}
