import { Routes } from '@angular/router';
import { CursoListComponent } from './components/curso-list/curso-list.component';
import { CursoFormComponent } from './components/curso-form/curso-form.component';
import { CursoDetailComponent } from './components/curso-detail/curso-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'cursos', pathMatch: 'full' },

  // 📋 LISTA DE CURSOS
  { path: 'cursos', component: CursoListComponent },

  // ➕ CREAR CURSO
  { path: 'cursos/nuevo', component: CursoFormComponent },

  // ✏ EDITAR CURSO
  { path: 'cursos/editar/:id', component: CursoFormComponent },

  // 👁 DETALLE CURSO
  { path: 'cursos/detalle/:id', component: CursoDetailComponent }
];
