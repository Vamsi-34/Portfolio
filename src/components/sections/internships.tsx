import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Calendar, Building, Briefcase } from 'lucide-react';
import { ScrollAnimator } from '@/components/scroll-animator';

const internships = [
  {
    role: "AI/ML Engineer Intern",
    company: "4SightAI",
    duration: "June 2025 - Present",
    description: "As an AI/ML Engineer Intern, I am developing and deploying scalable machine learning models to enhance product features. My work involves creating robust data preprocessing pipelines and optimizing model performance for real-world applications, contributing directly to the company's cutting-edge AI solutions.",
    tasks: [
      "Developing and deploying scalable machine learning models.",
      "Working on data preprocessing pipelines.",
      "Model optimization for real-world applications."
    ],
    certificate_placeholder: "#",
    details_pdf_placeholder: "#"
  },
  {
    role: "Data Engineer Intern",
    company: "AWS Academy",
    duration: "April 2024 - July 2024",
    description: "During my internship at AWS Academy, I focused on optimizing data infrastructure. I successfully enhanced AWS data pipelines, leading to faster processing times and improved reliability. I also designed and implemented new ETL workflows, which streamlined the entire process from data ingestion and transformation to storage, ensuring seamless integration for analytics.",
    tasks: [
      "Optimized AWS data pipelines for faster processing.",
      "Improved data pipeline reliability.",
      "Designed and implemented ETL workflows."
    ],
    certificate_placeholder: "#",
    details_pdf_placeholder: "#"
  }
];

export default function Internships() {
  return (
    <section id="internships" className="bg-secondary py-20 bg-opacity-50 backdrop-blur-sm overflow-x-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Internships</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            Hands-on experience in AI, machine learning, and data engineering in professional environments.
          </p>
        </div>

        <div className="space-y-12">
          {internships.map((internship, index) => (
            <ScrollAnimator key={index} animationType={index % 2 === 0 ? 'left' : 'right'}>
              <Card className="shadow-md hover:shadow-green-500/20 hover:scale-105 transition-all duration-300 grid md:grid-cols-3 overflow-hidden">
                <div className="md:col-span-1 bg-muted/50 p-6 flex flex-col justify-center items-center text-center">
                    <Building className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-2xl font-bold font-headline">{internship.company}</h3>
                    <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                      <Briefcase className="h-4 w-4" />
                      <span>{internship.role}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{internship.duration}</span>
                    </div>
                </div>
                <div className="md:col-span-2 p-6 flex flex-col">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-xl font-headline text-primary">{internship.role}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 flex-grow">
                    <p className="text-foreground/90 mb-4">{internship.description}</p>
                     <ul className="space-y-2 list-disc list-inside">
                      {internship.tasks.map((task, i) => (
                        <li key={i}>{task}</li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="p-0 pt-6 flex gap-4">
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
                </div>
              </Card>
            </ScrollAnimator>
          ))}
        </div>
      </div>
    </section>
  );
}