export interface Curso {
  id: number;
  nombre: string;
  categoria: string;
  docente: string;
  modalidad: string;
  duracionHoras: number;
  vacantes: number;
  costo: number;
  fechaInicio: string;
  activo: boolean;
  descripcion: string;
}