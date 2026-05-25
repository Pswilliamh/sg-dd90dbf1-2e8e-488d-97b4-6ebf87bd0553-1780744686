import { Card } from "@/components/ui/card";
import { Scan, CircleDot, Sparkles, Heart, Library } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Scan,
    title: "AI Food Frequency Analysis",
    description: "Scan any food to reveal its electromagnetic signature, vibrational score in THz, and alkalinity profile through Gemini Vision AI.",
    href: "/scan",
    color: "text-spectrum-violet",
  },
  {
    icon: CircleDot,
    title: "T.S.S.P.W. Meridian Mapping",
    description: "Connect food colors to the 12 TCM meridians, spiritual gateways, brain portals, and Solfeggio frequencies.",
    href: "/meridian",
    color: "text-spectrum-cyan",
  },
  {
    icon: Sparkles,
    title: "SCEPTER Manifestation System",
    description: "7-step Kingdom framework integrating biblical numerology, elements, and musical notes for aligned manifestation.",
    href: "/scepter",
    color: "text-accent",
  },
  {
    icon: Heart,
    title: "Seniors Wellness Hub",
    description: "Smart Hydration guidance and Pneuma Wellness system emphasizing electrolytes and cellular absorption for those over 60.",
    href: "/resources#seniors",
    color: "text-spectrum-green",
  },
  {
    icon: Library,
    title: "Educational Resources",
    description: "Frequency charts, color diet guides, and podcast episodes covering vibrational science and pH balance.",
    href: "/resources",
    color: "text-spectrum-orange",
  },
];

export function FeatureCards() {
  return (
    <section className="py-24 relative">
      <div className="container">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Explore the <span className="text-primary">Vibrational</span> Science
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Five integrated systems to align your nutritional choices with electromagnetic harmony
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link key={index} href={feature.href}>
                <Card className="p-8 h-full hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 group cursor-pointer">
                  <div className="space-y-4">
                    <div className="inline-flex p-3 rounded-lg bg-muted/50 group-hover:bg-primary/10 transition-colors">
                      <Icon className={`w-8 h-8 ${feature.color}`} />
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