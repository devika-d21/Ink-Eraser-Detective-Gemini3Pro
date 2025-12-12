export interface AnalysisResult {
  residue_detected: boolean;
  reasoning: string;
}

export interface FileData {
  file: File;
  previewUrl: string;
  base64: string;
  mimeType: string;
}
