export type BreakdownCategory =
  | 'Táctica'
  | 'Córner Corto'
  | 'Salidas'
  | 'Defensa'
  | 'Lectura de juego';

export type DiagramId =
  | 'pc-drag-flick'
  | 'outlet-transfer'
  | 'press-halfcourt'
  | 'circle-entry-leads'
  | 'tactic-overload'
  | 'pc-defense-structure'
  | 'defensive-rest-defense'
  | 'outlet-aerial-space';

export interface TacticalStep {
  code: string;
  title: string;
  detail: string;
}

export interface BreakdownItem {
  id: string;
  code: string;
  title: string;
  category: BreakdownCategory;
  format: string;
  durationOrSlides: string;
  date: string;
  diagramId: DiagramId;
  accent: 'pass' | 'space' | 'press';
  summary: string;
  playerTakeaway: string;
  commonMistake: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  tags: string[];
  steps: TacticalStep[];
  instagramUrl: string;
}

export interface OwnProjectItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  status: 'live' | 'wip';
  statusLabel: string;
  description: string;
  highlights: string[];
  tags: string[];
  liveUrl?: string;
  repoUrl: string;
}
