import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const certifications = [
  {
    name: "AWS Academy Data Engineer Certificate",
    image_placeholder: "https://placehold.co/600x400.png",
    verification_link: "#",
    details_link: "#",
    hint: "aws certificate"
  },
  {
    name: "Python for Data Science by NPTEL",
    image_placeholder: "https://placehold.co/600x400.png",
    verification_link: "#",
    details_link: "#",
    hint: "python data science certificate"
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Certifications</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            Validation of my skills through professional certifications from recognized institutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-green-500/20 hover:scale-105 transition-all duration-300">
              <CardContent className="p-0">
                <div className="aspect-video relative">
                  <Image 
                    src={cert.image_placeholder}
                    alt={`${cert.name}`}
                    fill
                    className="object-cover"
                    data-ai-hint={cert.hint}
                  />
                </div>
              </CardContent>
              <CardFooter className="p-6 bg-muted/50 flex flex-col items-start gap-4">
                 <h3 className="text-lg font-bold font-headline">{cert.name}</h3>
                 <div className="flex gap-4">
                    <Link href={cert.verification_link} target="_blank">
                    <Button>
                        Verification Link <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                    </Link>
                    <Link href={cert.details_link} target="_blank">
                    <Button variant="outline">
                        More Details
                    </Button>
                    </Link>
                 </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
