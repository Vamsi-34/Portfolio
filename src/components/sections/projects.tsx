import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    name: "Face Recognition Attendance System",
    video_placeholder: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    technologies: ["Python", "OpenCV", "Tkinter", "MySQL"],
    details_pdf_placeholder: "#",
    github_link: "https://github.com/Vamsi24-coder",
  },
  {
    name: "Student Arena Website",
    video_placeholder: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    technologies: ["JavaScript", "HTML5", "CSS3", "PHP", "MySQL"],
    details_pdf_placeholder: "#",
    github_link: "https://github.com/Vamsi24-coder",
  },
  {
    name: "Doc to Data Extraction System",
    video_placeholder: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    technologies: ["Python", "Flask", "Regex", "HTML", "CSS"],
    details_pdf_placeholder: "#",
    github_link: "https://github.com/Vamsi24-coder",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Projects</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            A selection of projects that demonstrate my skills in software development and problem-solving.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="flex flex-col overflow-hidden shadow-lg hover:shadow-green-500/20 hover:scale-105 transition-all duration-300">
              <CardHeader className="p-0">
                <div className="aspect-video relative">
                    <iframe
                        className="absolute inset-0 w-full h-full"
                        src={project.video_placeholder}
                        title={`${project.name} demo video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <CardTitle className="text-xl font-headline mb-4">{project.name}</CardTitle>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <Badge key={tech} variant="secondary">{tech}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-6 bg-muted/50 flex justify-between">
                <Link href={project.details_pdf_placeholder} target="_blank">
                  <Button variant="outline">
                    More Details <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href={project.github_link} target="_blank">
                  <Button>
                    GitHub <Github className="ml-2 h-4 w-4" />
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
