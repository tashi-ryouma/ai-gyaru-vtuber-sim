export type ExpressionKey = 'base' | 'smile' | 'wink' | 'embarrassed' | 'streamingOutfit';

export type GameStats = {
  day: number;
  fanCount: number;
  subscribers: number;
  revenue: number;
  mental: number;
  stamina: number;
  buzz: number;
  flameRisk: number;
  affection: number;
  charm: number;
  streamingSkill: number;
  antiCount: number;
};

export type Unlocks = {
  outfits: string[];
  expressions: ExpressionKey[];
  titles: string[];
  achievements: string[];
  gallery: string[];
  specialLines: string[];
};

export type GameState = {
  stats: GameStats;
  unlocks: Unlocks;
  lastResult?: string;
  lastEvent?: string;
  currentExpression: ExpressionKey;
  tutorialDone: boolean;
};
