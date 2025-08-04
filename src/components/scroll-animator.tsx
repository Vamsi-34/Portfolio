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
                // We only want to trigger this once
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if(ref.current) {
                        observer.unobserve(ref.current);
                    }
                }
            },
            {
                rootMargin: '0px 0px -20% 0px', // Trigger when 20% of the element is visible
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                observer.unobserve(ref.current);
            }
        };
    }, []);

    return (
        <div 
            ref={ref} 
            className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            {children}
        </div>
    );
}
