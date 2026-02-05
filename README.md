## 🚀 Pasos para correr el proyecto


**Instalar dependencias:**
```
npm install
```
**Ejecutar en modo desarrollo:**
```
ionic serve
```
**Ejecutar pruebas unitarias:**
```
ng test
```
## 🧠 Decisiones técnicas

 - **Estados con Signals:** se utilizaron **signal** y **computed** para el manejo de hooks (Angular 18).
 - **Componentes Standalone:** Arquitectura moderna de Angular que mejora la carga diferida (lazy loading).
 - **Tailwind CSS:** Framework de CSS para dar un toque fluido, moderno y llamativo a la app.
## 🧰 Librerías utilizadas

-   **Ionic Framework:** Componentes de UI móviles.
-   **Tailwind CSS:** Framework de estilos _utility-first_.
-   **Capacitor Preferences:** Persistencia de datos en disco/local storage.
-   **HttpClient:** Módulo nativo para consumo de APIs REST.

## 📈 Mejoras con más tiempo

 - **Credenciales de usuario:** Para almacenar, diferenciar y proteger los datos de cada usuario, permitiendo el uso asíncrono de múltiples usuarios sin solapar información.
 - **Encriptación de credenciales:** Capas de seguridad (JWT) para intermediar comunicación con APIs; validar credenciales para evitar saturación de solicitudes.
 - **Notificaciones push:** Para mantener informado al usuario sobre tareas pendientes; también sería buena idea poder configurar recordatorios al momento de crear una tarea.
 - **Eliminar/editar tareas:** No ha estado dentro de los requerimientos, pero son funciones fundamentales. Otras ideas pueden ser: Drag&Drop para reordenar las tareas, un nuevo estado de 'Prioridad', entre otros.
