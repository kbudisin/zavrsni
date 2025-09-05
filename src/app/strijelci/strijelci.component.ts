import { Component } from '@angular/core';
import { Klub } from '../klub.model';
import { Observable } from 'rxjs';
import { KlubService } from '../klub.service';
import { IgracService } from '../igrac.service';
import { Igrac } from '../igrac.model';
import { AuthService } from '../auth.service';
import { User } from '../user.model';

@Component({
  selector: 'app-strijelci',
  templateUrl: './strijelci.component.html',
  styleUrl: './strijelci.component.css'
})
export class StrijelciComponent {

  players : Observable<Igrac[]>;
  
  constructor(private playerService : IgracService){
    this.players = playerService.igraci$;
  }
  
  ngOnInit(): void {
    this.playerService.loadnajStrijelci();

  }
  
}
