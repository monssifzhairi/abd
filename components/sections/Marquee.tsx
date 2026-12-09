"use client";

export function Marquee() {
  const items = [
    "Discipline",
    "Performance",
    "Consistency",
    "Strength",
    "Focus",
    "Discipline",
    "Performance",
    "Consistency",
    "Strength",
    "Focus",
  ];

  return (
    <div
      className="relative overflow-hidden border-y border-[#292929] bg-[#080808] py-5 md:py-6"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center gap-8 md:gap-12">
        {[...items, ...items].map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8 md:gap-12">
            <span className="font-display text-[1.1rem] tracking-[0.08em] text-[#F2F0EB]/[0.18] md:text-[1.4rem]">
              {item.toUpperCase()}
            </span>
            <span className="inline-block h-[3px] w-[3px] rounded-full bg-[#B58A55]/60" />
          </span>
        ))}
      </div>

      <style jsx>{`
        .marquee-track {
          animation: marquee 45s linear infinite;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
