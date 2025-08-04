"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download } from 'lucide-react';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';

export default function Hero() {
  return (
    <section id="home" className="container mx-auto py-24 sm:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline text-primary">
            Manne Vamsi
          </h1>
          <div className="mt-4 min-h-[6rem] md:min-h-[4rem]">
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
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link href="#contact">
              <Button size="lg" className="w-full sm:w-auto">
                Get In Touch <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Download CV <Download className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
            <Image
            src="https://placehold.co/400x400.png"
            alt="Manne Vamsi"
            width={400}
            height={400}
            className="rounded-full object-cover shadow-lg border-4 border-accent/20"
            data-ai-hint="professional portrait"
            />
        </div>
      </div>
    </section>
  );
}
