
export interface ActivityLog {
  date: string;
  steps: number;
  calories: number;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  notes?: string;
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export type WorkoutPlan = WorkoutDay[];
