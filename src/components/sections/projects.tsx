import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce site with product search, filtering, cart, and a Stripe payment integration. Built with Next.js and PostgreSQL.",
    image: "https://picsum.photos/600/400?random=1",
    imageHint: "online store",
    tags: ["Next.js", "React", "TypeScript", "Stripe", "PostgreSQL"],
    live: "#",
    github: "#",
  },
  {
    title: "Project Management Tool",
    description: "A collaborative tool for teams to manage tasks, track progress, and communicate effectively. Real-time updates with WebSockets.",
    image: "https://picsum.photos/600/400?random=2",
    imageHint: "dashboard app",
    tags: ["React", "Node.js", "Express", "Socket.IO", "MongoDB"],
    live: "#",
    github: "#",
  },
  {
    title: "Personal Blog",
    description: "A JAMstack blog with a headless CMS (Contentful) for content management. Deployed on Vercel with static site generation for optimal performance.",
    image: "https://picsum.photos/600/400?random=3",
    imageHint: "blog website",
    tags: ["Next.js", "Contentful", "GraphQL", "Tailwind CSS"],
    live: "#",
    github: "#",
  },
  {
    title: "AI Chatbot",
    description: "An intelligent chatbot built with Genkit and Firebase, capable of understanding natural language and providing helpful responses.",
    image: "https://picsum.photos/600/400?random=4",
    imageHint: "robot chat",
    tags: ["Genkit", "Firebase", "TypeScript", "React"],
    live: "#",
    github: "#",
  },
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
