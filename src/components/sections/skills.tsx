import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, BrainCircuit, Database, Wrench, Code, UserCheck } from 'lucide-react';
import { Progress } from "@/components/ui/progress";

const technicalSkills = {
  "Programming Languages": {
    icon: <Code className="h-6 w-6 text-primary" />,
    skills: [
        { name: "Python", level: 90 },
        { name: "C", level: 80 },
        { name: "Java", level: 75 }
    ]
  },
  "Big Data and Cloud": {
    icon: <Cpu className="h-6 w-6 text-primary" />,
    skills: [
        { name: "AWS", level: 85 },
        { name: "PySpark", level: 70 },
        { name: "Hadoop", level: 65 },
        { name: "Microsoft Azure", level: 60 }
    ]
  },
  "Machine Learning and AI": {
    icon: <BrainCircuit className="h-6 w-6 text-primary" />,
    skills: [
        { name: "Scikit-learn", level: 85 },
        { name: "OpenCV", level: 80 },
        { name: "LangChain", level: 70 }
    ]
  },
  "Database Systems": {
    icon: <Database className="h-6 w-6 text-primary" />,
    skills: [
        { name: "MySQL", level: 90 },
        { name: "MongoDB", level: 75 }
    ]
  },
    "Web Technologies": {
    icon: <Code className="h-6 w-6 text-primary" />,
    skills: [
        { name: "HTML", level: 95 },
        { name: "CSS", level: 90 },
        { name: "JavaScript", level: 80 },
        { name: "PHP", level: 70 }
    ]
  },
  "Tools": {
    icon: <Wrench className="h-6 w-6 text-primary" />,
    skills: [
        { name: "Git", level: 85 },
        { name: "Jira", level: 80 },
        { name: "Figma", level: 75 },
        { name: "Canva", level: 90 }
    ]
  },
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
              <CardContent className="space-y-4">
                {skills.map(skill => (
                    <div key={skill.name}>
                        <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium text-foreground/80">{skill.name}</span>
                            <span className="text-sm font-medium text-primary">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} aria-label={`${skill.name} proficiency`} />
                    </div>
                ))}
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