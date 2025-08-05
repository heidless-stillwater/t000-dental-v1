import Image from "next/image";
import { Award, HeartHandshake, Users } from "lucide-react";

export default function About() {
  return (
    <section className="bg-card py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="md:order-2">
            <Image
              src="https://placehold.co/600x400.png"
              alt="SmilePro Dental Clinic Interior"
              width={600}
              height={400}
              className="rounded-xl shadow-lg mx-auto"
              data-ai-hint="dental clinic"
            />
          </div>
          <div className="space-y-6 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              About SmilePro
            </h2>
            <p className="text-muted-foreground text-lg">
              Welcome to SmilePro, where your smile is our top priority. Founded on the principles of compassion, expertise, and innovation, we are dedicated to providing the highest standard of dental care to our community in Woodberry Down, London.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Patient-Centered Care</h3>
                  <p className="text-muted-foreground">We listen to your needs and tailor our treatments to ensure your comfort and satisfaction.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Expert Team</h3>
                  <p className="text-muted-foreground">Our team of skilled professionals is committed to continuous learning and excellence in dentistry.</p>
                </div>
              </div>
               <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Community Focused</h3>
                  <p className="text-muted-foreground">We are proud to serve our local community and build lasting relationships with our patients.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
