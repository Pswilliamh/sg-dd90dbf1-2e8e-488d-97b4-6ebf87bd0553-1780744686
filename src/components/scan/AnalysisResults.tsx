import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, Sparkles, ExternalLink } from "lucide-react";
import { FrequencyScore } from "./FrequencyScore";
import { SpectrumBar } from "./SpectrumBar";
import { AlkalinityIndicator } from "./AlkalinityIndicator";
import Link from "next/link";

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
        <h3 className="text-xl font-display font-semibold">Vibrational Profile</h3>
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
        <h3 className="text-xl font-display font-semibold">Spiritual Properties</h3>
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
        <h3 className="text-xl font-display font-semibold">Frequency Wellness Insights</h3>
        <p className="text-muted-foreground leading-relaxed">
          {results.narrative}
        </p>
      </Card>

      {/* Next Steps - Kingdom Wellness Links */}
      <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <Sparkles className="w-12 h-12 mx-auto text-accent" />
            <h3 className="text-2xl font-display font-semibold">Deepen Your Wellness Journey</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore how these frequencies align with your spiritual energy pathways and divine purpose
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 glow-accent">
              <Link href="/meridian">
                <Sparkles className="w-5 h-5 mr-2" />
                Kingdom Wellness Meridian Mapping
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="outline" className="border-accent hover:bg-accent/10">
              <a href="https://3000-cf3ec784-21d3-4712-a939-d6c3326ed60b.softgen.dev/" target="_blank" rel="noopener noreferrer">
                The Book of Life
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}