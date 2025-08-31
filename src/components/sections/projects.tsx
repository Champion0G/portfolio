import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-commerce AI Virtual Try-On",
    description: "A unique e-commerce platform where users can virtually try on clothes using AI. Integrated machine learning for image processing and real-time fitting simulations.",
    image: "https://picsum.photos/600/400?random=1",
    imageHint: "fashion AI",
    tags: ["MERN Stack", "AI", "React.js", "Node.js", "MongoDB"],
    live: "#",
    github: "#",
  },
  {
    title: "Map Interface for Hoarding Display",
    description: "A map-based app displaying hoardings around users and in any specific location in real-time. Which can be used by advertisers to find hoardings available to display their ads.",
    image: "https://picsum.photos/600/400?random=2",
    imageHint: "map advertising",
    tags: ["React Native", "Expo", "Google Maps API"],
    live: "#",
    github: "#",
  },
  {
    title: "Lexer-Tutor",
    description: "A personal AI-powered programming tutor that makes learning to code intuitive and interactive. The platform combines AI tutoring with gamified learning experiences to adapt to your learning style.",
    image: "https://picsum.photos/600/400?random=3",
    imageHint: "AI tutor",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Genkit", "Google AI", "MongoDB"],
    live: "#",
    github: "#",
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 lg:py-24 bg-secondary">
      <div className="section-container">
        <h2 className="section-heading">Projects</h2>
        <p className="section-subheading">A selection of my recent work. Each project showcases my ability to solve problems and deliver high-quality code.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Card key={project.title} className="flex flex-col overflow-hidden group animate-fade-in" style={{animationDelay: `${index*100}ms`}}>
              <div className="overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint={project.imageHint}
                />
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map(tag => <Badge key={tag} variant="outline">{tag}</Badge>)}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button asChild variant="outline">
                  <Link href={project.github} target="_blank">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </Link>
                </Button>
                <Button asChild>
                  <Link href={project.live} target="_blank">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
