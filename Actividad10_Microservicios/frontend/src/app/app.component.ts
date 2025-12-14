import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
}

interface Tarea {
  id: number;
  descripcion: string;
  usuarioId: number;
}

interface UsuarioConTareas extends Usuario {
  tareas: Tarea[];
  showAddTask?: boolean;
  newTaskDescription?: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'frontend';
  usuarios: UsuarioConTareas[] = [];
  nuevoUsuario: Partial<Usuario> = { nombre: '', apellido: '' };

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    const usuarios$ = this.http.get<Usuario[]>('http://localhost:3001/usuarios');
    const tareas$ = this.http.get<Tarea[]>('http://localhost:3002/tareas');

    forkJoin([usuarios$, tareas$]).subscribe({
      next: ([usuarios, tareas]) => {
        this.usuarios = usuarios.map(u => ({
          ...u,
          tareas: tareas.filter(t => t.usuarioId === u.id),
          showAddTask: false,
          newTaskDescription: ''
        }));
      },
      error: (err) => console.error('Error fetching data', err)
    });
  }

  agregarUsuario() {
    if (!this.nuevoUsuario.nombre?.trim() || !this.nuevoUsuario.apellido?.trim()) {
      alert('Por favor complete nombre y apellido');
      return;
    }
    this.http.post<Usuario>('http://localhost:3001/usuarios', this.nuevoUsuario)
      .subscribe(() => {
        this.nuevoUsuario = { nombre: '', apellido: '' };
        this.cargarDatos();
      });
  }

  toggleAddTask(user: UsuarioConTareas) {
    user.showAddTask = !user.showAddTask;
  }

  agregarTarea(user: UsuarioConTareas) {
    if (!user.newTaskDescription) return;
    const nuevaTarea = {
      descripcion: user.newTaskDescription,
      usuarioId: user.id
    };
    this.http.post('http://localhost:3002/tareas', nuevaTarea)
      .subscribe(() => {
        user.newTaskDescription = '';
        user.showAddTask = false;
        this.cargarDatos();
      });
  }
}
