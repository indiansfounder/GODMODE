export type TabKey = 'Today' | 'Network' | 'Money' | 'Build' | 'Body' | 'Her' | 'Stats' | 'Settings';

export type Task = { id: string; text: string; done: boolean; lane: 'Discipline' | 'Body' | 'Mind' | 'Network' };
export type Account = { id: string; handle: string; followers: number; color: string; posted: boolean; lastPost: string };
export type Deal = { id: string; brand: string; amount: number; stage: 'Pipeline' | 'Open' | 'Paid' | 'Overdue'; note: string };
export type Project = { id: string; name: string; desc: string; progress: number; sprint: string; punch: Task[]; accent: 'orange' | 'cyan' | 'lime' };
export type PromiseItem = { id: string; text: string; kept: boolean; due: string };
export type Conflict = { id: string; trigger: string; lesson: string; date: string };

export type AppState = {
  primaryObjective: string;
  tasks: Task[];
  accounts: Account[];
  deals: Deal[];
  projects: Project[];
  water: boolean[];
  supplements: Task[];
  calories: number;
  protein: number;
  apiKey: string;
  promises: PromiseItem[];
  conflicts: Conflict[];
  piggyCells: boolean[];
  burnItems: { id: string; name: string; amount: number }[];
  pin: string;
};
