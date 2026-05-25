import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

const meridians = [
  {
    name: "Lung Meridian",
    tribe: "Reuben, the region of insight",
    element: "Metal",
    color: "White/Silver",
    frequency: "396 Hz",
    brainPortal: "Frontal Lobe",
    foods: "Onions, garlic, white mushrooms, cauliflower, radishes",
    affirmation: "I breathe in divine clarity and exhale limitation. My insight expands with every breath.",
  },
  {
    name: "Large Intestine Meridian",
    tribe: "Simeon, the region of resonance",
    element: "Metal",
    color: "White",
    frequency: "417 Hz",
    brainPortal: "Parietal Lobe",
    foods: "Pears, turnips, daikon, parsnips, white beans",
    affirmation: "I release what no longer serves me. My resonance aligns with divine frequency.",
  },
  {
    name: "Stomach Meridian",
    tribe: "Gad, the region of distribution",
    element: "Earth",
    color: "Yellow/Orange",
    frequency: "528 Hz",
    brainPortal: "Temporal Lobe",
    foods: "Sweet potato, corn, squash, millet, oranges, carrots",
    affirmation: "I receive divine nourishment. Distribution flows through me with sacred order.",
  },
  {
    name: "Spleen Meridian",
    tribe: "Ephraim, the region of production",
    element: "Earth",
    color: "Yellow",
    frequency: "639 Hz",
    brainPortal: "Hippocampus",
    foods: "Dates, figs, carrots, pumpkin, butternut squash",
    affirmation: "My production manifests divine abundance. I transform energy into sacred purpose.",
  },
  {
    name: "Heart Meridian",
    tribe: "Judah, the region of wellness",
    element: "Fire",
    color: "Red",
    frequency: "528 Hz",
    brainPortal: "Pineal Gland",
    foods: "Tomatoes, strawberries, red peppers, watermelon, pomegranate",
    affirmation: "Wellness radiates from my center. My heart beats with divine love and purpose.",
  },
  {
    name: "Small Intestine Meridian",
    tribe: "Issachar, the region of time",
    element: "Fire",
    color: "Red/Pink",
    frequency: "741 Hz",
    brainPortal: "Cerebellum",
    foods: "Raspberries, beets, red lentils, goji berries",
    affirmation: "I honor divine timing. Time unfolds perfectly for my highest good.",
  },
  {
    name: "Bladder Meridian",
    tribe: "Zebulun, the region of wealth",
    element: "Water",
    color: "Blue/Black",
    frequency: "852 Hz",
    brainPortal: "Occipital Lobe",
    foods: "Blueberries, blackberries, black beans, sea vegetables, eggplant",
    affirmation: "Wealth flows to me effortlessly. I am a vessel of divine abundance.",
  },
  {
    name: "Kidney Meridian",
    tribe: "Benjamin, the region of power",
    element: "Water",
    color: "Blue/Black",
    frequency: "963 Hz",
    brainPortal: "Brain Stem",
    foods: "Black sesame, kidney beans, blueberries, seaweed",
    affirmation: "Divine power flows through me. I am grounded in infinite strength.",
  },
  {
    name: "Pericardium Meridian",
    tribe: "Manasseh, the region of restoration",
    element: "Fire",
    color: "Red/Purple",
    frequency: "528 Hz",
    brainPortal: "Amygdala",
    foods: "Grapes, plums, purple cabbage, acai",
    affirmation: "I am restored to wholeness. Divine healing flows through every cell.",
  },
  {
    name: "Triple Warmer Meridian",
    tribe: "Asher, the region of abundance",
    element: "Fire",
    color: "Orange/Red",
    frequency: "639 Hz",
    brainPortal: "Hypothalamus",
    foods: "Papaya, mango, cantaloupe, apricots, sweet peppers",
    affirmation: "Abundance surrounds me. I overflow with divine blessings.",
  },
  {
    name: "Gallbladder Meridian",
    tribe: "Naphtali, the region of convergence",
    element: "Wood",
    color: "Green",
    frequency: "396 Hz",
    brainPortal: "Thalamus",
    foods: "Leafy greens, broccoli, kale, spirulina, green tea, avocado",
    affirmation: "All paths converge in divine purpose. I walk in alignment with sacred direction.",
  },
  {
    name: "Liver Meridian",
    tribe: "Dan, the region of equality",
    element: "Wood",
    color: "Green",
    frequency: "417 Hz",
    brainPortal: "Pituitary Gland",
    foods: "Spinach, celery, cucumber, green apples, lime",
    affirmation: "Divine equality flows through all. I honor balance in all things.",
  },
];

export default function Meridian() {
  return (
    <>
      <SEO
        title="Kingdom Wellness Meridian Mapping - Life Frequency.AI"
        description="Explore the 12 spiritual energy pathways connecting food frequencies to divine purpose"
      />
      <Navigation />
      <main className="min-h-screen py-20">
        <div className="container">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <h1 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Kingdom Wellness Meridian Mapping
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover how food frequencies align with the 12 spiritual energy pathways, divine regions, and sacred brain portals
            </p>
          </div>

          {/* How to Use */}
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <div className="flex items-start gap-4">
              <Sparkles className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
              <div className="space-y-3">
                <h2 className="text-xl font-display font-semibold">Using Kingdom Wellness Mapping</h2>
                <p className="text-muted-foreground leading-relaxed">
                  After scanning your food, identify its dominant colors on the electromagnetic spectrum. 
                  Match those colors to the corresponding meridian regions below to understand which spiritual 
                  pathways and brain portals are activated by your meal. Each region connects to specific 
                  Solfeggio frequencies and divine purposes.
                </p>
              </div>
            </div>
          </Card>

          {/* Meridian Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {meridians.map((meridian, index) => (
              <Card key={index} className="p-6 space-y-4 hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-display font-semibold mb-1">{meridian.name}</h3>
                    <p className="text-sm text-accent font-medium">{meridian.tribe}</p>
                  </div>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                    {meridian.element}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Color Frequency:</span>
                    <span className="font-semibold">{meridian.color}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Solfeggio:</span>
                    <span className="font-mono font-semibold">{meridian.frequency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Brain Portal:</span>
                    <span className="font-semibold">{meridian.brainPortal}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-2">Resonant Foods:</p>
                  <p className="text-sm">{meridian.foods}</p>
                </div>

                <div className="pt-3 border-t border-border bg-muted/30 -mx-6 -mb-6 px-6 py-4 rounded-b-lg">
                  <p className="text-xs text-muted-foreground mb-2">Kingdom Affirmation:</p>
                  <p className="text-sm italic leading-relaxed">{meridian.affirmation}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}