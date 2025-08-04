"use client";

import { useRef, useEffect, useState, ReactNode } from 'react';

interface ScrollAnimatorProps {
    children: ReactNode;
    animationType?: 'up' | 'left' | 'right';
}

export function ScrollAnimator({ children, animationType = 'up' }: ScrollAnimatorProps) {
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
                rootMargin: '0px 0px -20% 0px',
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

    const getAnimationClasses = () => {
        switch (animationType) {
            case 'left':
                return isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20';
            case 'right':
                return isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20';
            case 'up':
            default:
                return isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10';
        }
    }

    return (
        <div 
            ref={ref} 
            className={`transition-all duration-1000 ease-out ${getAnimationClasses()}`}
        >
            {children}
        </div>
    );
}
