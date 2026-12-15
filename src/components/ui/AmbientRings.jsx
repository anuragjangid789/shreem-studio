/**
 * Ambient decorative SVG rings and soft blush blobs positioned along the
 * left and right edges of the editorial canvas.
 */
export default function AmbientRings() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Top-left soft blush orb */}
      <div className="absolute -left-24 top-28 w-72 h-72 rounded-full bg-blush/55 blur-2xl" />

      {/* Right-edge decorative concentric ring near Services */}
      <svg
        className="absolute -right-28 top-[34%] w-72 h-72 text-border-rose"
        viewBox="0 0 300 300"
        fill="none"
      >
        <circle
          cx="150"
          cy="150"
          r="121.5"
          fill="none"
          stroke="#f6e2e5"
          strokeWidth="33"
        />
        <circle
          cx="150"
          cy="150"
          r="138"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle
          cx="150"
          cy="150"
          r="105"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.55"
        />
      </svg>

      {/* Left-edge subtle ring near Pricing */}
      <svg
        className="hidden lg:block absolute -left-36 top-[64%] w-80 h-80 text-border-rose/80"
        viewBox="0 0 320 320"
        fill="none"
      >
        <circle
          cx="160"
          cy="160"
          r="148"
          fill="none"
          stroke="#f6e2e5"
          strokeWidth="24"
        />
      </svg>
    </div>
  );
}
