import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, Download } from 'lucide-react';

const achievements = [
  {
    text: "Received 'Student of the Year' award for innovative project in smart irrigation.",
    certificate_placeholder: "#"
  },
  {
    text: "NPTEL Star for outstanding performance in multiple courses.",
    certificate_placeholder: "#"
  },
  {
    text: "Secured an All-India Rank of 13,309 in the Naukri National Aptitude Test.",
    certificate_placeholder: "#"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-20">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Achievements</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            Recognitions and accomplishments that highlight my dedication and capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <Card key={index} className="flex flex-col text-center items-center p-6 shadow-md hover:shadow-green-500/20 hover:scale-105 transition-all duration-300">
              <Award className="h-12 w-12 text-accent mb-4" />
              <CardContent className="flex-grow">
                <p className="text-foreground/90">{achievement.text}</p>
              </CardContent>
              <CardFooter>
                <Link href={achievement.certificate_placeholder} target="_blank">
                  <Button variant="outline">
                    View Certificate <Download className="ml-2 h-4 w-4" />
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
