import { Component, inject, NgZone, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { 
  IonContent, IonFab, IonFabButton, IonIcon 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, moon, sunny, checkmark } from 'ionicons/icons';
import { TaskService } from '../../core/services/task.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonContent, 
    IonFab, 
    IonFabButton, 
    IonIcon,
    RouterModule
  ]
})
export class HomePage {
  public taskService = inject(TaskService);
  private router = inject(Router);
  private ngZone = inject(NgZone);
  isDarkMode = false;

  constructor() {
    addIcons({ add, moon, sunny, checkmark });
  }

  public progress = computed(() => {
    const tasks = this.taskService.tasks();
    if (tasks.length === 0) return 0;
    const completed = tasks.filter(t => t.completed).length;
    return Math.round((completed / tasks.length) * 100);
  });

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    document.documentElement.classList.toggle('dark', this.isDarkMode);
    document.body.classList.toggle('dark', this.isDarkMode);
  }
  goToAddTask() {
    this.ngZone.run(() => {
      this.router.navigate(['/add-task']);
    });
  }

  toggleTask(id: string | number, event: Event) {
    event.stopPropagation();
    this.taskService.toggleTaskStatus(id);
  }
}