'use client';

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      "InventaCore's insights were game-changing. Their data analysis helped us identify key market trends we had previously missed. Their professionalism and expertise are unmatched.",
    name: 'John Doe',
    title: 'CEO, Tech Innovations Inc.',
    image: PlaceHolderImages.find(i => i.id === 'testimonial-1'),
    rating: 5,
  },
  {
    quote:
      'The machine learning model they built for us has significantly improved our operational efficiency. The team was collaborative, insightful, and delivered beyond our expectations.',
    name: 'Jane Smith',
    title: 'Product Manager, Logicore',
    image: PlaceHolderImages.find(i => i.id === 'testimonial-2'),
    rating: 5,
  },
  {
    quote:
      'As a startup, we needed a partner who could guide us through our data journey. InventaCore was that partner. Their AI-powered tool has become an integral part of our workflow.',
    name: 'Samuel Lee',
    title: 'Founder, DataDriven Co.',
    image: PlaceHolderImages.find(i => i.id === 'testimonial-3'),
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We are proud to have partnered with innovative companies and driven individuals.
          </p>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto mt-16"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="flex flex-col h-full justify-between bg-card/50 text-center">
                    <CardContent className="p-6 flex flex-col items-center flex-grow">
                       <div className="flex mb-4">
                          {Array(testimonial.rating).fill(0).map((_, i) => (
                              <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                      <p className="text-muted-foreground italic mb-6">"{testimonial.quote}"</p>
                      <div className="mt-auto flex items-center flex-col">
                        {testimonial.image && (
                           <Image
                            src={testimonial.image.imageUrl}
                            alt={testimonial.name}
                            width={56}
                            height={56}
                            className="rounded-full object-cover mb-4 border-2 border-primary/50"
                            data-ai-hint={testimonial.image.imageHint}
                          />
                        )}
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
          <CarouselPrevious className="hidden lg:flex" />
          <CarouselNext className="hidden lg:flex" />
        </Carousel>
      </div>
    </section>
  );
}
