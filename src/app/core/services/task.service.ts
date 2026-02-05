import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Preferences } from '@capacitor/preferences';
import { Task } from '../interfaces/task.interface';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);
  private readonly API_URL = 'https://jsonplaceholder.typicode.com/todos';
  private readonly STORAGE_KEY = 'my_tasks_v1';

  private tasksSignal = signal<Task[]>([]);
  public tasks = computed(() => this.tasksSignal());
  public pendingTasks = computed(() => this.tasksSignal().filter(t => !t.completed));

  constructor() {
    this.init();
  }

  // Carga inicial
  private async init() {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });
    
    if (value) {
      this.tasksSignal.set(JSON.parse(value));
    } else {
      this.fetchFromApi();
    }
  }

  async fetchFromApi() {
    try {
      const apiTasks = await firstValueFrom(this.http.get<Task[]>(`${this.API_URL}?_limit=10`));
      const tasks: Task[] = apiTasks.map(t => ({
        ...t,
        description: 'Descripción importada de API',
        date: new Date().toISOString()
      }));

      this.updateState(tasks);
    } catch (error) {
      console.error('Error fetching API', error);
      // si falla la API, los signals mantienen los datos de Preferences.
    }
  }

  getTaskById(id: string | number): Task | undefined {
    return this.tasksSignal().find(t => t.id == id);
  }

  addTask(task: Omit<Task, 'id' | 'completed'>) {
  const newTask: Task = {
    ...task,
    id: Date.now().toString(),
    completed: false,
    date: task.date || new Date().toISOString()
  };
  
  this.updateState([newTask, ...this.tasksSignal()]);
}

  toggleTaskStatus(id: string | number) {
    const updatedTasks = this.tasksSignal().map(t => 
      t.id == id ? { ...t, completed: !t.completed } : t
    );
    this.updateState(updatedTasks);
  }

  private updateState(tasks: Task[]) {
    this.tasksSignal.set(tasks);
    this.saveToStorage(tasks);
  }

  private async saveToStorage(tasks: Task[]) {
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(tasks)
    });
  }
}