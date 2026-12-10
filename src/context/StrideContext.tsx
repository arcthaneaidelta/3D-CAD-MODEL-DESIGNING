import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type {
  Athlete,
  Assessment,
  Goal,
  TrainingSession,
  WearableConnection,
  TeamActivity,
  NotificationItem,
  ReportItem,
  AthleteNote,
  UserRole,
  DateRangeOption,
} from '../types/stride';
import {
  INITIAL_ATHLETES,
  INITIAL_ASSESSMENTS,
  INITIAL_GOALS,
  INITIAL_SESSIONS,
  INITIAL_WEARABLES,
  INITIAL_ACTIVITIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_REPORTS,
  INITIAL_NOTES,
} from '../data/demoData';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'warning';
}

interface StrideState {
  role: UserRole;
  dateRange: DateRangeOption;
  teamName: string;
  season: string;
  athletes: Athlete[];
  assessments: Assessment[];
  goals: Goal[];
  sessions: TrainingSession[];
  wearables: WearableConnection[];
  activities: TeamActivity[];
  notifications: NotificationItem[];
  reports: ReportItem[];
  notes: AthleteNote[];
}

const STORAGE_KEY = 'stride_demo_state_v1';

const getInitialState = (): StrideState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.athletes) && parsed.athletes.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return {
    role: 'coach',
    dateRange: '7d',
    teamName: 'Northstar Athletics',
    season: '2026–2027',
    athletes: INITIAL_ATHLETES,
    assessments: INITIAL_ASSESSMENTS,
    goals: INITIAL_GOALS,
    sessions: INITIAL_SESSIONS,
    wearables: INITIAL_WEARABLES,
    activities: INITIAL_ACTIVITIES,
    notifications: INITIAL_NOTIFICATIONS,
    reports: INITIAL_REPORTS,
    notes: INITIAL_NOTES,
  };
};

interface StrideContextValue extends StrideState {
  toasts: ToastMessage[];
  addToast: (title: string, description?: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
  setRole: (role: UserRole) => void;
  setDateRange: (range: DateRangeOption) => void;
  updateTeamInfo: (teamName: string, season: string) => void;
  addAthlete: (athlete: Omit<Athlete, 'id' | 'history' | 'trendDelta' | 'lastActivity'>) => Athlete;
  recordAssessment: (input: {
    athleteId: string;
    category: 'fitness' | 'strength' | 'endurance' | 'recovery';
    exercise: string;
    value: number;
    unit: string;
    date: string;
    notes?: string;
  }) => void;
  createGoal: (goal: Omit<Goal, 'id' | 'status'>) => void;
  updateGoalProgress: (goalId: string, newValue: number) => void;
  createSession: (session: Omit<TrainingSession, 'id' | 'completed'>) => void;
  toggleSessionComplete: (sessionId: string) => void;
  toggleWearable: (wearableId: string, connect: boolean) => void;
  toggleLikeActivity: (activityId: string) => void;
  addCommentActivity: (activityId: string, text: string) => void;
  shareAchievement: (input: {
    athleteId: string;
    title: string;
    description: string;
    metricBadge: string;
    type?: TeamActivity['type'];
  }) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addReport: (report: Omit<ReportItem, 'id' | 'createdAt'>) => ReportItem;
  addNote: (athleteId: string, content: string) => void;
  updateNote: (noteId: string, content: string) => void;
  deleteNote: (noteId: string) => void;
  resetDemoData: () => void;
}

const StrideContext = createContext<StrideContextValue | null>(null);

export const StrideProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StrideState>(getInitialState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (title: string, description?: string, type: 'success' | 'info' | 'warning' = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, description, type }]);
      setTimeout(() => {
        removeToast(id);
      }, 4000);
    },
    [removeToast]
  );

  const setRole = useCallback((role: UserRole) => {
    setState((prev) => ({ ...prev, role }));
  }, []);

  const setDateRange = useCallback((dateRange: DateRangeOption) => {
    setState((prev) => ({ ...prev, dateRange }));
  }, []);

  const updateTeamInfo = useCallback((teamName: string, season: string) => {
    setState((prev) => ({ ...prev, teamName, season }));
    addToast('Team settings updated', `${teamName} · ${season}`);
  }, [addToast]);

  const addAthlete = useCallback(
    (input: Omit<Athlete, 'id' | 'history' | 'trendDelta' | 'lastActivity'>) => {
      const id = `ath-${Date.now()}`;
      const newAthlete: Athlete = {
        ...input,
        id,
        trendDelta: 2.5,
        lastActivity: 'Just added · Baseline',
        history: [
          { date: 'Nov 24', fitness: input.fitness - 2, strength: input.strength - 2, endurance: input.endurance - 2, recovery: input.recovery - 1, readiness: input.readiness - 2 },
          { date: 'Dec 02', fitness: input.fitness - 1, strength: input.strength - 1, endurance: input.endurance - 1, recovery: input.recovery, readiness: input.readiness - 1 },
          { date: 'Dec 10', fitness: input.fitness, strength: input.strength, endurance: input.endurance, recovery: input.recovery, readiness: input.readiness },
        ],
      };
      setState((prev) => ({
        ...prev,
        athletes: [newAthlete, ...prev.athletes],
      }));
      addToast('Athlete added', `${newAthlete.name} joined ${state.teamName}.`);
      return newAthlete;
    },
    [addToast, state.teamName]
  );

  const recordAssessment = useCallback(
    (input: {
      athleteId: string;
      category: 'fitness' | 'strength' | 'endurance' | 'recovery';
      exercise: string;
      value: number;
      unit: string;
      date: string;
      notes?: string;
    }) => {
      setState((prev) => {
        const athlete = prev.athletes.find((a) => a.id === input.athleteId);
        if (!athlete) return prev;

        const prevExercise = prev.assessments.find(
          (a) => a.athleteId === input.athleteId && a.exercise === input.exercise
        );
        const previousValue = prevExercise ? prevExercise.value : Math.round(input.value * 0.95);
        const personalBest = prevExercise ? Math.max(prevExercise.personalBest, input.value) : input.value;

        const newAssessment: Assessment = {
          id: `ass-${Date.now()}`,
          athleteId: athlete.id,
          athleteName: athlete.name,
          category: input.category,
          exercise: input.exercise,
          value: input.value,
          unit: input.unit,
          previousValue,
          personalBest,
          date: input.date,
          notes: input.notes,
        };

        const updatedAthletes = prev.athletes.map((a) => {
          if (a.id !== athlete.id) return a;
          const boost = 2;
          const updated = { ...a, lastActivity: `Today · ${input.exercise}` };
          if (input.category === 'strength') {
            updated.strength = Math.min(99, a.strength + boost);
            if (input.exercise === 'Back Squat') updated.squatKg = input.value;
            if (input.exercise === 'Bench Press') updated.benchKg = input.value;
            if (input.exercise === 'Deadlift') updated.deadliftKg = input.value;
            if (input.exercise === 'Vertical Jump') updated.verticalJumpCm = input.value;
          } else if (input.category === 'endurance') {
            updated.endurance = Math.min(99, a.endurance + boost);
          } else if (input.category === 'fitness') {
            updated.fitness = Math.min(99, a.fitness + boost);
          }
          updated.readiness = Math.min(
            99,
            Math.round(updated.fitness * 0.25 + updated.strength * 0.2 + updated.endurance * 0.25 + updated.recovery * 0.3)
          );
          return updated;
        });

        return {
          ...prev,
          assessments: [newAssessment, ...prev.assessments],
          athletes: updatedAthletes,
        };
      });
      addToast('Assessment recorded', `${input.exercise}: ${input.value} ${input.unit}`);
    },
    [addToast]
  );

  const createGoal = useCallback(
    (goal: Omit<Goal, 'id' | 'status'>) => {
      const isComplete = goal.currentValue >= goal.targetValue;
      const newGoal: Goal = {
        ...goal,
        id: `goal-${Date.now()}`,
        status: isComplete ? 'Completed' : 'Active',
      };
      setState((prev) => ({
        ...prev,
        goals: [newGoal, ...prev.goals],
      }));
      addToast('Goal created', `${newGoal.title} assigned to ${newGoal.athleteName}.`);
    },
    [addToast]
  );

  const updateGoalProgress = useCallback(
    (goalId: string, newValue: number) => {
      setState((prev) => ({
        ...prev,
        goals: prev.goals.map((g) => {
          if (g.id !== goalId) return g;
          const completed = newValue >= g.targetValue;
          return {
            ...g,
            currentValue: newValue,
            status: completed ? 'Completed' : 'Active',
          };
        }),
      }));
      addToast('Goal progress updated');
    },
    [addToast]
  );

  const createSession = useCallback(
    (session: Omit<TrainingSession, 'id' | 'completed'>) => {
      const newSession: TrainingSession = {
        ...session,
        id: `ses-${Date.now()}`,
        completed: false,
      };
      setState((prev) => ({
        ...prev,
        sessions: [newSession, ...prev.sessions],
      }));
      addToast('Training session scheduled', `${newSession.title} on ${newSession.date}`);
    },
    [addToast]
  );

  const toggleSessionComplete = useCallback(
    (sessionId: string) => {
      setState((prev) => ({
        ...prev,
        sessions: prev.sessions.map((s) =>
          s.id === sessionId ? { ...s, completed: !s.completed } : s
        ),
      }));
      addToast('Session status updated');
    },
    [addToast]
  );

  const toggleWearable = useCallback(
    (wearableId: string, connect: boolean) => {
      setState((prev) => ({
        ...prev,
        wearables: prev.wearables.map((w) =>
          w.id === wearableId
            ? {
                ...w,
                connected: connect,
                lastSync: connect ? 'Just now (Simulated)' : null,
              }
            : w
        ),
      }));
      addToast(
        connect ? 'Device connected (Simulated)' : 'Device disconnected',
        connect ? 'Sample telemetry is now syncing.' : 'Wearable connection removed.'
      );
    },
    [addToast]
  );

  const toggleLikeActivity = useCallback((activityId: string) => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((a) =>
        a.id === activityId
          ? {
              ...a,
              likedByMe: !a.likedByMe,
              likes: a.likedByMe ? a.likes - 1 : a.likes + 1,
            }
          : a
      ),
    }));
  }, []);

  const addCommentActivity = useCallback((activityId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((a) =>
        a.id === activityId
          ? {
              ...a,
              comments: [
                ...a.comments,
                {
                  id: `c-${Date.now()}`,
                  author: prev.role === 'coach' ? 'Alex Morgan' : 'Jordan Bennett',
                  text,
                  timestamp: 'Just now',
                },
              ],
            }
          : a
      ),
    }));
  }, []);

  const shareAchievement = useCallback(
    (input: {
      athleteId: string;
      title: string;
      description: string;
      metricBadge: string;
      type?: TeamActivity['type'];
    }) => {
      setState((prev) => {
        const athlete = prev.athletes.find((a) => a.id === input.athleteId) || prev.athletes[0];
        const newPost: TeamActivity = {
          id: `act-${Date.now()}`,
          athleteId: athlete.id,
          athleteName: athlete.name,
          athletePosition: athlete.position,
          type: input.type || 'Personal Best',
          title: input.title,
          description: input.description,
          metricBadge: input.metricBadge,
          timestamp: 'Just now',
          likes: 1,
          likedByMe: true,
          comments: [],
        };
        return {
          ...prev,
          activities: [newPost, ...prev.activities],
        };
      });
      addToast('Achievement shared', 'Posted to the team activity feed.');
    },
    [addToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const addReport = useCallback(
    (report: Omit<ReportItem, 'id' | 'createdAt'>) => {
      const newReport: ReportItem = {
        ...report,
        id: `rep-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        reports: [newReport, ...prev.reports],
      }));
      addToast('Report generated', newReport.title);
      return newReport;
    },
    [addToast]
  );

  const addNote = useCallback(
    (athleteId: string, content: string) => {
      const today = new Date().toISOString().slice(0, 10);
      const newNote: AthleteNote = {
        id: `note-${Date.now()}`,
        athleteId,
        author: 'Alex Morgan',
        content,
        createdAt: today,
        updatedAt: today,
      };
      setState((prev) => ({
        ...prev,
        notes: [newNote, ...prev.notes],
      }));
      addToast('Note saved');
    },
    [addToast]
  );

  const updateNote = useCallback(
    (noteId: string, content: string) => {
      const today = new Date().toISOString().slice(0, 10);
      setState((prev) => ({
        ...prev,
        notes: prev.notes.map((n) => (n.id === noteId ? { ...n, content, updatedAt: today } : n)),
      }));
      addToast('Note updated');
    },
    [addToast]
  );

  const deleteNote = useCallback(
    (noteId: string) => {
      setState((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.id !== noteId),
      }));
      addToast('Note deleted', undefined, 'info');
    },
    [addToast]
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      role: 'coach',
      dateRange: '7d',
      teamName: 'Northstar Athletics',
      season: '2026–2027',
      athletes: INITIAL_ATHLETES,
      assessments: INITIAL_ASSESSMENTS,
      goals: INITIAL_GOALS,
      sessions: INITIAL_SESSIONS,
      wearables: INITIAL_WEARABLES,
      activities: INITIAL_ACTIVITIES,
      notifications: INITIAL_NOTIFICATIONS,
      reports: INITIAL_REPORTS,
      notes: INITIAL_NOTES,
    });
    addToast('Demo data reset', 'All records restored to initial baseline.');
  }, [addToast]);

  return (
    <StrideContext.Provider
      value={{
        ...state,
        toasts,
        addToast,
        removeToast,
        setRole,
        setDateRange,
        updateTeamInfo,
        addAthlete,
        recordAssessment,
        createGoal,
        updateGoalProgress,
        createSession,
        toggleSessionComplete,
        toggleWearable,
        toggleLikeActivity,
        addCommentActivity,
        shareAchievement,
        markNotificationRead,
        markAllNotificationsRead,
        addReport,
        addNote,
        updateNote,
        deleteNote,
        resetDemoData,
      }}
    >
      {children}
    </StrideContext.Provider>
  );
};

export const useStride = () => {
  const ctx = useContext(StrideContext);
  if (!ctx) throw new Error('useStride must be used within StrideProvider');
  return ctx;
};
