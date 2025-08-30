import { ContactForm } from "@/components/contact-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Github, Linkedin, Mail, Twitter, Phone } from "lucide-react";
import Link from "next/link";

export function ContactSection() {
  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="section-container">
        <h2 className="section-heading">Get In Touch</h2>
        <p className="section-subheading">Have a project in mind or just want to say hi? Feel free to reach out.</p>
        <div className="mt-12 grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <Card className="h-full animate-fade-in">
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>You can reach me through these channels.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <a href="mailto:ayushkumar1601@gmail.com" className="flex items-center gap-4 group">
                  <Mail className="h-6 w-6 text-primary" />
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors">ayushkumar1601@gmail.com</span>
                </a>
                <a href="tel:+917596903008" className="flex items-center gap-4 group">
                  <Phone className="h-6 w-6 text-primary" />
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors">+91 75969 03008</span>
                </a>
                 <div className="flex pt-4 items-center gap-4">
                  <Link href="#" aria-label="Github">
                    <Github className="h-7 w-7 text-muted-foreground hover:text-primary transition-colors" />
                  </Link>
                  <Link href="#" aria-label="LinkedIn">
                    <Linkedin className="h-7 w-7 text-muted-foreground hover:text-primary transition-colors" />
                  </Link>
                  <Link href="#" aria-label="Twitter">
                    <Twitter className="h-7 w-7 text-muted-foreground hover:text-primary transition-colors" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-3 animate-fade-in animation-delay-200">
            <Card>
              <CardHeader>
                <CardTitle>Send me a message</CardTitle>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
