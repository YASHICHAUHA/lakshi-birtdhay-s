"use client";

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  kind: "petal" | "heart" | "sparkle";
}

const PETALS: PetalConfig[] = [
  { id: 1, left: "6%", size: 16, duration: "13s", delay: "0s", opacity: 0.55, kind: "petal" },
  { id: 2, left: "14%", size: 12, duration: "16s", delay: "2.5s", opacity: 0.45, kind: "heart" },
  { id: 3, left: "24%", size: 14, duration: "14s", delay: "5s", opacity: 0.5, kind: "petal" },
  { id: 4, left: "36%", size: 11, duration: "18s", delay: "1.2s", opacity: 0.45, kind: "sparkle" },
  { id: 5, left: "48%", size: 15, duration: "15s", delay: "4s", opacity: 0.5, kind: "petal" },
  { id: 6, left: "61%", size: 13, duration: "17s", delay: "0.8s", opacity: 0.4, kind: "heart" },
  { id: 7, left: "73%", size: 17, duration: "13.5s", delay: "3.2s", opacity: 0.55, kind: "petal" },
  { id: 8, left: "84%", size: 12, duration: "16.5s", delay: "6s", opacity: 0.45, kind: "sparkle" },
  { id: 9, left: "92%", size: 15, duration: "14.5s", delay: "1.8s", opacity: 0.5, kind: "petal" },
];

export function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {PETALS.map((item) => (
        <div
          key={item.id}
          style={{
            left: item.left,
            width: item.size,
            height: item.size,
            opacity: item.opacity,
            animation: `floatPetal ${item.duration} linear ${item.delay} infinite`,
          }}
          className="absolute -top-8"
        >
          {item.kind === "petal" && (
            <svg viewBox="0 0 24 24" className="h-full w-full fill-[#F9A8C9]">
              <path d="M12 2C8 6 5 10.5 5 14.5C5 18.6 8.1 22 12 22C15.9 22 19 18.6 19 14.5C19 10.5 16 6 12 2Z" />
            </svg>
          )}
          {item.kind === "heart" && (
            <svg viewBox="0 0 24 24" className="h-full w-full fill-[#F472B6]">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {item.kind === "sparkle" && (
            <svg viewBox="0 0 24 24" className="h-full w-full fill-[#E9B97D]">
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
