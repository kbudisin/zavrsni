import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

import { KlubService } from '../klub.service';

import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { Schema } from 'mongoose';
import { Klub } from '../klub.model';
import { AuthService } from '../auth.service';
import { User } from '../user.model';

@Component({
  selector: 'app-tablica',
  templateUrl: './tablica.component.html',
  styleUrl: './tablica.component.css'
})
export class TablicaComponent  implements OnInit{
  users: User[] = [];
  user: User | null = null;
  clubs : Observable<Klub[]>;

  constructor(private clubService : KlubService,private authService : AuthService){
    this.clubs = clubService.clubs$;
  }
  
  ngOnInit(): void {
    this.clubService.loadClubs();
    this.user = this.authService.getUser();
  }
  
}
