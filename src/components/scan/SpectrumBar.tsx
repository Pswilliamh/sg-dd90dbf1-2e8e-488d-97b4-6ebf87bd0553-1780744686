import { Card } from "@/components/ui/card";
import { Activity } from "lucide-react";

interface SpectrumBarProps {
  dominantColors: string[];
}

const colorMap: Record<string, { name: string; class: string; position: string }> = {
  red: { name: "Red", class: "bg-spectrum-red", position: "0%" },
  orange: { name: "Orange", class: "bg-spectrum-orange", position: "16.67%" },
  yellow: { name: "Yellow", class: "bg-spectrum-yellow", position: "33.33%" },
  green: { name: "Green", class: "bg-spectrum-green", position: "50%" },
  cyan: { name: "Cyan", class: "bg-spectrum-cyan", position: "66.67%" },
  blue: { name: "Blue", class: "bg-spectrum-blue", position: "83.33%" },
  violet: { name: "Violet", class: "bg-spectrum-violet", position: "100%" },
};

export function SpectrumBar({ dominantColors }: SpectrumBarProps) {
  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center gap-2">
        <Activity className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-display font-semibold">Electromagnetic Signature</h3>
      </div>
      
      <div className="relative h-16 rounded-lg overflow-hidden frequency-gradient">
        {dominantColors.map((color, idx) => {
          const colorInfo = colorMap[color];
          if (!colorInfo) return null;
          
          return (
            <div
              key={idx}
              className="absolute top-0 bottom-0 w-1 bg-foreground/90"
              style={{ left: colorInfo.position }}
            >
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-semibold whitespace-nowrap">
                {colorInfo.name}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2 justify-center pt-2">
        {dominantColors.map((color, idx) => {
          const colorInfo = colorMap[color];
          if (!colorInfo) return null;
          
          return (
            <div key={idx} className="flex items-center gap-2 px-3 py-1 rounded-full bg-muted">
              <div className={`w-3 h-3 rounded-full ${colorInfo.class}`} />
              <span className="text-sm">{colorInfo.name} Spectrum</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}