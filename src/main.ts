import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules, withComponentInputBinding } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';

import { IonicStorageModule } from '@ionic/storage-angular';
import { Drivers } from '@ionic/storage';

// --- IMPORTACIÓN DE ICONOS ---
import { addIcons } from 'ionicons';
import { 
  sunny, moon, add, checkmark, listCircle, rocket, sparkles, 
  documentTextOutline, chevronForward, addOutline, checkmarkDone, ellipseOutline 
} from 'ionicons/icons';

import { routes } from './app/app.routes'; 
import { AppComponent } from './app/app.component';

// Registrar los iconos globalmente para evitar fallos de renderizado
addIcons({
  'sunny': sunny,
  'moon': moon,
  'add': add,
  'add-outline': addOutline,
  'checkmark': checkmark,
  'checkmark-done': checkmarkDone,
  'list-circle': listCircle,
  'rocket': rocket,
  'sparkles': sparkles,
  'document-text-outline': documentTextOutline,
  'chevron-forward': chevronForward,
  'ellipse-outline': ellipseOutline
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },

    provideIonicAngular({ 
      mode: 'md'
    }), 

    provideRouter(
      routes, 
      withPreloading(PreloadAllModules),
      withComponentInputBinding()
    ),
    
    provideHttpClient(),
    
    importProvidersFrom(
      IonicStorageModule.forRoot({
        name: '__tasksdb',
        driverOrder: [Drivers.IndexedDB, Drivers.LocalStorage]
      })
    ),
  ],
}).catch((err) => console.error(err));