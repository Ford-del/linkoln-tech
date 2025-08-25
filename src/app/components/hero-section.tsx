"use client"

import { Button } from "@/components/ui/button"
import { Car, Home, ArrowRight } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/luxury-black-car-on-modern-city-street-at-sunset-w (1).png"
          alt="Luxury transportation and smart home technology"
          className="w-full h-full object-cover"
          layout="fill"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Flexible Car Rentals, VIP Movement & Smart Home Solutions
        </h1>
        <p className="text-xl sm:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
          Convenient, reliable, and innovative services for individuals and businesses in Lagos
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-3 text-lg">
            <Car className="mr-2 h-5 w-5" />
            Book a Car
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg bg-transparent"
          >
            <Home className="mr-2 h-5 w-5" />
            Explore Smart Home Solutions
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-white/80">
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">500+</div>
            <div className="text-sm">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">24/7</div>
            <div className="text-sm">Support</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">5+</div>
            <div className="text-sm">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  )
}
