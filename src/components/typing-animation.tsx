"use client";

import { TypeAnimation } from 'react-type-animation';

export default function TypingAnimation() {
  return (
    <TypeAnimation
      sequence={[
        'A passionate Full-Stack Developer.',
        2000,
        'An innovative AI Enthusiast.',
        2000,
        'A dedicated Problem Solver.',
        2000,
      ]}
      wrapper="span"
      speed={50}
      className="inline-block text-lg md:text-xl text-foreground/80 max-w-xl mx-auto md:mx-0"
      repeat={Infinity}
    />
  );
}
