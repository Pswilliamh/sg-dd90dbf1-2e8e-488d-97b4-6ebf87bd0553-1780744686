import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

const steps = [
  {
    letter: "S",
    name: "See It",
    tribe: "Reuben",
    element: "Water",
    note: "Do",
    description: "Visualize your desired outcome with crystal clarity. See yourself already living in the manifestation.",
    practice: "Close your eyes and create a vivid mental image of your goal. Engage all senses—what do you see, hear, feel, smell, and taste in this reality?"
  },
  {
    letter: "C",
    name: "Collect It",
    tribe: "Simeon",
    element: "Fire",
    note: "Re",
    description: "Gather evidence and resources that align with your vision. Collect experiences, knowledge, and materials.",
    practice: "Create a vision board, journal your insights, gather tools and information. Build a tangible collection of elements supporting your manifestation."
  },
  {
    letter: "E",
    name: "Expect It",
    tribe: "Levi",
    element: "Earth",
    note: "Mi",
    description: "Cultivate unwavering expectation. Know with certainty that your manifestation is already in motion.",
    practice: "Write affirmations in present tense. Feel the emotions of having already received. Replace doubt with divine expectation."
  },
  {
    letter: "P",
    name: "Project It",
    tribe: "Judah",
    element: "Air",
    note: "Fa",
    description: "Broadcast your intention into the quantum field. Project your vision outward with energetic clarity.",
    practice: "Speak your desires aloud. Share your vision with trusted confidants. Create public declarations of your intention."
  },
  {
    letter: "T",
    name: "Think It",
    tribe: "Dan",
    element: "Ether",
    note: "Sol",
    description: "Align your thoughts with your manifestation. Think from the end result, not about the end result.",
    practice: "Monitor your thought patterns. Replace limiting beliefs with empowering ones. Think as if you already are who you're becoming."
  },
  {
    letter: "E",
    name: "Embody It",
    tribe: "Naphtali",
    element: "Spirit",
    note: "La",
    description: "Become the physical embodiment of your manifestation. Act, speak, and carry yourself as the version who has already achieved.",
    practice: "Dress for success. Move with confidence. Adopt the habits and behaviors of your future self. Be the change."
  },
  {
    letter: "R",
    name: "Release It",
    tribe: "Gad",
    element: "Light",
    note: "Ti",
    description: "Surrender attachment to the outcome. Trust divine timing. Release control and allow the universe to orchestrate.",
    practice: "Let go of anxiety and need. Practice gratitude for what is. Trust that what's meant for you will find you. Detach from how and when."
  }
];

export default function ScepterPage() {
  return (
    <>
      <SEO 
        title="SCEPTER Manifestation System | Life Frequency.AI"
        description="The 7-step Kingdom Manifestation framework integrating biblical numerology, elements, and spiritual alignment."
      />
      <Navigation />
      <main className="min-h-screen py-20">
        <div className="container space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-accent" />
              <Badge variant="outline" className="text-accent border-accent">
                Kingdom Manifestation
              </Badge>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
              The SCEPTER System
            </h1>
            <p className="text-xl text-muted-foreground">
              A sacred 7-step framework for manifesting your Kingdom purpose. Each step corresponds to a biblical tribe, natural element, and musical note for complete spiritual-physical alignment.
            </p>
          </div>

          <div className="space-y-6">
            {steps.map((step, index) => (
              <Card key={index} className="p-6 md:p-8 border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                      <span className="font-display text-3xl font-bold text-background">{step.letter}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold mb-2">{step.name}</h3>
                      <div className="flex flex-wrap gap-3 mb-3">
                        <Badge variant="secondary" className="text-xs">
                          Tribe: {step.tribe}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          Element: {step.element}
                        </Badge>
                        <Badge variant="secondary" className="text-xs font-mono">
                          Note: {step.note}
                        </Badge>
                      </div>
                      <p className="text-lg text-foreground/90">{step.description}</p>
                    </div>

                    <div className="pt-4 border-t border-border/50">
                      <p className="text-sm font-semibold text-primary mb-2">Practice:</p>
                      <p className="text-muted-foreground">{step.practice}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-8 bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h2 className="font-display text-2xl font-semibold">The Power of Seven</h2>
              <p className="text-muted-foreground">
                Seven represents spiritual perfection and divine completion in biblical numerology. The SCEPTER system 
                harnesses this sacred number to create a complete manifestation cycle that aligns your intention with 
                Kingdom purpose.
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                Each step builds upon the previous, creating a spiritual-energetic momentum that transforms vision into reality. 
                Use this framework daily to align your consciousness with divine manifestation principles.
              </p>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}