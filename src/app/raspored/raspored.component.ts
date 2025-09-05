import { Component } from '@angular/core';
import { User } from '../user.model';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-raspored',
  templateUrl: './raspored.component.html',
  styleUrl: './raspored.component.css'
})
export class RasporedComponent {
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
