import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, 
  IonBackButton, IonItem, IonLabel, IonBadge, IonButton, IonIcon,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonNote
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { searchOutline, calendarOutline, checkmarkCircleOutline, refreshOutline } from 'ionicons/icons';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/interfaces/task.interface';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, 
    IonButtons, IonBackButton, IonIcon
  ]
})
export class DetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private taskService = inject(TaskService);
  public task = signal<Task | undefined>(undefined);

  constructor() {
    addIcons({ searchOutline, calendarOutline, checkmarkCircleOutline, refreshOutline });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const foundTask = this.taskService.tasks().find(t => t.id.toString() === id);
      this.task.set(foundTask);
    }
  }

  toggleStatus() {
    const currentTask = this.task();
    if (currentTask) {
      this.taskService.toggleTaskStatus(currentTask.id);
      this.task.set({ ...currentTask, completed: !currentTask.completed });
    }
  }
}