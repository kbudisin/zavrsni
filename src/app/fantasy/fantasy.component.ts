import { Component, OnInit } from '@angular/core';
import { User } from '../user.model';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-fantasy',
  templateUrl: './fantasy.component.html',
  styleUrl: './fantasy.component.css'
})
export class FantasyComponent implements OnInit{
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
