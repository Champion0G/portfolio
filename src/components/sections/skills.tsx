"use client";

import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { type EvaluateSkillProficiencyOutput } from "@/ai/flows/evaluate-skill-proficiency";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";
import { handleSkillEvaluation } from "@/ai/actions/handle-skill-evaluation";

type Skill = {
  name: string;
  proficiency: number;
  description: string;
  evaluation: EvaluateSkillProficiencyOutput | null;
};

const initialSkills: Skill[] = [
  { name: "React.js & React Native", proficiency: 0, description: "Experienced in building dynamic and responsive user interfaces for web and mobile applications.", evaluation: null },
  { name: "Node.js & Express.js", proficiency: 0, description: "Proficient in building robust and scalable server-side applications and RESTful APIs.", evaluation: null },
  { name: "MongoDB & MySQL", proficiency: 0, description: "Skilled in designing database schemas and managing both NoSQL and SQL databases.", evaluation: null },
  { name: "AI & Machine Learning", proficiency: 0, description: "Developed and integrated AI-driven solutions, including image processing and real-time simulations.", evaluation: null },
  { name: "Cybersecurity & Blockchain", proficiency: 0, description: "Strong foundational knowledge in secure systems, and blockchain technologies.", evaluation: null },
];

const formSchema = z.object({
  skillDescription: z.string().min(50, {
    message: "Description must be at least 50 characters.",
  }),
});

export function SkillsSection() {
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { skillDescription: "" },
  });

  const onSelectSkill = (skill: Skill) => {
    setSelectedSkill(skill);
    form.reset({ skillDescription: skill.description });
    setIsDialogOpen(true);
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!selectedSkill) return;
    setIsEvaluating(true);
    const result = await handleSkillEvaluation(values);
    setIsEvaluating(false);

    if (result) {
      setSkills(prevSkills =>
        prevSkills.map(skill =>
          skill.name === selectedSkill.name
            ? { ...skill, proficiency: result.strengthScore * 100, evaluation: result, description: values.skillDescription }
            : skill
        )
      );
      toast({
        title: "Evaluation Complete!",
        description: "Your skill proficiency has been updated.",
      });
      setIsDialogOpen(false);
    } else {
      toast({
        variant: "destructive",
        title: "Evaluation Failed",
        description: "Could not evaluate the skill description. Please try again.",
      });
    }
  };

  return (
    <>
      <section id="skills" className="py-16 lg:py-24">
        <div className="section-container">
          <h2 className="section-heading">My Skills</h2>
          <p className="section-subheading">An AI-powered interactive breakdown of my technical abilities. Describe your experience with a skill and let AI evaluate its proficiency.</p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {skills.map((skill, index) => (
              <Card key={skill.name} className="animate-fade-in" style={{animationDelay: `${index*100}ms`}}>
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    <span>{skill.name}</span>
                    <Button variant="outline" size="sm" onClick={() => onSelectSkill(skill)}>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Rate Proficiency
                    </Button>
                  </CardTitle>
                  <Progress value={skill.proficiency} className="w-full mt-2" />
                </CardHeader>
                <CardContent>
                  {skill.evaluation ? (
                     <CardDescription>{skill.evaluation.justification}</CardDescription>
                  ) : (
                    <CardDescription>Click 'Rate Proficiency' to get an AI-powered evaluation of the skill description.</CardDescription>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Evaluate: {selectedSkill?.name}</DialogTitle>
            <DialogDescription>
              Describe your experience with this skill. The AI will analyze the coherence and strength of your description to rate your proficiency.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="skillDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skill Experience Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I have built and deployed three production-level Next.js applications...'"
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit" disabled={isEvaluating}>
                  {isEvaluating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Evaluate with AI
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
