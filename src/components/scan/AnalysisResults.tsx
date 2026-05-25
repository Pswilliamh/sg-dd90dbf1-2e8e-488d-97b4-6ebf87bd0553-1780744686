import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Droplets, Leaf, Sparkles, Zap } from "lucide-react";
import { FrequencyScore } from "./FrequencyScore";
import { SpectrumBar } from "./SpectrumBar";
import { AlkalinityIndicator } from "./AlkalinityIndicator";

interface AnalysisResultsProps {
  onReset: () => void;
}

// Mock analysis data
const mockResults = {
  foodName: "Grilled Salmon with Broccoli & Quinoa",
  frequencyScore: 528.3,
  dominantColors: ["green", "orange", "yellow"],
  ph: 7.8,
  pral: -12.4,
  alkalineLevel: "Highly Alkaline",
  nutrients: [
    { name: "Omega-3", value: "High", color: "text-spectrum-blue" },
    { name: "Vitamin K", value: "Excellent", color: "text-spectrum-green" },
    { name: "Protein", value: "Complete", color: "text-spectrum-orange" },
    { name: "Fiber", value: "Good", color: "text-spectrum-yellow" },
  ],
  vibrationalProperties: [
    "Heart Chakra Activation (Green foods)",
    "Cellular Regeneration (528 Hz resonance)",
    "Anti-inflammatory Response",
    "Metabolic Harmony",
  ],
  narrative: "This meal resonates at 528.3 THz, aligning with the Solfeggio frequency of transformation and miracles. The dominant green spectrum from broccoli activates the Heart Meridian, promoting emotional balance and cellular repair. Salmon's omega-3 profile creates coherent electromagnetic fields that support brain function and reduce systemic inflammation. The quinoa's golden frequency grounds the meal's spiritual properties in physical nourishment, while the alkaline PRAL of -12.4 creates an optimal internal environment for healing and vitality."
};

export function AnalysisResults({ onReset }: AnalysisResultsProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onReset} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Scan Another Food
        </Button>
        <Badge variant="outline" className="gap-2">
          <Sparkles className="w-3 h-3" />
          AI Analysis Complete
        </Badge>
      </div>

      <div className="text-center space-y-2 py-6">
        <h2 className="text-3xl md:text-4xl font-display font-bold">
          {mockResults.foodName}
        </h2>
        <p className="text-muted-foreground">Electromagnetic Frequency Analysis</p>
      </div>

      <FrequencyScore score={mockResults.frequencyScore} />

      <SpectrumBar dominantColors={mockResults.dominantColors} />

      <div className="grid md:grid-cols-2 gap-6">
        <AlkalinityIndicator 
          ph={mockResults.ph}
          pral={mockResults.pral}
          level={mockResults.alkalineLevel}
        />

        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-spectrum-green" />
            <h3 className="text-lg font-display font-semibold">Nutrient Profile</h3>
          </div>
          <div className="space-y-3">
            {mockResults.nutrients.map((nutrient, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="text-muted-foreground">{nutrient.name}</span>
                <span className={`font-semibold ${nutrient.color}`}>
                  {nutrient.value}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-display font-semibold">Vibrational Properties</h3>
        </div>
        <ul className="space-y-2">
          {mockResults.vibrationalProperties.map((prop, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span className="text-muted-foreground">{prop}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6 md:p-8 bg-card/50 border-primary/20">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-display font-semibold">Holistic Analysis</h3>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            {mockResults.narrative}
          </p>
        </div>
      </Card>
    </div>
  );
}