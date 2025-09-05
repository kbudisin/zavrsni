import { Component, OnInit } from '@angular/core';
import { Utakmica } from '../utakmica.model';
import { Observable } from 'rxjs';
import { UtakmicaService } from '../utakmica.service';
import { User } from '../user.model';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-rezultati',
  templateUrl: './rezultati.component.html',
  styleUrl: './rezultati.component.css'
})
export class RezultatiComponent implements OnInit {


  users: User[] = [];
  user: User | null = null;


  constructor( private authService : AuthService){
  }
  ngOnInit(): void {
    this.user = this.authService.getUser();
  }
  logout(){
    this.authService.logout();
  }
}
