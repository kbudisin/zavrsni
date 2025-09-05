import { Component, OnInit } from '@angular/core';
import { User } from '../user.model';
import { AuthService } from '../auth.service';

import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { Klub } from '../klub.model';
import { KlubService } from '../klub.service';
import { Router } from '@angular/router';
import { TablicaComponent } from '../tablica/tablica.component';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  users: User[] = [];
  user: User | null = null;
  


  constructor(  private authService : AuthService){}

  ngOnInit(): void {
    this.user = this.authService.getUser();
  }
  logout(){
    this.authService.logout();
  }

}
