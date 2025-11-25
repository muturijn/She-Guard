export enum ModuleType {
  SECURITY = 'SECURITY',
  ACTIVISM = 'ACTIVISM',
  RESPONSE = 'RESPONSE',
  HOME = 'HOME'
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri: string;
    title: string;
    placeAnswerSources?: {
      reviewSnippets?: {
        content: string;
      }[];
    }[];
  };
}