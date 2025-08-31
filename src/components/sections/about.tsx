import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap } from "lucide-react";

const skills = ["C/C++", "JavaScript", "Python", "React.js", "React Native", "Node.js", "Express.js", "MongoDB", "MySQL", "Git", "Postman", "Expo"];
const education = {
  institution: "Sister Nivedita University, Kolkata",
  degree: "B.Tech, Computer Science (IoT, Cybersecurity & Blockchain)",
  duration: "Expected Graduation: 2026",
};

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-secondary">
      <div className="section-container">
        <h2 className="section-heading">About Me</h2>
        <p className="section-subheading">A passionate full-stack developer and computer science student with a knack for creating elegant and efficient solutions.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <Card className="md:col-span-1 flex flex-col items-center text-center animate-fade-in">
            <CardHeader>
              <Image
                src="https://picsum.photos/160/160"
                alt="Ayush Kumar Singh"
                width={160}
                height={160}
                className="rounded-full mx-auto border-4 border-primary shadow-lg transition-transform duration-300 hover:scale-105"
                data-ai-hint="portrait man"
              />
            </CardHeader>
            <CardContent>
              <h3 className="text-2xl font-bold font-headline">Ayush Kumar Singh</h3>
              <p className="text-muted-foreground">Full Stack Developer</p>
            </CardContent>
          </Card>
          <Card className="md:col-span-2 animate-fade-in animation-delay-200">
            <CardHeader>
              <CardTitle>My Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => <Badge key={skill} variant="secondary" className="text-base px-3 py-1">{skill}</Badge>)}
              </div>
              <p className="mt-6 text-muted-foreground">
                Passionate about solving real-world problems through software and driving innovation, particularly in secure systems, AI applications, and human-computer interaction. Eager to contribute to cutting-edge projects that make a difference.
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-1">
          <Card className="animate-fade-in animation-delay-400">
            <CardHeader className="flex flex-row items-center gap-4">
              <GraduationCap className="h-8 w-8 text-primary" />
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent>
              <h3 className="font-bold text-lg">{education.degree}</h3>
              <p className="text-muted-foreground">{education.institution}</p>
              <p className="text-sm text-muted-foreground">{education.duration}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
