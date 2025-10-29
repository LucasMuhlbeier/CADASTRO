import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-cadastro-disciplinas',
  imports: [CommonModule],
  templateUrl: './cadastro-disciplinas.component.html',
  styleUrls: ['./cadastro-disciplinas.component.css']
})
export class CadastroDisciplinasComponent {
  novaDisciplina = { nome: '', professor: '', curso: '' };
  disciplinas: any[] = [];

  adicionarDisciplina() {
    if (this.novaDisciplina.nome && this.novaDisciplina.professor && this.novaDisciplina.curso) {
      this.disciplinas.push({ ...this.novaDisciplina });
      this.novaDisciplina = { nome: '', professor: '', curso: '' };
    }
  }
}
