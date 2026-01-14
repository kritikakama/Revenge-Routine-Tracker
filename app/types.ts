export interface Task {
  id: number;
  time: string;
  task: string;
  category: string;
  xp: number;
  priority: "high" | "medium" | "low";
}

export interface Routines {
  weekday: Task[];
  weekend: Task[];
}

export interface UserStats {
  name: string;
  level: number;
  xp: number;
  totalFinished: number;
}

export type History = Record<string, Record<number, boolean>>;
