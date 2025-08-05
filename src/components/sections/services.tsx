import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope, Sparkles, Bone, Droplets, Siren } from "lucide-react";

const services = [
  {
    icon: <Stethoscope className="h-8 w-8 text-primary" />,
    title: "General Dentistry",
    description: "Comprehensive care for your long-term oral health, including check-ups, cleanings, and fillings.",
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, bonding, and other aesthetic treatments.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M6 15s1-2 5-2 5 2 5 2"/><path d="M7.5 9.5c0-1 .5-2 2-2h5c1.5 0 2 1 2 2"/><path d="M6 15a4 4 0 0 0-3 3.5"/><path d="M18 15a4 4 0 0 1 3 3.5"/><path d="M5.5 12c-1.5 0-2.5-1-2.5-2.5S4 7 5.5 7h13c1.5 0 2.5 1 2.5 2.5s-1 2.5-2.5 2.5"/><path d="M9.5 15.5V18"/><path d="M14.5 15.5V18"/></svg>
    ),
    title: "Orthodontics",
    description: "Straighten your teeth and correct your bite with modern braces and aligners.",
  },
  {
    icon: <Bone className="h-8 w-8 text-primary" />,
    title: "Dental Implants",
    description: "A permanent solution for missing teeth that looks and feels natural.",
  },
  {
    icon: <Droplets className="h-8 w-8 text-primary" />,
    title: "Teeth Whitening",
    description: "Brighten your smile with our safe and effective professional whitening services.",
  },
  {
    icon: <Siren className="h-8 w-8 text-primary" />,
    title: "Emergency Care",
    description: "We provide prompt and compassionate care for dental emergencies when you need it most.",
  },
];

export default function Services() {
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We offer a wide range of dental services to meet all your needs.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col text-center items-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                {service.icon}
                <CardTitle className="mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
