import { Injectable } from '@angular/core';
import {Aluno} from "../models/aluno.model";

@Injectable({
  providedIn: 'root'
})
export class AlunosService {

  private alunos: Aluno[] = []; 
  

  private nextId: number = 1;

  constructor() { }

  getAlunos(): Aluno[] {
    return this.alunos;
  }

  adicionarAluno(aluno: Aluno): void {

    aluno.id = this.nextId++;
    this.alunos.push(aluno);
    console.log(`Aluno ${aluno.nome} adicionado com ID ${aluno.id}`);
  }
}