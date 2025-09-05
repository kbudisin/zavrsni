import { Component, OnInit } from '@angular/core';
import { UtakmicaService } from '../utakmica.service';
import { Utakmica } from '../utakmica.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-utakmice',
  templateUrl: './utakmice.component.html',
  styleUrl: './utakmice.component.css'
})
export class UtakmiceComponent implements OnInit{
  games : Observable<Utakmica[]>;
  utakmicaService: any;

  constructor(private gameService : UtakmicaService){
    this.games = gameService.games$;
  }
  ngOnInit(): void {
    this.gameService.loadexGames();
  }

}
