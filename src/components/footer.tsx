import Link from 'next/link';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="bg-secondary bg-opacity-50 backdrop-blur-sm">
      <div className="container mx-auto py-8 text-center text-secondary-foreground">
        <div className="flex justify-center space-x-4 mb-4">
          <Link href="https://github.com/Vamsi24-coder" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="icon" aria-label="GitHub">
              <Github className="h-6 w-6" />
            </Button>
          </Link>
          <Link href="https://linkedin.com/in/vamsi-manne/" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="icon" aria-label="LinkedIn">
              <Linkedin className="h-6 w-6" />
            </Button>
          </Link>
          <a href="mailto:vamsimanne2004@gmail.com">
            <Button variant="ghost" size="icon" aria-label="Email">
              <Mail className="h-6 w-6" />
            </Button>
          </a>
          <a href="tel:+919985062444">
            <Button variant="ghost" size="icon" aria-label="Phone">
              <Phone className="h-6 w-6" />
            </Button>
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Manne Vamsi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
