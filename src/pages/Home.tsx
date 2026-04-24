import { HeroSection } from '../components/home/HeroSection';
import { HighlightsSection } from '../components/home/HighlightsSection';
import { CoursesSection } from '../components/home/CoursesSection';
import { EnrollmentStepsSection } from '../components/home/EnrollmentStepsSection';
import { GallerySection } from '../components/home/GallerySection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { ContactSection } from '../components/home/ContactSection';
import { ImageCarouselSection } from '../components/home/ImageCarouselSection';
import { AboutSection } from '../components/home/AboutSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <HighlightsSection />
      <AboutSection />
      <ImageCarouselSection />
      <CoursesSection />
      <EnrollmentStepsSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
