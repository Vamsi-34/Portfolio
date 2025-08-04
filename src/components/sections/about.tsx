import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const education = [
  {
    institution: "Anurag University",
    degree: "B.Tech in Computer Science and Engineering (AI)",
    details: "Expected Graduation May 2026, CGPA: 9.3"
  },
  {
    institution: "N.R.I Junior College",
    degree: "Intermediate",
    details: "Graduated June 2022, CGPA: 9.6"
  },
  {
    institution: "Gemini High School",
    degree: "Secondary School Certificate (SSC)",
    details: "Graduated June 2020, CGPA: 10.0"
  }
];

const leadershipQualities = [
  "Proactive & Strategic Planner: Proven by securing a competitive internship at 4SightAI nearly a year in advance.",
  "Effective Communication & Collaboration: Essential for team-based projects and thriving in fast-paced environments.",
  "Disciplined & Results-Oriented: Evidenced by sustained high academic performance and recognition as an NPTEL Star.",
  "Critical Thinking"
];

export default function About() {
  return (
    <section id="about" className="bg-secondary py-20 bg-opacity-50 backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">About Me</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            A dedicated and forward-thinking student with a passion for leveraging technology to solve real-world problems. My academic journey and internship experiences have equipped me with a robust skill set in AI, data engineering, and software development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold font-headline text-foreground mb-6">Education</h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-green-500/20">
                  <CardHeader className="p-4 bg-muted/50">
                    <CardTitle className="text-lg font-headline">{edu.degree}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4">
                    <p className="font-semibold text-primary">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground">{edu.details}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold font-headline text-foreground mb-6">Leadership Qualities</h3>
            <ul className="space-y-4">
              {leadershipQualities.map((quality, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                  <span>{quality}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
