import { Injectable } from '@angular/core';
import { Utakmica } from './utakmica.model';
import { BehaviorSubject, Observable, catchError, switchMap } from 'rxjs';
import { DataService } from './data.service';
import { Klub } from './klub.model';
import { KlubService } from './klub.service';

@Injectable({
  providedIn: 'root'
})
export class UtakmicaService {

  private gameSubject : BehaviorSubject<Utakmica[]> = new BehaviorSubject<Utakmica[]>([]);
  games$ = this.gameSubject.asObservable();
  constructor(private dataService:DataService) {
  }

  loadexGames(){
    const today = new Date();
    today.setDate(today.getDate() - 1);
  
    this.dataService.getGames()
      .subscribe((games) => {
        const filteredGames = games.filter(game => new Date(game.gameDate) < today);
        const sortedGames = filteredGames.sort((a, b) => b.gameWeek - a.gameWeek); 
        this.gameSubject.next(sortedGames);
      });
  }
  
  loadnewGames(){
    const today = new Date();
    today.setDate(today.getDate() - 1);
    this.dataService.getGames()
      .subscribe((games) => {
        const filteredGames = games.filter(game => new Date(game.gameDate) >= today);
        const sortedGames = filteredGames.sort((a, b) => a.gameWeek - b.gameWeek); 
        this.gameSubject.next(sortedGames);
      });
  }
  
}
