import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const internships = [
  {
    name: "AI/ML Engineer Intern at 4SightAI",
    duration: "June 2025 - Present",
    description: "Developing and deploying scalable machine learning models to enhance product features, and working on data preprocessing pipelines and model optimization for real-world applications.",
    certificate_placeholder: "#",
    details_pdf_placeholder: "#"
  },
  {
    name: "Data Engineer Intern at AWS Academy",
    duration: "April 2024 - July 2024",
    description: "Optimized AWS data pipelines for faster processing and improved reliability, and designed ETL workflows to streamline data ingestion, transformation, and storage for seamless analytics integration.",
    certificate_placeholder: "#",
    details_pdf_placeholder: "#"
  }
];

export default function Internships() {
  return (
    <section id="internships" className="bg-secondary py-20 bg-opacity-50 backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Internships</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            Hands-on experience in AI, machine learning, and data engineering in professional environments.
          </p>
        </div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {internships.map((internship, index) => (
            <Card key={index} className="shadow-md hover:shadow-green-500/20 hover:scale-105 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl font-headline">{internship.name}</CardTitle>
                <CardDescription>{internship.duration}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/90">{internship.description}</p>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Link href={internship.certificate_placeholder} target="_blank">
                  <Button variant="outline">
                    View Certificate <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href={internship.details_pdf_placeholder} target="_blank">
                  <Button variant="secondary">
                    More Details <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
