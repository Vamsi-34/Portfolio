"use client";

import { useRef, useEffect, useState, ReactNode } from 'react';

interface ScrollAnimatorProps {
    children: ReactNode;
}

export function ScrollAnimator({ children }: ScrollAnimatorProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if(ref.current) {
                        observer.unobserve(ref.current);
                    }
                }
            },
            {
                rootMargin: '0px 0px -10% 0px',
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);

    return (
        <div 
            ref={ref} 
            className={`transition-opacity duration-500 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
        >
            {children}
        </div>
    );
}
