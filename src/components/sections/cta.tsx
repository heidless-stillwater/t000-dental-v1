import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Cta() {
  return (
    <section className="bg-primary text-primary-foreground py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          Ready for Your Brightest Smile?
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-primary-foreground/80">
          Don't wait to get the smile you've always wanted. Our friendly team is ready to help you on your journey to perfect dental health.
        </p>
        <Button asChild variant="secondary" size="lg">
          <Link href="#contact">Book an Appointment Today</Link>
        </Button>
      </div>
    </section>
  );
}
