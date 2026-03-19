import {
  BookingBanner,
  ContactMap,
  FaqSection,
  HeroSection,
  IntroSection,
  ServicesPreview,
  StorySection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesPreview />
      <BookingBanner />
      <StorySection />
      <FaqSection />
      <ContactMap />
    </>
  );
}
