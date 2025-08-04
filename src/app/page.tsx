import Header from '@/components/header';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Projects from '@/components/sections/projects';
import Internships from '@/components/sections/internships';
import Certifications from '@/components/sections/certifications';
import Skills from '@/components/sections/skills';
import Achievements from '@/components/sections/achievements';
import Contact from '@/components/sections/contact';
import Footer from '@/components/footer';
import { ScrollAnimator } from '@/components/scroll-animator';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-x-hidden">
        <Hero />
        <ScrollAnimator>
            <About />
        </ScrollAnimator>
        <ScrollAnimator>
            <Projects />
        </ScrollAnimator>
        <ScrollAnimator>
            <Internships />
        </ScrollAnimator>
        <ScrollAnimator>
            <Certifications />
        </ScrollAnimator>
        <ScrollAnimator>
            <Skills />
        </ScrollAnimator>
        <ScrollAnimator>
            <Achievements />
        </ScrollAnimator>
        <ScrollAnimator>
            <Contact />
        </ScrollAnimator>
      </main>
      <Footer />
    </div>
  );
}
