export interface Task {
  id: number | string;
  title: string;
  completed: boolean;
  description?: string; // Opcional
  date?: string;        // Opcional
  isSynced?: boolean;
}