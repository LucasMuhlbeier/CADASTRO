import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Aluno } from '../models/aluno.model'; // Verifique o caminho
import { AlunosService } from '../services/aluno.service'; // Verifique o caminho

@Component({
  selector: 'app-aluno',
  templateUrl: './aluno.component.html',
  styleUrls: ['./aluno.component.css']
})
export class AlunoComponent {
  
  // Objeto que o formulário irá preencher
  novoAluno: Aluno = {
    id: 0, 
    nome: '', 
    idade: 0, 
    email: ''
  }; 

  // Injeta o serviço de dados (AlunosService) e o Router
  constructor(
    private alunosService: AlunosService, 
    private router: Router
  ) { }

  // Função chamada ao clicar em "Salvar" no formulário
  adicionarAluno(): void {
    this.alunosService.adicionarAluno(this.novoAluno);
    
    // Após salvar, navega de volta para a lista (rota '/alunos')
    this.router.navigate(['/alunos']);
  }
}