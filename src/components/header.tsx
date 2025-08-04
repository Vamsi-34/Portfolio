
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#internships', label: 'Internships' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const sections = navLinks.map(link => document.querySelector(link.href));
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -70% 0px' } 
    );

    sections.forEach(section => {
      if (section) observer.observe(section);
    });

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      sections.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto flex h-20 items-center justify-between">
        <Link href="/" className="text-2xl font-bold font-headline text-primary">
          Manne Vamsi
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link 
                key={link.href} 
                href={link.href} 
                className={`text-sm font-medium transition-colors ${activeSection === link.href.substring(1) ? 'text-primary' : 'text-foreground/80 hover:text-primary'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          <Link href="https://github.com/Vamsi24-coder" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="icon">
              <Github className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="https://linkedin.com/in/vamsi-manne/" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="icon">
              <Linkedin className="h-5 w-5" />
            </Button>
          </Link>
        </div>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background border-l-border">
              <div className="flex flex-col h-full p-4">
                <div className="flex justify-between items-center mb-8">
                  <Link href="/" className="text-xl font-bold font-headline text-primary">
                     Manne Vamsi
                  </Link>
                  <SheetClose asChild>
                     <Button variant="ghost" size="icon"><X className="h-6 w-6" /></Button>
                  </SheetClose>
                </div>
                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                        <Link  href={link.href} className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                            {link.label}
                        </Link>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col space-y-4">
                    <div className="flex items-center justify-center space-x-4">
                         <Link href="https://github.com/Vamsi24-coder" target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="icon">
                            <Github className="h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="https://linkedin.com/in/vamsi-manne/" target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="icon">
                            <Linkedin className="h-5 w-5" />
                            </Button>
                        </Link>
                         <Link href="mailto:vamsimanne2004@gmail.com">
                            <Button variant="outline" size="icon">
                            <Mail className="h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="tel:+919985062444">
                            <Button variant="outline" size="icon">
                            <Phone className="h-5 w-5" />
                            </Button>
                        </Link>
                    </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
