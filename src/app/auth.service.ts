import { Injectable } from '@angular/core';
import { User } from './user.model';
import { Subject } from 'rxjs';
import { UserService } from './user.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  user : User | null = null ;
  err = new Subject<string>();
  constructor(private userService : UserService, private router : Router) { }

  login(parameter : {username : string, pass : string}){
     let user = this.userService.getUser(parameter.username, parameter.pass);
     if(user){
      this.user = user;
      localStorage.setItem('user', JSON.stringify(this.user));
      this.router.navigate(['/']);
     }else {this.err.next("Netocan username ili lozinka ")};
  }



  logout(){
    this.user = null;
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  getUser(){
    let u = localStorage.getItem('user');
    if (!this.user && u) this.user = JSON.parse(u);
    else if (!this.user && !u) this.router.navigate(['/login']);
    return { ...this.user } as User;
  }
}
