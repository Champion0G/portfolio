import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, GraduationCap, Trophy, Users } from "lucide-react";

const timelineEvents = [
    {
    icon: <Users />,
    date: "Present",
    title: "Lead, Game Dev Community - 'Ignatius'",
    description: "Managing game development events and community-building activities.",
  },
  {
    icon: <Briefcase />,
    date: "2024",
    title: "Smart India Hackathon (SIH) Participation",
    description: "Contributed to feasibility analysis and API integration for a health data management system. Collaborated with a cross-functional team to develop a strategic solution.",
  },
    {
    icon: <Users />,
    date: "Ongoing",
    title: "Community Volunteering",
    description: "Assisted in organizing college tech events and hackathons, and offline workshops.",
  },
  {
    icon: <GraduationCap />,
    date: "2022 - 2026",
    title: "B.Tech in Computer Science - Sister Nivedita University",
    description: "Specializing in IoT, Cybersecurity & Blockchain.",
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
