"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CPlusPlusLogo } from "@/components/icons/cplusplus-logo";
import { JavascriptLogo } from "@/components/icons/javascript-logo";
import { PythonLogo } from "@/components/icons/python-logo";
import { ReactLogo } from "@/components/icons/react-logo";
import { NodeLogo } from "@/components/icons/node-logo";
import { MongoDbLogo } from "@/components/icons/mongodb-logo";
import { MySqlLogo } from "@/components/icons/mysql-logo";
import { GitLogo } from "@/components/icons/git-logo";
import { PostmanLogo } from "@/components/icons/postman-logo";
import { ExpoLogo } from "@/components/icons/expo-logo";

const skills = [
  {
    name: "C/C++",
    icon: <CPlusPlusLogo className="h-12 w-12" />,
    description: "Solid foundation in object-oriented programming and data structures.",
  },
  {
    name: "JavaScript",
    icon: <JavascriptLogo className="h-12 w-12" />,
    description: "Proficient in modern JavaScript (ES6+) for building interactive web applications.",
  },
  {
    name: "Python",
    icon: <PythonLogo className="h-12 w-12" />,
    description: "Experience in using Python for scripting and back-end development.",
  },
  {
    name: "React & React Native",
    icon: <ReactLogo className="h-12 w-12" />,
    description: "Building dynamic UIs for web and mobile with the React ecosystem.",
  },
  {
    name: "Node.js & Express.js",
    icon: <NodeLogo className="h-12 w-12" />,
    description: "Creating scalable and efficient server-side applications and RESTful APIs.",
  },
  {
    name: "MongoDB",
    icon: <MongoDbLogo className="h-12 w-12" />,
    description: "Skilled in NoSQL database design and management.",
  },
  {
    name: "MySQL",
    icon: <MySqlLogo className="h-12 w-12" />,
    description: "Proficient with SQL database design and management."
  },
  {
    name: "Git",
    icon: <GitLogo className="h-12 w-12" />,
    description: "Proficient with version control for collaborative development workflows.",
  },
  {
    name: "Postman",
    icon: <PostmanLogo className="h-12 w-12" />,
    description: "Experienced in API testing and development using Postman.",
  },
    {
    name: "Expo",
    icon: <ExpoLogo className="h-12 w-12" />,
    description: "Developing and deploying cross-platform mobile apps with Expo.",
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 lg:py-24">
      <div className="section-container">
        <h2 className="section-heading">My Skills</h2>
        <p className="section-subheading">A look at the technologies I use to build modern, effective applications.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <Card key={skill.name} className="flex flex-col items-center text-center animate-fade-in" style={{animationDelay: `${index*100}ms`}}>
              <CardHeader className="items-center">
                {skill.icon}
                <CardTitle>{skill.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
