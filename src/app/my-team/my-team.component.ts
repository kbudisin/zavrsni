import { Component, OnInit } from '@angular/core';
import { User } from '../user.model';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-my-team',
  templateUrl: './my-team.component.html',
  styleUrl: './my-team.component.css'
})
export class MyTeamComponent implements OnInit{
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
