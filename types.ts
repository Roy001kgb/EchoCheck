
export interface FactCheckClaim {
  original_claim: string;
  is_accurate: boolean;
  explanation: string;
}

export interface FactCheckingAnalysis {
  verdict: string;
  claims: FactCheckClaim[];
}

export interface BiasAnalysis {
  score: number;
  label: string;
  reasoning: string[];
}

export interface AlternativePerspectives {
  prompt_title: string;
  search_queries: string[];
}

export interface AnalysisResponse {
  summary: string;
  bias_analysis: BiasAnalysis;
  fact_checking_analysis: FactCheckingAnalysis;
  alternative_perspectives: AlternativePerspectives;
}
