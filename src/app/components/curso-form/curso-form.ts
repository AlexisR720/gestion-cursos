import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CursoService } from '../../services/curso';
import { Curso } from '../../models/curso';

@Component({
  selector: 'app-curso-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './curso-form.html',
  styleUrls: ['./curso-form.css']
})
export class CursoFormComponent {

  curso: Curso = {
    id: 0,
    nombre: '',
    categoria: '',
    docente: '',
    modalidad: '',
    duracionHoras: 0,
    vacantes: 0,
    costo: 0,
    fechaInicio: '',
    activo: true,
    descripcion: ''
  };

  constructor(private cursoService: CursoService) {}

  guardar() {
    this.cursoService.addCurso(this.curso);
    alert('Curso guardado correctamente');
  }
}