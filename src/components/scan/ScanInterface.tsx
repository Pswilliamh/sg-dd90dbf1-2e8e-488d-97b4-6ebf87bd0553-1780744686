import { useState } from "react";
import { UploadZone } from "./UploadZone";
import { AnalysisResults } from "./AnalysisResults";

export function ScanInterface() {
  const [hasResults, setHasResults] = useState(false);

  const handleAnalyze = () => {
    setHasResults(true);
  };

  const handleReset = () => {
    setHasResults(false);
    sessionStorage.removeItem("analysisResult");
  };

  return (
    <div className="container">
      {!hasResults ? (
        <UploadZone onAnalyze={handleAnalyze} />
      ) : (
        <AnalysisResults onReset={handleReset} />
      )}
    </div>
  );
}