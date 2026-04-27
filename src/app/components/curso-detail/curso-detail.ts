import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CursoService } from '../../services/curso';
import { Curso } from '../../models/curso';

@Component({
  selector: 'app-curso-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './curso-detail.html',
  styleUrls: ['./curso-detail.css']
})
export class CursoDetailComponent {

  curso?: Curso;

  constructor(
    private route: ActivatedRoute,
    private cursoService: CursoService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.curso = this.cursoService.getCurso(id);
  }
}