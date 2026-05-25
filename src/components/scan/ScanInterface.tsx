import { useState } from "react";
import { UploadZone } from "./UploadZone";
import { AnalysisResults } from "./AnalysisResults";

export function ScanInterface() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasResults, setHasResults] = useState(false);

  const handleScan = async (file: File | string) => {
    setIsAnalyzing(true);
    // Mock analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsAnalyzing(false);
    setHasResults(true);
  };

  const handleReset = () => {
    setHasResults(false);
  };

  return (
    <div className="container">
      {!hasResults ? (
        <UploadZone onScan={handleScan} isAnalyzing={isAnalyzing} />
      ) : (
        <AnalysisResults onReset={handleReset} />
      )}
    </div>
  );
}