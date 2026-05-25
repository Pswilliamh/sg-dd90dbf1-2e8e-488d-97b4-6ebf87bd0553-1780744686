import { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Camera, Type, Loader2, AlertCircle } from "lucide-react";

interface UploadZoneProps {
  onAnalyze: () => void;
}

export function UploadZone({ onAnalyze }: UploadZoneProps) {
  const [mode, setMode] = useState<"upload" | "text">("upload");
  const [preview, setPreview] = useState<string>("");
  const [description, setDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setError("");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    setError("");
    
    if (mode === "upload" && !preview) {
      setError("Please upload an image first");
      return;
    }
    
    if (mode === "text" && !description.trim()) {
      setError("Please describe the food you want to analyze");
      return;
    }

    setIsAnalyzing(true);

    try {
      const response = await fetch("/api/analyze-food", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: mode === "upload" ? preview : null,
          description: mode === "text" ? description : null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      // Store the analysis result for the parent component
      sessionStorage.setItem("analysisResult", JSON.stringify(data));
      
      // Trigger the parent's onAnalyze callback
      onAnalyze();
      
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed. Please try again.");
      console.error("Analysis error:", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Mode Toggle */}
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
          variant={mode === "text" ? "default" : "outline"}
          onClick={() => setMode("text")}
          className="gap-2"
        >
          <Type className="w-4 h-4" />
          Describe Food
        </Button>
      </div>

      {/* Upload Mode */}
      {mode === "upload" && (
        <Card className="p-12 border-2 border-dashed border-border hover:border-primary/50 transition-colors">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          
          {preview ? (
            <div className="space-y-6">
              <img src={preview} alt="Preview" className="max-h-96 mx-auto rounded-lg" />
              <div className="flex justify-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Change Image
                </Button>
                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="gap-2 bg-primary hover:bg-primary/90"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Analyze Frequency"
                  )}
                </Button>
              </div>
            </div>
          ) : (
            <div
              className="text-center cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-display font-semibold mb-2">Upload Food Image</h3>
              <p className="text-muted-foreground mb-6">
                Click to select or drag and drop your image
              </p>
              <Button variant="outline">Choose File</Button>
            </div>
          )}
        </Card>
      )}

      {/* Text Mode */}
      {mode === "text" && (
        <Card className="p-8 space-y-6">
          <div>
            <h3 className="text-xl font-display font-semibold mb-4">Describe Your Food</h3>
            <Textarea
              placeholder="Example: Fresh wild-caught salmon with quinoa and steamed broccoli..."
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setError("");
              }}
              rows={6}
              className="resize-none"
            />
          </div>
          <Button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !description.trim()}
            className="w-full gap-2 bg-primary hover:bg-primary/90"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Analyze Frequency"
            )}
          </Button>
        </Card>
      )}

      {/* Error Display */}
      {error && (
        <Card className="p-4 bg-destructive/10 border-destructive">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-destructive">Analysis Error</p>
              <p className="text-sm text-destructive/90">{error}</p>
              {error.includes("API key") && (
                <p className="text-xs text-muted-foreground mt-2">
                  Add your Gemini API key to environment variables: GEMINI_API_KEY
                </p>
              )}
            </div>
          </div>
        </Card>
      )}

      {/* Info */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Powered by Gemini Vision AI • Electromagnetic Spectrum Analysis
        </p>
      </div>
    </div>
  );
}