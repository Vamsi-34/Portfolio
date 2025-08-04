import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, BrainCircuit, Database, Wrench, Code, UserCheck } from 'lucide-react';

const technicalSkills = {
  "Programming Languages": {
    icon: <Code className="h-6 w-6 text-primary" />,
    skills: ["Python", "C", "Java"]
  },
  "Big Data and Cloud": {
    icon: <Cpu className="h-6 w-6 text-primary" />,
    skills: ["AWS", "PySpark", "Hadoop", "Microsoft Azure"]
  },
  "Machine Learning and AI": {
    icon: <BrainCircuit className="h-6 w-6 text-primary" />,
    skills: ["Scikit-learn", "OpenCV", "LangChain"]
  },
  "Database Systems": {
    icon: <Database className="h-6 w-6 text-primary" />,
    skills: ["MySQL", "MongoDB"]
  },
  "Tools": {
    icon: <Wrench className="h-6 w-6 text-primary" />,
    skills: ["Git", "Jira", "Figma", "Canva"]
  },
  "Web Technologies": {
    icon: <Code className="h-6 w-6 text-primary" />,
    skills: ["HTML", "CSS", "JavaScript", "PHP"]
  }
};

const softSkills = {
  "Soft Skills": {
    icon: <UserCheck className="h-6 w-6 text-primary" />,
    skills: ["Teamwork", "Problem-Solving", "Communication", "Leadership", "Adaptability"]
  }
};

export default function Skills() {
  return (
    <section id="skills" className="bg-secondary py-20 bg-opacity-50 backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Skills</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl mx-auto">
            A diverse range of technical and soft skills that enable me to tackle complex challenges and collaborate effectively.
          </p>
        </div>

        <h3 className="text-2xl font-bold font-headline text-center mb-8">Technical Skills</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {Object.entries(technicalSkills).map(([category, { icon, skills }]) => (
            <Card key={category} className="shadow-md hover:shadow-green-500/20 hover:scale-105 transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-4">
                {icon}
                <CardTitle className="font-headline">{category}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside text-foreground/80">
                  {skills.map(skill => <li key={skill}>{skill}</li>)}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <h3 className="text-2xl font-bold font-headline text-center mb-8">Soft Skills</h3>
        <div className="max-w-md mx-auto">
         {Object.entries(softSkills).map(([category, { icon, skills }]) => (
            <Card key={category} className="shadow-md hover:shadow-green-500/20 hover:scale-105 transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-4">
                 {icon}
                <CardTitle className="font-headline">{category}</CardTitle>
              </CardHeader>
              <CardContent>
                 <p className="text-foreground/80">{skills.join(", ")}</p>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
