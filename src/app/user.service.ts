import { Injectable } from '@angular/core';

export interface User {
  username: string;
  passwordLength: number;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users: User[] = [];

  exists(username: string): boolean {
    const name = username.trim().toLowerCase();
    return this.users.some((u) => u.username.toLowerCase() === name);
  }

  add(username: string, password: string): void {
    this.users.push({ username: username.trim(), passwordLength: password.length });
  }

  remove(index: number): void {
    this.users.splice(index, 1);
  }
}