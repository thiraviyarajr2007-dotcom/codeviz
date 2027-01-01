export type ArenaTrack = 'python' | 'sql' | 'c' | 'linear-dsa' | 'nonlinear-dsa';

export type ArenaDifficulty = 'easy' | 'medium' | 'hard' | 'expert';

export type ArenaGameMode = 'zen' | 'time-attack';

export type ArenaGameStatus = 'lobby' | 'playing' | 'won' | 'failed';

export type ArenaBugCategory = 'syntax' | 'logical' | 'runtime' | 'type' | 'memory';

export interface BugReplacementOption {
  id: string;
  label: string;
  code: string;
  correct: boolean;
}

export interface ArenaBugSpec {
  id: string;
  line: number;
  category: ArenaBugCategory;
  explanation: string;
  replacements: BugReplacementOption[];
}

export interface ArenaTestCase {
  id: string;
  label: string;
  expected: string;
  actualBeforeFix: string;
}

export interface ArenaHint {
  level: 1 | 2 | 3;
  text: string;
}

export interface BugHuntPayload {
  language: 'python' | 'c';
  sourceCode: string;
  expectedOutput: string;
  bugs: ArenaBugSpec[];
  testCases: ArenaTestCase[];
  hints: ArenaHint[];
  successMessage: string;
}

export interface SqlDetectivePayload {
  mission: {
    story: string;
    objective: string;
    allowedTables: string[];
    starterSql: string;
  };
  validation: {
    expectedColumns: string[];
    expectedRows: (string | number | null)[][];
    orderSensitive: boolean;
  };
  hints: ArenaHint[];
  successMessage: string;
}

export interface DsaMazeNode {
  id: string;
  value: string;
  nextId: string | null;
  altNextId?: string | null;
}

export interface DsaEscapePayload {
  structure: 'linked-list' | 'array';
  mission: string;
  targetNodeId: string;
  startNodeId: string;
  nodes: DsaMazeNode[];
  expectedPath: string[];
  hints: ArenaHint[];
  successMessage: string;
}

export interface GraphBossNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphBossEdge {
  from: string;
  to: string;
  weight: number;
}

export interface GraphBossPayload {
  bossName: string;
  algorithm: 'dijkstra' | 'bfs';
  mission: string;
  startNodeId: string;
  targetNodeId: string;
  nodes: GraphBossNode[];
  edges: GraphBossEdge[];
  expectedVisitOrder: string[];
  expectedDistances: Record<string, number>;
  hints: ArenaHint[];
  successMessage: string;
}

export interface ArenaChallenge {
  id: string;
  sectionLabel: string;
  track: ArenaTrack;
  gameType: 'bug-hunt' | 'sql-detective' | 'dsa-escape' | 'graph-boss';
  title: string;
  description: string;
  difficulty: ArenaDifficulty;
  timeLimitSeconds: number;
  maxHearts: number;
  maxHints: number;
  xpReward: number;
  passingScore: number;
  achievementTitle: string;
  payload: BugHuntPayload | SqlDetectivePayload | DsaEscapePayload | GraphBossPayload;
}

export interface ArenaSessionResult {
  challengeId: string;
  won: boolean;
  mode: ArenaGameMode;
  xpEarned: number;
  accuracyPct: number;
  bestCombo: number;
  elapsedSeconds: number;
  heartsLeft: number;
  maxHearts: number;
  hintsUsed: number;
  achievementTitle: string;
}
