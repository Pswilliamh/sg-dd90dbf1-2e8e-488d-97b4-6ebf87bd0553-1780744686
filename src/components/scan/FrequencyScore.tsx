import { Card } from "@/components/ui/card";
import { Waves } from "lucide-react";

interface FrequencyScoreProps {
  score: number;
}

export function FrequencyScore({ score }: FrequencyScoreProps) {
  return (
    <Card className="p-8 text-center space-y-4 bg-gradient-to-br from-card to-primary/5 border-primary/30">
      <div className="flex items-center justify-center gap-2 text-primary">
        <Waves className="w-6 h-6" />
        <span className="text-sm font-semibold uppercase tracking-wider">Frequency Score</span>
      </div>
      <div className="space-y-2">
        <div className="text-6xl md:text-7xl font-display font-bold bg-gradient-to-r from-spectrum-violet via-primary to-spectrum-cyan bg-clip-text text-transparent">
          {score}
        </div>
        <div className="text-2xl font-mono text-muted-foreground">THz</div>
      </div>
      <p className="text-sm text-muted-foreground max-w-md mx-auto">
        Resonating at the Solfeggio frequency of transformation and DNA repair
      </p>
    </Card>
  );
}