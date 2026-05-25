import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { FeatureCards } from "@/components/FeatureCards";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SEO
        title="Life Frequency.AI - Align Your Vibration with Your Nutrition"
        description="Bridge nutritional science and vibrational frequency through AI-powered food analysis, TCM meridian mapping, and sacred manifestation. Presented by The Institute Of Pneumatology Dimensional Sciences."
        image="/og-image.png"
      />
      <Navigation />
      <main>
        <Hero />
        <FeatureCards />
      </main>
      <Footer />
    </>
  );
}