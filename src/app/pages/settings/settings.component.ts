import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

// Imports de Angular Material, uno por modulo como se vio en la clase anterior
import { MatCardModule }      from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule }     from '@angular/material/input';
import { MatButtonModule }    from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

// aqui describimos las propiedades del objeto que en este caso solo texto
export interface UserData {
  name: string;
  email: string;
}

@Component({
  selector: 'app-settings',
  standalone: true,   // ← indica que es standalone

  // Todo lo que usemos en el html esta declarado aqui
  //tuve problemas con usar Matcard en html por no declararlo aqui
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
  ],
//decimos la direccion correcta
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {

  // declaramos este componente padre para pasar compentes desde HTML
  //al parecer al copearlos es buena practica
  @Input() userData: UserData = { name: '', email: '' };
  @Input() editable: boolean = true;

  // aqui hacemos lo contrario, es de hijo a padre guardando un formulario o cancelar
  @Output() saved     = new EventEmitter<UserData>();
  @Output() cancelled = new EventEmitter<void>();

  // Copia local para no mutar el @Input directamente
  form: UserData = { name: '', email: '' };

  constructor(private snackBar: MatSnackBar) {}
//copeamos en input de forma local
  ngOnInit(): void {
    this.form = { ...this.userData };
  }
//emite los datos al padre 
  onSave(): void {
    this.saved.emit(this.form);
    this.snackBar.open('Guardado correctamente', 'Cerrar', {
      duration: 3000,
    });
  }
//descarta los cambios y avisa al padre
  onCancel(): void {
    this.form = { ...this.userData };
    this.cancelled.emit();
  }
}
