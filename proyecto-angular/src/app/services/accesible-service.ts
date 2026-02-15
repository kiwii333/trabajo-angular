import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AccesibleService {
  // El "túnel" por donde viajan los comandos
  private commandSource = new Subject<string>();
  command$ = this.commandSource.asObservable();

  // Método para disparar la acción
  runCommand(command: string) {
    this.commandSource.next(command);
  }
}
