import { Injectable } from '@angular/core';
import { Curso } from '../models/curso';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  private cursos: Curso[] = [];

  getCursos(): Curso[] {
    return this.cursos;
  }

  getCurso(id: number): Curso | undefined {
    return this.cursos.find(c => c.id === id);
  }

  addCurso(curso: Curso): void {
    curso.id = this.cursos.length + 1;
    this.cursos.push(curso);
  }

  updateCurso(curso: Curso): void {
    const i = this.cursos.findIndex(c => c.id === curso.id);
    if (i !== -1) this.cursos[i] = curso;
  }

  deleteCurso(id: number): void {
    this.cursos = this.cursos.filter(c => c.id !== id);
  }
}