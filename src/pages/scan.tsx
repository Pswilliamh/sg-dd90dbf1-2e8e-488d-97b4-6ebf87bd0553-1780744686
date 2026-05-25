import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ScanInterface } from "@/components/scan/ScanInterface";

export default function ScanPage() {
  return (
    <>
      <SEO
        title="AI Food Frequency Scanner - Life Frequency.AI"
        description="Upload food photos or describe meals to reveal electromagnetic signatures, vibrational frequencies, and alkaline-acid balance through advanced AI analysis."
      />
      <Navigation />
      <main className="min-h-screen py-20">
        <ScanInterface />
      </main>
      <Footer />
    </>
  );
}