import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, GraduationCap, Trophy } from "lucide-react";

const timelineEvents = [
  {
    icon: <Briefcase />,
    date: "2022 - Present",
    title: "Full Stack Developer - Tech Corp",
    description: "Developing and maintaining web applications using React, Node.js, and AWS. Collaborated with cross-functional teams to deliver high-quality software.",
  },
  {
    icon: <Briefcase />,
    date: "2020 - 2022",
    title: "Junior Frontend Developer - Web Solutions Inc.",
    description: "Built responsive user interfaces and interactive features for various client websites using HTML, CSS, JavaScript, and React.",
  },
  {
    icon: <Trophy />,
    date: "2021",
    title: "Won 'Best UI' at Local Hackathon",
    description: "Led a team to design and build a winning project, praised for its intuitive and visually appealing user interface.",
  },
_B {
    icon: <GraduationCap />,
    date: "2016 - 2020",
    title: "B.S. in Computer Science - University of Technology",
    description: "Gained a strong foundation in computer science principles, algorithms, and software engineering practices.",
  },
];

export function JourneySection() {
  return (
    <section id="journey" className="py-16 lg:py-24">
      <div className="section-container">
        <h2 className="section-heading">My Journey</h2>
        <p className="section-subheading">Follow my professional and academic path through the years.</p>
        <div className="relative mt-12 pl-6 after:absolute after:inset-y-0 after:w-px after:bg-muted after:left-6">
          {timelineEvents.map((event, index) => (
            <div key={index} className="relative pl-8 py-4 group animate-fade-in" style={{animationDelay: `${index*100}ms`}}>
              <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-background rounded-full border-2 border-muted flex items-center justify-center text-primary group-hover:border-primary transition-colors">
                <div className="h-6 w-6">{event.icon}</div>
              </div>
              <Card>
                <CardHeader>
                  <p className="text-sm text-muted-foreground">{event.date}</p>
                  <CardTitle>{event.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{event.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
