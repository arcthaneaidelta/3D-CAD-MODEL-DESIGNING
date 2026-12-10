export type UserRole = 'coach' | 'athlete';

export type PositionGroup = 'Goalkeepers' | 'Defenders' | 'Midfielders' | 'Forwards';

export type ReadinessStatus = 'Ready' | 'Monitor' | 'Recovery needed';

export type MetricCategory = 'fitness' | 'strength' | 'endurance' | 'recovery';

export type DateRangeOption = 'today' | '7d' | '30d' | 'season';

export interface PerformancePoint {
  date: string;
  fitness: number;
  strength: number;
  endurance: number;
  recovery: number;
  readiness: number;
}

export interface Athlete {
  id: string;
  name: string;
  position: string;
  positionGroup: PositionGroup;
  age: number;
  jerseyNumber: number;
  email: string;
  readiness: number;
  fitness: number;
  strength: number;
  endurance: number;
  recovery: number;
  hrv: number; // ms
  restingHr: number; // bpm
  sleepMinutes: number; // e.g. 462 = 7h 42m
  vo2Max: number;
  trainingLoad: 'Optimal' | 'High' | 'Elevated' | 'Low';
  status: ReadinessStatus;
  lastActivity: string;
  trendDelta: number; // e.g., +4.2
  squatKg: number;
  benchKg: number;
  deadliftKg: number;
  verticalJumpCm: number;
  weeklyDistanceKm: number;
  sprintCount: number;
  avgPaceMinKm: string;
  history: PerformancePoint[];
}

export interface Assessment {
  id: string;
  athleteId: string;
  athleteName: string;
  category: MetricCategory;
  exercise: string;
  value: number;
  unit: string;
  previousValue: number;
  personalBest: number;
  date: string;
  notes?: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'Fitness' | 'Strength' | 'Endurance' | 'Recovery' | 'General';
  athleteId: string; // 'team' or specific athlete id
  athleteName: string;
  startValue: number;
  targetValue: number;
  currentValue: number;
  unit: string;
  dueDate: string;
  status: 'Active' | 'Completed';
}

export interface TrainingSession {
  id: string;
  title: string;
  type: 'Strength' | 'Endurance' | 'Speed' | 'Recovery' | 'Team training';
  date: string; // YYYY-MM-DD
  time: string;
  durationMinutes: number;
  assignedAthleteIds: string[];
  completed: boolean;
  notes: string;
}

export interface WearableConnection {
  id: string;
  name: string;
  vendor: string;
  description: string;
  connected: boolean;
  lastSync: string | null;
  metrics: string[];
  sampleSummary: {
    heartRate: string;
    hrv: string;
    sleep: string;
    distance: string;
  };
}

export interface FeedComment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export interface TeamActivity {
  id: string;
  athleteId: string;
  athleteName: string;
  athletePosition: string;
  type: 'Personal Best' | 'Goal Completed' | 'Endurance' | 'Recovery' | 'Coach Update';
  title: string;
  description: string;
  metricBadge: string;
  timestamp: string;
  likes: number;
  likedByMe: boolean;
  comments: FeedComment[];
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  type: 'record' | 'goal' | 'recovery' | 'activity';
  linkTo: string;
}

export interface ReportItem {
  id: string;
  title: string;
  type: 'Team Performance' | 'Athlete Progress' | 'Recovery' | 'Strength' | 'Endurance';
  targetName: string;
  dateRange: string;
  createdAt: string;
  metrics: string[];
}

export interface AthleteNote {
  id: string;
  athleteId: string;
  author: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}
