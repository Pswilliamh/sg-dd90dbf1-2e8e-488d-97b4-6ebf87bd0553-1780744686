import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download } from "lucide-react";
import { FrequencyScore } from "./FrequencyScore";
import { SpectrumBar } from "./SpectrumBar";
import { AlkalinityIndicator } from "./AlkalinityIndicator";

interface AnalysisResultsProps {
  onReset: () => void;
}

export function AnalysisResults({ onReset }: AnalysisResultsProps) {
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    // Load results from sessionStorage
    const stored = sessionStorage.getItem("analysisResult");
    if (stored) {
      setResults(JSON.parse(stored));
    }
  }, []);

  if (!results) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Loading analysis...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onReset} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          New Scan
        </Button>
        <h2 className="text-2xl font-display font-semibold">{results.foodName}</h2>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </div>

      {/* Main Score */}
      <FrequencyScore score={results.frequencyScore} />

      {/* Spectrum & Alkalinity */}
      <div className="grid md:grid-cols-2 gap-6">
        <SpectrumBar dominantColors={results.dominantColors} />
        <AlkalinityIndicator 
          ph={results.phBalance} 
          pral={results.pralScore} 
          level={results.pralScore < 0 ? "Alkaline" : "Acidic"}
        />
      </div>

      {/* Nutrient Profile */}
      <Card className="p-8 space-y-6">
        <h3 className="text-xl font-display font-semibold">Nutrient Profile</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {results.nutrients.map((nutrient: any, index: number) => (
            <div key={index} className="space-y-1">
              <p className="text-sm text-muted-foreground">{nutrient.name}</p>
              <p className="text-lg font-semibold font-mono">{nutrient.value}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Vibrational Properties */}
      <Card className="p-8 space-y-6">
        <h3 className="text-xl font-display font-semibold">Vibrational Properties</h3>
        <div className="flex flex-wrap gap-2">
          {results.vibrationalProperties.map((property: string, index: number) => (
            <Badge key={index} variant="outline" className="px-4 py-2 text-sm">
              {property}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Holistic Analysis */}
      <Card className="p-8 space-y-4 bg-gradient-to-br from-card to-muted/30">
        <h3 className="text-xl font-display font-semibold">Holistic Analysis</h3>
        <p className="text-muted-foreground leading-relaxed">
          {results.narrative}
        </p>
      </Card>
    </div>
  );
}