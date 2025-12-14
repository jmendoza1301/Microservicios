# Gestión de Tareas - Arquitectura de Microservicios

## Descripción del Proyecto
Esta es una aplicación web de 'Gestión de Tareas' diseñada bajo una arquitectura de microservicios independientes. El sistema demuestra la integración de múltiples servicios backend con un cliente frontend moderno.

## Prerrequisitos
Para ejecutar este proyecto correctamente, asegúrese de tener instaladas las siguientes herramientas en su entorno:
*   **Node.js**: Entorno de ejecución para JavaScript.
*   **NPM**: Gestor de paquetes de Node.
*   **Angular CLI**: Debe estar instalado de forma global (`npm install -g @angular/cli`).

## Arquitectura del Sistema
El sistema se compone de tres módulos principales:

1.  **Frontend (Angular)**: Interfaz de usuario que permite visualizar y gestionar la información. Interactúa con las APIs backend.
2.  **Usuarios Service (Node.js)**: Microservicio encargado de gestionar la información de los usuarios registrados.
3.  **Tareas Service (Node.js)**: Microservicio dedicado a la gestión de tareas, las cuales se vinculan a los usuarios.

## Guía de Ejecución (Paso a Paso)

Para poner en marcha el sistema completo, es necesario levantar cada componente por separado. Siga estas instrucciones abriendo **3 terminales distintas**:

### Terminal 1: Servicio de Usuarios
```bash
cd usuarios-service
npm install
node index.js
```
*   **Puerto**: `3001`
*   **URL**: `http://localhost:3001`

### Terminal 2: Servicio de Tareas
```bash
cd tareas-service
npm install
node index.js
```
*   **Puerto**: `3002`
*   **URL**: `http://localhost:3002`

### Terminal 3: Frontend
```bash
cd frontend
npm install
ng serve
```
*   **Puerto**: `4200`
*   **URL**: `http://localhost:4200`

---
*Nota: Asegúrese de iniciar los servicios en el orden indicado o simultáneamente antes de utilizar la interfaz web.*
