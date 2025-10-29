import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-cadastro-professores',
  imports: [CommonModule],
  templateUrl: './cadastro-professores.component.html',
  styleUrls: ['./cadastro-professores.component.css']
})
export class CadastroProfessoresComponent {
  novoProfessor = { matricula: '', nome: '', cpf: '', dataAdmissao: '' };
  professores: any[] = [];

  adicionarProfessor() {
    if (
      this.novoProfessor.matricula &&
      this.novoProfessor.nome &&
      this.novoProfessor.cpf &&
      this.novoProfessor.dataAdmissao
    ) {
      this.professores.push({ ...this.novoProfessor });
      this.novoProfessor = { matricula: '', nome: '', cpf: '', dataAdmissao: '' };
    }
  }
}
