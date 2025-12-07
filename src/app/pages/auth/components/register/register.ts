import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  router = inject(Router);

  documentType: 'RUC' | 'DNI' = 'RUC';
  documentNumber = '';
  razonSocial = '';
  address = '';
  phone = '';
  username = '';
  password = '';
  confirmPassword = '';

  onSubmit() {
    if (this.password !== this.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    // Simulación de registro
    const user = {
      documentType: this.documentType,
      documentNumber: this.documentNumber,
      razonSocial: this.razonSocial,
      address: this.address,
      phone: this.phone,
      username: this.username
    };

    console.log('Usuario registrado:', user);
    alert('Registro exitoso. Ahora puedes iniciar sesión.');
    this.router.navigate(['/auth/login']);
  }
}
