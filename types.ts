
export interface MacroAnalysis {
  coreSummary: string;
  sentimentScore: number;
  shortTermImpact: string;
  mediumTermImpact: string;
  technicalAnalysis: {
    h1: string;
    h4: string;
    d1: string;
  };
  synthesizedReport: string;
  buyerAction: string;
  sellerAction: string;
  riskWarning: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface HistoryItem extends MacroAnalysis {
  id: string;
  timestamp: number;
  inputSnippet: string;
}
