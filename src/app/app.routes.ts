import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlunoComponent } from './aluno/aluno.component';
import { CadastroDisciplinasComponent } from './cadastro-disciplinas/cadastro-disciplinas.component';
import { CadastroProfessoresComponent } from './cadastro-professores/cadastro-professores.component';

export const routes: Routes = [
  { path: 'alunos', component: AlunoComponent },
  { path: 'disciplinas', component: CadastroDisciplinasComponent },
  { path: 'professores', component: CadastroProfessoresComponent },
  { path: '', redirectTo: '/alunos', pathMatch: 'full' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
