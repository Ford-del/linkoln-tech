import { AboutSection } from "./components/about-section";
import { BookingSection } from "./components/booking-section";
import { ContactSection } from "./components/contact-section";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { HeroSection } from "./components/hero-section";
import { TestimonialsSection } from "./components/testimonials-section";
import { WhyChooseSection } from "./components/why-choose-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <BookingSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
