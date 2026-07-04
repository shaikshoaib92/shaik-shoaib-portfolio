"use client";

import { skillIcons } from "@/data/iconMapping";

interface RingConfig {
  skillNames: string[];
  radiusVar: string;
  duration: number;
  reverse: boolean;
  iconSize: number;
}

export default function OrbitingCircles({ rings }: { rings: RingConfig[] }) {
  return (
    <div
      className="relative mx-auto max-w-full"
      style={{
        width: "calc(var(--orbit-3) * 2 + 32px)",
        aspectRatio: "1 / 1",
      }}
    >
      {rings.map((ring, ringIndex) => {
        const count = ring.skillNames.length;
        return (
          <div
            key={ringIndex}
            className="absolute inset-0"
            style={{
              animation: `${ring.reverse ? "orbit-spin-reverse" : "orbit-spin"} ${ring.duration}s linear infinite`,
            }}
          >
            {ring.skillNames.map((name, i) => {
              const angle = (360 / count) * i;
              const info = skillIcons[name];
              if (!info) return null;
              const Icon = info.icon;
              return (
                <div
                  key={name}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: `rotate(${angle}deg) translateX(var(${ring.radiusVar}))`,
                  }}
                >
                  <div style={{ transform: `rotate(-${angle}deg)` }}>
                    <div
                      title={name}
                      style={{
                        animation: `${ring.reverse ? "orbit-spin" : "orbit-spin-reverse"} ${ring.duration}s linear infinite`,
                        color: info.color,
                        fontSize: ring.iconSize,
                        lineHeight: 1,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <Icon />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
