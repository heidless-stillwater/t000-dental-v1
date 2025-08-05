"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah L.",
    avatar: "SL",
    image: "https://placehold.co/100x100.png",
    aiHint: "woman smiling",
    title: "The best dental experience!",
    description: "The team at SmilePro is incredibly professional and caring. I used to be afraid of the dentist, but they made me feel so comfortable. My smile has never been brighter!",
  },
  {
    name: "Michael B.",
    avatar: "MB",
    image: "https://placehold.co/100x100.png",
    aiHint: "man portrait",
    title: "Highly skilled and modern",
    description: "I was impressed by the modern technology and the expertise of the staff. The entire process for my dental implants was seamless and pain-free. Highly recommend!",
  },
  {
    name: "Emily C.",
    avatar: "EC",
    image: "https://placehold.co/100x100.png",
    aiHint: "woman portrait",
    title: "A wonderful practice for families",
    description: "I take my whole family to SmilePro. They are fantastic with kids and have created a warm, welcoming environment. We wouldn't go anywhere else.",
  },
   {
    name: "David R.",
    avatar: "DR",
    image: "https://placehold.co/100x100.png",
    aiHint: "man professional",
    title: "Exceptional results",
    description: "The results of my cosmetic dentistry work exceeded all my expectations. The attention to detail was remarkable. Thank you, SmilePro!",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-card py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What Our Patients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We are proud to have created thousands of happy smiles.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="flex flex-col flex-grow items-center text-center p-6 space-y-4">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                      </div>
                      <p className="text-muted-foreground flex-grow">"{testimonial.description}"</p>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.aiHint} />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
