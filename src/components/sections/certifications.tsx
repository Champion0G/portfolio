import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    image: "https://picsum.photos/100/100?random=5",
    imageHint: "cloud logo",
  },
  {
    name: "Google Professional Machine Learning Engineer",
    issuer: "Google",
    image: "https://picsum.photos/100/100?random=6",
    imageHint: "machine learning"
  },
  {
    name: "Deep Learning Specialization",
    issuer: "Coursera",
    image: "https://picsum.photos/100/100?random=7",
    imageHint: "education logo"
  },
];

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 lg:py-24 bg-secondary">
      <div className="section-container">
        <h2 className="section-heading">Certifications & Awards</h2>
        <p className="section-subheading">Recognitions of my dedication to continuous learning and professional development.</p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <Card key={cert.name} className="group overflow-hidden text-center transition-all duration-300 hover:border-accent hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-2 animate-fade-in" style={{animationDelay: `${index*100}ms`}}>
              <CardHeader className="items-center">
                <Image src={cert.image} alt={cert.issuer} width={80} height={80} data-ai-hint={cert.imageHint} className="rounded-lg"/>
              </CardHeader>
              <CardContent>
                <h3 className="font-bold text-lg">{cert.name}</h3>
                <p className="text-muted-foreground">{cert.issuer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
