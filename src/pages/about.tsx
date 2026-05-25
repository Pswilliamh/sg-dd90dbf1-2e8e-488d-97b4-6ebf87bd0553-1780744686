import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Heart, Brain, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <SEO 
        title="About Life Frequency.AI | Institute Of Pneumatology Dimensional Sciences"
        description="Learn about our mission to bridge spiritual wisdom with nutritional science through vibrational frequency analysis."
      />
      <Navigation />
      <main className="min-h-screen py-20">
        <div className="container space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-accent border-accent mb-4">
              Presented by The Institute Of Pneumatology Dimensional Sciences
            </Badge>
            <h1 className="font-display text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              About Life Frequency.AI
            </h1>
            <p className="text-xl text-muted-foreground">
              A cutting-edge spiritual-scientific wellness platform designed to bridge the gap between nutritional science and vibrational frequency.
            </p>
          </div>

          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="font-display text-3xl font-semibold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We empower individuals to align their dietary choices with their body's electromagnetic field and spiritual purpose. 
                By combining ancient wisdom from Traditional Chinese Medicine with modern AI technology and biblical numerology, 
                we've created a comprehensive system for holistic wellness.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Life Frequency.AI analyzes the vibrational signature of foods through the electromagnetic color spectrum, 
                providing insights into how your nutrition affects your physical health, energetic balance, and spiritual alignment.
              </p>
            </div>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6 space-y-4 border-border/50">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold">Scientific Foundation</h3>
              <p className="text-muted-foreground">
                Our AI-powered analysis uses Gemini Vision to calculate food frequency scores based on electromagnetic spectrum data, 
                pH balance (PRAL), and nutrient profiles—grounded in measurable scientific principles.
              </p>
            </Card>

            <Card className="p-6 space-y-4 border-border/50">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold">Spiritual Integration</h3>
              <p className="text-muted-foreground">
                We honor the ancient wisdom of TCM's 12 meridians, the biblical 12 Tribes, Solfeggio healing frequencies, 
                and sacred geometry to create a complete spiritual-physical wellness framework.
              </p>
            </Card>

            <Card className="p-6 space-y-4 border-border/50">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold">Vibrational Nutrition</h3>
              <p className="text-muted-foreground">
                Everything vibrates at a specific frequency measured in Terahertz (THz). By understanding the vibrational signature of foods, 
                you can make choices that resonate with your desired energetic state and health goals.
              </p>
            </Card>

            <Card className="p-6 space-y-4 border-border/50">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold">Holistic Wellness</h3>
              <p className="text-muted-foreground">
                Our SCEPTER manifestation system and T.S.S.P.W. meridian mapping provide practical tools for aligning your 
                physical nutrition with your spiritual intentions and Kingdom purpose.
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-card/50 border-border/50">
            <div className="max-w-3xl mx-auto space-y-4">
              <h2 className="font-display text-2xl font-semibold">The Institute Of Pneumatology Dimensional Sciences</h2>
              <p className="text-muted-foreground">
                A pioneering research organization dedicated to exploring the intersection of spiritual consciousness, 
                quantum biology, and vibrational medicine. Our work integrates biblical wisdom, ancient healing traditions, 
                and cutting-edge technology to advance human wellness.
              </p>
              <div className="pt-4 border-t border-border/50">
                <p className="text-sm text-muted-foreground text-center">
                  Sponsored by Kingdom of Heaven Embassy 2025-2026
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-destructive/10 border-destructive/20">
            <div className="max-w-3xl mx-auto">
              <h3 className="font-semibold mb-2">Important Disclaimer</h3>
              <p className="text-sm text-muted-foreground">
                This application is for educational and personal wellness exploration only. It does not provide medical or 
                professional nutritional advice. The information presented here should not be used to diagnose, treat, cure, 
                or prevent any disease. Always consult with a qualified physician or healthcare professional concerning your health needs.
              </p>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}