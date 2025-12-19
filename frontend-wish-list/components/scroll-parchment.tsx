import type React from "react"
export function ScrollParchment({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {/* Parchment Background */}
      <div
        className="relative rounded-3xl border-8 border-yellow-600 shadow-2xl overflow-hidden"
        style={{ backgroundColor: "#f5ebe0" }}
      >
        {/* Decorative corners */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-yellow-700 rounded-tl-3xl" />
        <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-yellow-700 rounded-tr-3xl" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-yellow-700 rounded-bl-3xl" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-yellow-700 rounded-br-3xl" />

        {/* Content */}
        <div className="relative z-10 p-8 md:p-12">{children}</div>

        {/* Wavy edge effect - top */}
        <div
          className="absolute top-0 left-0 right-0 h-2 bg-yellow-700 opacity-30"
          style={{
            clipPath:
              "polygon(0 0, 5% 100%, 10% 0, 15% 100%, 20% 0, 25% 100%, 30% 0, 35% 100%, 40% 0, 45% 100%, 50% 0, 55% 100%, 60% 0, 65% 100%, 70% 0, 75% 100%, 80% 0, 85% 100%, 90% 0, 95% 100%, 100% 0)",
          }}
        />

        {/* Wavy edge effect - bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-2 bg-yellow-700 opacity-30"
          style={{
            clipPath:
              "polygon(0 100%, 5% 0, 10% 100%, 15% 0, 20% 100%, 25% 0, 30% 100%, 35% 0, 40% 100%, 45% 0, 50% 100%, 55% 0, 60% 100%, 65% 0, 70% 100%, 75% 0, 80% 100%, 85% 0, 90% 100%, 95% 0, 100% 100%)",
          }}
        />
      </div>
    </div>
  )
}
