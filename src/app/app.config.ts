// src/app/app.config.ts

import { ApplicationConfig, importProvidersFrom } from '@angular/core'; 
import { provideRouter } from '@angular/router';
import { routes } from './app.routes'; // Linha já corrigida
import { FormsModule } from '@angular/forms'; // <-- 1. Este import é necessário!

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), 
    
    // 2. Esta linha injeta o FormsModule para o ngModel
    importProvidersFrom(FormsModule) 
  ]
};