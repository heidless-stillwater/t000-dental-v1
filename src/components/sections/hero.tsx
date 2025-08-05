import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Your Trusted Partner for a Healthier, Brighter Smile
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
              At SmilePro, we combine state-of-the-art technology with compassionate care to provide an unparalleled dental experience. Let us help you achieve the smile of your dreams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="#contact">Book Appointment</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#services">Our Services</Link>
              </Button>
            </div>
          </div>
          <div>
            <Image
              src="https://placehold.co/600x400.png"
              alt="Happy patient smiling"
              width={600}
              height={400}
              className="rounded-xl shadow-2xl mx-auto"
              data-ai-hint="dentist patient"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
