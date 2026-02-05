import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TaskService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ]
    });
    service = TestBed.inject(TaskService);
  });

  it('debería ser creado', () => {
    expect(service).toBeTruthy();
  });

  it('debería agregar una nueva tarea y actualizar el signal', () => {
    const initialTasksCount = service.tasks().length;
    const newTask = {
      title: 'Nueva tarea de prueba',
      description: 'Test description',
      date: new Date().toISOString()
    };

    service.addTask(newTask);

    expect(service.tasks().length).toBe(initialTasksCount + 1);
    expect(service.tasks()[0].title).toBe('Nueva tarea de prueba');
  });

  it('debería cambiar el estado de una tarea (toggle)', () => {
    service.addTask({ title: 'Tarea para toggle', description: '' });
    const taskId = service.tasks()[0].id;
    const initialState = service.tasks()[0].completed;

    service.toggleTaskStatus(taskId);

    expect(service.tasks()[0].completed).toBe(!initialState);
  });

});