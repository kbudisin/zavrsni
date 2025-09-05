import { Component, OnInit } from '@angular/core';
import { Klub } from '../klub.model';
import { Observable, map } from 'rxjs';
import { KlubService } from '../klub.service';
import { User } from '../user.model';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { IgracService } from '../igrac.service';
import { Igrac } from '../igrac.model';


@Component({
  selector: 'app-klubovi',
  templateUrl: './klubovi.component.html',
  styleUrl: './klubovi.component.css'
})
export class KluboviComponent  implements OnInit{
  clubs : Observable<Klub[]>;
  users: User[] = [];
  user: User | null = null;

  players : Observable<Igrac[]>;

  constructor(private clubService : KlubService,private authService : AuthService,private playerService : IgracService ){
    this.clubs = clubService.clubs$;
    this.players = playerService.igraci$;
  }
  

  ngOnInit(): void {
    this.user = this.authService.getUser();
    this.clubService.loadClubs();
    this.playerService.loadPlayers();

  }
  logout(){
    this.authService.logout();
  }


}
