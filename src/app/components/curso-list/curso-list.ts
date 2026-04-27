import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CursoService } from '../../services/curso';
import { Curso } from '../../models/curso';

@Component({
  selector: 'app-curso-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './curso-list.html',
  styleUrls: ['./curso-list.css']
})
export class CursoListComponent {

  cursos: Curso[] = [];

  constructor(private cursoService: CursoService) {
    this.cursos = this.cursoService.getCursos();
  }
}