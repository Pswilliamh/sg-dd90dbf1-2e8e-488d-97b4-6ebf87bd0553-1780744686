import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Headphones, Heart, Library, Download } from "lucide-react";

const guides = [
  {
    title: "Food Frequency Profiles",
    description: "Comprehensive electromagnetic spectrum analysis of common foods, their vibrational signatures, and spiritual properties.",
    pdfPath: "/Expanded_Food_Frequency_Profiles_for_Frequency.pdf",
  },
  {
    title: "Meridian Frequency Mapping",
    description: "Complete guide to the 12 TCM meridians, their associated tribes, brain portals, Solfeggio frequencies, and resonant foods.",
    pdfPath: "/Meridian_Frequency_Mapping_Grok.pdf",
  },
];

const resources = {
  guides: [
    {
      title: "Complete Food Frequency Chart",
      description: "Electromagnetic spectrum analysis for 200+ foods with THz ratings, color mappings, and meridian associations.",
      category: "Chart",
      icon: FileText,
    },
    {
      title: "Eat the Rainbow Color Diet Guide",
      description: "Interactive guide to vibrational eating organized by color spectrum with daily meal planning templates.",
      category: "Guide",
      icon: FileText,
    },
    {
      title: "T.S.S.P.W. Meridian Reference",
      description: "Complete mapping of the 12 meridians to tribes, brain portals, Solfeggio frequencies, and healing foods.",
      category: "Reference",
      icon: FileText,
    },
    {
      title: "SCEPTER Manifestation Workbook",
      description: "7-step guided journal with prompts, affirmations, and tracking sheets for Kingdom manifestation practice.",
      category: "Workbook",
      icon: FileText,
    }
  ],
  podcasts: [
    {
      title: "The Science of Food Frequencies",
      description: "Understanding electromagnetic spectrum analysis and how food vibration affects cellular health.",
      duration: "42 min",
    },
    {
      title: "pH Balance & Spiritual Wellness",
      description: "Deep dive into alkaline eating, PRAL scores, and the metaphysical significance of pH in the body.",
      duration: "38 min",
    },
    {
      title: "Meridian Wisdom: Ancient & Modern",
      description: "Bridging Traditional Chinese Medicine with quantum biology and vibrational nutrition science.",
      duration: "51 min",
    }
  ],
  seniors: {
    title: "Smart Hydration for Seniors (60+)",
    description: "The Pneuma Wellness approach to cellular hydration emphasizing electrolytes, mineral salts, and structured water over plain H2O.",
    topics: [
      "Why plain water isn't enough after 60",
      "Electrolyte-rich food sources (coconut water, bone broth, mineral salts)",
      "Cellular absorption & structured water science",
      "Hydration timing for optimal nutrient delivery",
      "Signs of proper vs. improper hydration in aging bodies"
    ]
  }
};

export default function ResourcesPage() {
  return (
    <>
      <SEO 
        title="Educational Resources | Life Frequency.AI"
        description="Downloadable frequency charts, wellness guides, podcasts, and seniors hydration resources."
      />
      <Navigation />
      <main className="min-h-screen py-20">
        <div className="container space-y-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
            <div className="max-w-2xl text-center md:text-left space-y-4">
              <h1 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Educational Resources
              </h1>
              <p className="text-lg text-muted-foreground">
                Deepen your understanding of vibrational nutrition, frequency science, and spiritual wellness
              </p>
            </div>
            
            {/* Kingdom Embassy Logo */}
            <div className="flex-shrink-0">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-64 h-64 md:w-80 md:h-80 object-contain"
              >
                <source src="/NEW_KE-LOGO.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

          <section className="space-y-6">
            <h2 className="font-display text-3xl font-semibold">Downloadable Guides & Charts</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {resources.guides.map((guide, index) => (
                <Card key={index} className="p-6 space-y-4 border-border/50 hover:border-primary/50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <guide.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-display text-xl font-semibold">{guide.title}</h3>
                        <Badge variant="secondary" className="text-xs">{guide.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{guide.description}</p>
                    </div>
                  </div>
                  <Button className="w-full" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </Card>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <Headphones className="w-6 h-6 text-accent" />
              <h2 className="font-display text-3xl font-semibold">Featured Podcasts</h2>
            </div>
            <div className="grid gap-4">
              {resources.podcasts.map((podcast, index) => (
                <Card key={index} className="p-6 border-border/50 hover:border-accent/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-semibold mb-2">{podcast.title}</h3>
                      <p className="text-sm text-muted-foreground">{podcast.description}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-mono text-muted-foreground">{podcast.duration}</span>
                      <Button variant="outline" size="sm">
                        Listen Now
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6 text-primary" />
              <h2 className="font-display text-3xl font-semibold">Seniors Wellness Hub</h2>
            </div>
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <div className="max-w-3xl">
                <h3 className="font-display text-2xl font-semibold mb-3">{resources.seniors.title}</h3>
                <p className="text-lg text-muted-foreground mb-6">{resources.seniors.description}</p>
                
                <div className="space-y-3 mb-6">
                  <p className="font-semibold text-primary">Key Topics:</p>
                  <ul className="space-y-2">
                    {resources.seniors.topics.map((topic, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span className="text-muted-foreground">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button className="glow-accent">
                  <Download className="w-4 h-4 mr-2" />
                  Download Complete Guide
                </Button>
              </div>
            </Card>
          </section>

          <Card className="p-8 bg-card/50 border-accent/20 text-center">
            <p className="text-sm text-muted-foreground">
              All resources are provided for educational purposes only and do not constitute medical advice. 
              Consult with healthcare professionals regarding your specific health needs.
            </p>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}