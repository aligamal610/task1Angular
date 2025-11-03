import { Component } from '@angular/core';
import { User } from './user';

@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {

  showUsers = true;

  users: User[] = [
  { id: 1, name: 'Ali Gamal',email:'all@export.com' ,active: true },
  { id: 2, name: 'Sara Mohamed',email:'all@export.com' , active: false },
  { id: 3, name: 'Omar Ahmed',email:'all@export.com' , active: true }
  ];

  toggle(){
    this.showUsers = !this.showUsers;
  }





}
