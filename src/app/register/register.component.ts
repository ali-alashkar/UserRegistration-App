import { Component } from '@angular/core';
import { UserService } from '../user.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  username = '';
  password = '';
  errorMessage = '';
  successMessage = '';

  constructor(private userService: UserService) {}

  signUp(): void {
    this.successMessage = '';

    if (this.username.trim() === '' || this.password === '') {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    if (this.userService.exists(this.username)) {
      this.errorMessage = 'Username already exists';
      return;
    }

    this.userService.add(this.username, this.password);
    this.successMessage = `User "${this.username.trim()}" registered successfully`;
    this.username = '';
    this.password = '';
    this.errorMessage = '';
  }
}