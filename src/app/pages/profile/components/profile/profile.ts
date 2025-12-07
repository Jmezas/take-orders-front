import { Component, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  imports: [FormsModule, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  auth = inject(AuthService);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  razonSocial = signal<string>('');
  address = signal<string>('');
  phone = signal<string>('');
  isEditing = signal<boolean>(false);

  ngOnInit() {
    const user = this.auth.currentUser();
    if (user) {
      this.razonSocial.set(user.razonSocial);
      this.address.set(user.address);
      this.phone.set(user.phone);
    }
  }

  toggleEdit() {
    this.isEditing.set(!this.isEditing());
  }

  saveProfile() {
    const user = this.auth.currentUser();
    if (user && this.isBrowser) {
      const updatedUser = {
        ...user,
        razonSocial: this.razonSocial(),
        address: this.address(),
        phone: this.phone()
      };
      this.auth.currentUser.set(updatedUser);
      localStorage.setItem('ab_user', JSON.stringify(updatedUser));
      this.isEditing.set(false);
      alert('Perfil actualizado correctamente');
    }
  }

  cancelEdit() {
    const user = this.auth.currentUser();
    if (user) {
      this.razonSocial.set(user.razonSocial);
      this.address.set(user.address);
      this.phone.set(user.phone);
    }
    this.isEditing.set(false);
  }
}
