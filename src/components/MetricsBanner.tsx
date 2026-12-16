import React from "react";
import { KEY_METRICS } from "../data/siteData";

export default function MetricsBanner() {
  return (
    <section
      id="metrics"
      className="relative py-16 overflow-hidden text-white"
      style={{
        background: "linear-gradient(90deg, #1E8A55 0%, #16794A 65%, #0E4D2F 100%)"
      }}
    >
      {/* Left Abstract Tech HUD Graphic */}
      <svg
        viewBox="0 0 240 160"
        className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-40 w-auto opacity-20 pointer-events-none"
        aria-hidden="true"
      >
        <circle cx="40" cy="80" r="65" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 5" />
        <circle cx="40" cy="80" r="42" fill="none" stroke="#FFFFFF" strokeWidth="1" />
        <line x1="105" y1="80" x2="230" y2="80" stroke="#FFFFFF" strokeWidth="1" />
      </svg>

      {/* Right Subtle Building Silhouette */}
      <svg
        viewBox="0 0 260 120"
        className="hidden md:block absolute right-0 bottom-0 h-28 w-auto opacity-15 pointer-events-none"
        aria-hidden="true"
      >
        <rect x="20" y="55" width="35" height="65" fill="#FFFFFF" />
        <rect x="65" y="25" width="42" height="95" fill="#FFFFFF" />
        <rect x="115" y="45" width="32" height="75" fill="#FFFFFF" />
        <rect x="155" y="15" width="45" height="105" fill="#FFFFFF" />
        <rect x="208" y="60" width="38" height="60" fill="#FFFFFF" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
          {KEY_METRICS.map((metric, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
                {metric.value}
              </div>
              <div className="text-sm sm:text-base font-medium text-emerald-100">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
