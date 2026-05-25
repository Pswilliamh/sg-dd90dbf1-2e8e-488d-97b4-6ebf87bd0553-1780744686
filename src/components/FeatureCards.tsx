import { Card } from "@/components/ui/card";
import { Scan, CircleDot, Sparkles, Heart, Library } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Scan,
    title: "AI Frequency Analysis",
    description: "Scan any food to reveal its electromagnetic signature, vibrational score in THz, and alkalinity profile through Gemini Vision AI.",
    href: "/scan",
    color: "text-spectrum-violet",
  },
  {
    icon: CircleDot,
    title: "Kingdom Wellness Meridian Mapping",
    description: "Connect food colors to the 12 spiritual energy pathways, divine tribes, brain portals, and Solfeggio frequencies.",
    href: "/meridian",
    color: "text-primary",
  },
  {
    icon: Sparkles,
    title: "SCEPTER Manifestation System",
    description: "7-step Kingdom framework for aligning your spiritual purpose with your vibrational intake through sacred manifestation.",
    href: "/scepter",
    color: "text-accent",
  },
  {
    icon: Heart,
    title: "Spiritual Wellness for Seniors",
    description: "Smart Hydration wisdom for ages 60+, focusing on cellular energy, electrolyte balance, and divine nourishment.",
    href: "/resources#seniors",
    color: "text-spectrum-green",
  },
  {
    icon: Library,
    title: "Wellness Resources",
    description: "Frequency charts, spiritual guides, consciousness podcasts, and downloadable materials for your wellness journey.",
    href: "/resources",
    color: "text-spectrum-blue",
  },
];

export function FeatureCards() {
  return (
    <section className="py-24 relative">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Your <span className="text-primary">Spiritual Wellness</span> Journey
          </h2>
          <p className="text-lg text-muted-foreground">
            Integrate ancient wisdom with modern frequency science for holistic transformation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link key={index} href={feature.href}>
                <Card className="p-8 h-full hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 cursor-pointer group">
                  <div className="space-y-4">
                    <div className={`w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-7 h-7 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-display font-semibold group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}