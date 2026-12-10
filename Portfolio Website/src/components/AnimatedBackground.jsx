import React from 'react';

// Quiet backdrop: faded grid plus two soft theme-colored glows
const AnimatedBackground = () => (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid mask-fade" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/[0.12] blur-[140px]" />
        <div className="absolute top-[60%] -right-40 h-[420px] w-[420px] rounded-full bg-secondary/[0.08] blur-[140px]" />
    </div>
);

export default AnimatedBackground;
