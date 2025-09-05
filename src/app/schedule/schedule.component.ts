import { Component, OnInit } from '@angular/core';
import { Utakmica } from '../utakmica.model';
import { UtakmicaService } from '../utakmica.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.component.html',
  styleUrl: './schedule.component.css'
})
export class ScheduleComponent implements OnInit {
  games : Observable<Utakmica[]>;
  utakmicaService: any;

  constructor(private gameService : UtakmicaService){
    this.games = gameService.games$;
  }
  ngOnInit(): void {
    this.gameService.loadnewGames();
  }

}
