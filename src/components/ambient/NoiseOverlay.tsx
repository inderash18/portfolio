"use client";

import React from "react";

export function NoiseOverlay() {
  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none noise-overlay-filter opacity-[0.03] mix-blend-overlay"
      aria-hidden="true"
    />
  );
}
