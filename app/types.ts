export type Category = "health" | "routine" | "work" | "learning";
export type Priority = "low" | "medium" | "high";

export interface Task {
  id: number;
  time: string;
  task: string;
  priority: Priority;
  category: Category;
  xp: number;
}

export interface Routines {
  weekday: Task[]; // WFH Days
  wfo: Task[];     // WFO Days
  weekend: Task[]; // Weekends
}

export interface UserStats {
  name: string;
  level: number;
  xp: number;
  totalFinished: number;
}

export interface History {
  [dateKey: string]: {
    [taskId: number]: boolean;
  };
}

// Maps days of the week (0=Sun, 1=Mon... 6=Sat) to 'wfh' or 'wfo'
export interface DaySchedule {
  [dayNumber: number]: "wfh" | "wfo";
}
