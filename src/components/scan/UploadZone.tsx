import { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Camera, Loader2 } from "lucide-react";

interface UploadZoneProps {
  onScan: (file: File | string) => void;
  isAnalyzing: boolean;
}

export function UploadZone({ onScan, isAnalyzing }: UploadZoneProps) {
  const [mode, setMode] = useState<"upload" | "describe">("upload");
  const [description, setDescription] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onScan(file);
    }
  };

  const handleDescriptionSubmit = () => {
    if (description.trim()) {
      onScan(description);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">
          AI Food Frequency Scanner
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Upload a photo or describe your food to reveal its electromagnetic signature, 
          vibrational frequency, and alkaline-acid balance.
        </p>
      </div>

      <div className="flex justify-center gap-4">
        <Button
          variant={mode === "upload" ? "default" : "outline"}
          onClick={() => setMode("upload")}
          className="gap-2"
        >
          <Camera className="w-4 h-4" />
          Upload Photo
        </Button>
        <Button
          variant={mode === "describe" ? "default" : "outline"}
          onClick={() => setMode("describe")}
          className="gap-2"
        >
          <Upload className="w-4 h-4" />
          Describe Food
        </Button>
      </div>

      <Card className="p-8 md:p-12 border-2 border-dashed border-primary/30 hover:border-primary/60 transition-colors">
        {mode === "upload" ? (
          <div className="space-y-6">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              disabled={isAnalyzing}
            />
            <div 
              className="text-center space-y-4 cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                  {isAnalyzing ? (
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  ) : (
                    <Camera className="w-12 h-12 text-primary" />
                  )}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-display font-semibold mb-2">
                  {isAnalyzing ? "Analyzing..." : "Click to Upload Food Image"}
                </h3>
                <p className="text-muted-foreground">
                  {isAnalyzing 
                    ? "Scanning electromagnetic signature..." 
                    : "JPEG, PNG, or WebP (max 10MB)"
                  }
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold">Describe Your Meal</label>
              <Textarea
                placeholder="E.g., Grilled salmon with steamed broccoli and quinoa..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[120px]"
                disabled={isAnalyzing}
              />
            </div>
            <Button 
              onClick={handleDescriptionSubmit}
              disabled={!description.trim() || isAnalyzing}
              className="w-full gap-2"
              size="lg"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing Frequency...
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5" />
                  Analyze Frequency
                </>
              )}
            </Button>
          </div>
        )}
      </Card>

      <div className="text-center text-sm text-muted-foreground">
        <p>Powered by Gemini Vision AI • Electromagnetic Spectrum Analysis</p>
      </div>
    </div>
  );
}