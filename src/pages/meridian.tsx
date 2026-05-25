import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CircleDot, Sparkles } from "lucide-react";

const meridians = [
  {
    name: "Lung Meridian",
    tribe: "Reuben",
    element: "Metal",
    color: "White",
    frequency: "741 Hz",
    portal: "Frontal Lobe",
    foods: "Garlic, onions, white mushrooms, cauliflower",
    affirmation: "I breathe in divine clarity and exhale all that no longer serves me."
  },
  {
    name: "Large Intestine Meridian",
    tribe: "Simeon",
    element: "Metal",
    color: "White",
    frequency: "741 Hz",
    portal: "Frontal Lobe",
    foods: "Apples, pears, white beans, rice",
    affirmation: "I release the past with grace and embrace renewal."
  },
  {
    name: "Stomach Meridian",
    tribe: "Gad",
    element: "Earth",
    color: "Yellow",
    frequency: "528 Hz",
    portal: "Solar Plexus",
    foods: "Squash, corn, yellow peppers, pineapple",
    affirmation: "I digest life's experiences with wisdom and nourishment."
  },
  {
    name: "Spleen Meridian",
    tribe: "Ephraim",
    element: "Earth",
    color: "Yellow",
    frequency: "528 Hz",
    portal: "Solar Plexus",
    foods: "Sweet potato, carrots, turmeric, mango",
    affirmation: "I transform nourishment into radiant vitality."
  },
  {
    name: "Heart Meridian",
    tribe: "Judah",
    element: "Fire",
    color: "Red",
    frequency: "639 Hz",
    portal: "Heart Center",
    foods: "Strawberries, tomatoes, red peppers, watermelon",
    affirmation: "My heart radiates love and divine connection."
  },
  {
    name: "Small Intestine Meridian",
    tribe: "Issachar",
    element: "Fire",
    color: "Red",
    frequency: "639 Hz",
    portal: "Heart Center",
    foods: "Raspberries, cherries, beets, red cabbage",
    affirmation: "I discern truth and absorb only what elevates my spirit."
  },
  {
    name: "Bladder Meridian",
    tribe: "Zebulun",
    element: "Water",
    color: "Blue/Black",
    frequency: "396 Hz",
    portal: "Sacral Center",
    foods: "Blueberries, blackberries, eggplant, black beans",
    affirmation: "I release fear and flow with divine timing."
  },
  {
    name: "Kidney Meridian",
    tribe: "Benjamin",
    element: "Water",
    color: "Blue/Black",
    frequency: "396 Hz",
    portal: "Sacral Center",
    foods: "Black sesame, seaweed, dark grapes, plums",
    affirmation: "I am grounded in ancient wisdom and spiritual strength."
  },
  {
    name: "Pericardium Meridian",
    tribe: "Manasseh",
    element: "Fire",
    color: "Red",
    frequency: "639 Hz",
    portal: "Heart Shield",
    foods: "Pomegranate, cranberries, red lentils",
    affirmation: "I protect my sacred heart while staying open to love."
  },
  {
    name: "Triple Warmer Meridian",
    tribe: "Asher",
    element: "Fire",
    color: "Orange",
    frequency: "417 Hz",
    portal: "Endocrine System",
    foods: "Oranges, carrots, sweet potato, papaya",
    affirmation: "My inner fire harmonizes body, mind, and spirit."
  },
  {
    name: "Gallbladder Meridian",
    tribe: "Naphtali",
    element: "Wood",
    color: "Green",
    frequency: "852 Hz",
    portal: "Third Eye",
    foods: "Kale, spinach, green beans, kiwi",
    affirmation: "I make decisions with courage and spiritual clarity."
  },
  {
    name: "Liver Meridian",
    tribe: "Dan",
    element: "Wood",
    color: "Green",
    frequency: "852 Hz",
    portal: "Pineal Gland",
    foods: "Broccoli, avocado, celery, cucumber",
    affirmation: "I cleanse my spirit and renew my divine vision."
  }
];

export default function MeridianPage() {
  return (
    <>
      <SEO 
        title="T.S.S.P.W. Meridian Mapping | Life Frequency.AI"
        description="Connect food colors to the 12 TCM meridians, spiritual gateways, and manifestation affirmations."
      />
      <Navigation />
      <main className="min-h-screen py-20">
        <div className="container space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <CircleDot className="w-8 h-8 text-primary" />
              <Badge variant="outline" className="text-accent border-accent">
                T.S.S.P.W. System
              </Badge>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Meridian Mapping
            </h1>
            <p className="text-xl text-muted-foreground">
              The Twelve Spiritual Spiritual Pathways Wellness system connects food colors to TCM meridians, the 12 Tribes of Israel, brain portals, and Solfeggio frequencies for complete vibrational alignment.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {meridians.map((meridian, index) => (
              <Card key={index} className="p-6 space-y-4 border-border/50 hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-1">{meridian.name}</h3>
                    <p className="text-sm text-muted-foreground">Tribe of {meridian.tribe}</p>
                  </div>
                  <Sparkles className="w-5 h-5 text-accent" />
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Element:</span>
                    <span className="font-medium">{meridian.element}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Color:</span>
                    <span className="font-medium">{meridian.color}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Frequency:</span>
                    <span className="font-mono text-accent">{meridian.frequency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Portal:</span>
                    <span className="font-medium">{meridian.portal}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/50">
                  <p className="text-sm text-muted-foreground mb-2">Resonant Foods:</p>
                  <p className="text-sm">{meridian.foods}</p>
                </div>

                <div className="pt-3 border-t border-border/50">
                  <p className="text-sm italic text-primary/90">"{meridian.affirmation}"</p>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-8 bg-card/50 border-primary/20">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h2 className="font-display text-2xl font-semibold">How to Use Meridian Mapping</h2>
              <p className="text-muted-foreground">
                Scan your meals with our AI analyzer to discover which meridians and spiritual gateways your food activates. 
                Use the affirmations during meals to align your consciousness with the vibrational frequency of your nourishment.
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                Each food color corresponds to specific TCM meridians, biblical tribes, brain portals, and Solfeggio frequencies, 
                creating a complete system for spiritual-physical wellness alignment.
              </p>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}