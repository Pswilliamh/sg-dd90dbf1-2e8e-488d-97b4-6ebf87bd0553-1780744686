import { Card } from "@/components/ui/card";
import { Droplets } from "lucide-react";

interface AlkalinityIndicatorProps {
  ph: number;
  pral: number;
  level: string;
}

export function AlkalinityIndicator({ ph, pral, level }: AlkalinityIndicatorProps) {
  const getPHColor = (ph: number) => {
    if (ph >= 7.5) return "text-spectrum-green";
    if (ph >= 7.0) return "text-spectrum-cyan";
    if (ph >= 6.5) return "text-spectrum-yellow";
    return "text-spectrum-orange";
  };

  const getPRALColor = (pral: number) => {
    if (pral < -10) return "text-spectrum-green";
    if (pral < 0) return "text-spectrum-cyan";
    if (pral < 10) return "text-spectrum-yellow";
    return "text-spectrum-orange";
  };

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center gap-2">
        <Droplets className="w-5 h-5 text-spectrum-cyan" />
        <h3 className="text-lg font-display font-semibold">Alkalinity Balance</h3>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-sm text-muted-foreground">pH Level</span>
            <span className={`text-2xl font-bold font-mono ${getPHColor(ph)}`}>
              {ph.toFixed(1)}
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-spectrum-red via-spectrum-yellow to-spectrum-green transition-all"
              style={{ width: `${((ph - 5) / 4) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-sm text-muted-foreground">PRAL Score</span>
            <span className={`text-2xl font-bold font-mono ${getPRALColor(pral)}`}>
              {pral > 0 ? '+' : ''}{pral.toFixed(1)}
            </span>
          </div>
          <div className="text-xs text-muted-foreground">
            Potential Renal Acid Load
          </div>
        </div>

        <div className="pt-2 border-t border-border">
          <div className="inline-block px-3 py-1 rounded-full bg-spectrum-green/10 border border-spectrum-green/30">
            <span className="text-sm font-semibold text-spectrum-green">{level}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}