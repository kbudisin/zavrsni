import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, take, tap } from 'rxjs';
import { Igrac } from './igrac.model';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class IgracService {

  private playerSubject : BehaviorSubject<Igrac[]> = new BehaviorSubject<Igrac[]>([]);
  igraci$ = this.playerSubject.asObservable()
  

  private draftPlayersSubject: BehaviorSubject<Igrac[]> = new BehaviorSubject<Igrac[]>([]);
  draftPlayers$ = this.draftPlayersSubject.asObservable();

  constructor(private dataService:DataService) {}

  /*loadPlayers(id : string){
    this.dataService.getPlayers()
    .subscribe((players) => {
      const filtredPlayers = players.filter(p => p.idKlub === id); 
        this.playerSubject.next(filtredPlayers);
    })
  } */
  loadPlayers(){
    this.dataService.getPlayers()
    .subscribe((players) => {

        this.playerSubject.next(players);
    })
  }
  
  getPlayerById(id: string): Observable<Igrac> {
    return this.dataService.getPlayerID(id);
  }

  /*loadnajStrijelci(){
    this.dataService.getPlayers()
    .subscribe((players) => {
      const sortedPlayers = players.sort((a, b) => b.goals - a.goals).slice(0,20); 
        this.playerSubject.next(sortedPlayers);
    })
  }*/
    loadnajStrijelci() {
      this.dataService.getPlayers()
        .subscribe((players) => {
          const sortedPlayers = players.sort((a, b) => {
            if (b.goals === a.goals) {
              return b.asists - a.asists; 
            } else {
              return b.goals - a.goals;
            }
          }).slice(0, 20); 
          
          this.playerSubject.next(sortedPlayers);
        });
    }

  updatePlayer(playerId: string, player: Igrac): Observable<Igrac> {
    return this.dataService.updatePlayer(playerId,player);
  }

  updateAllPlayersGameWeekPoints(newPoints: number): Observable<void> {
    return this.dataService.updateAllPlayersGameWeekPoints(newPoints);
  }

  addPlayerToDraft(player: Igrac) {
    this.draftPlayers$.pipe(
      take(1), 
      tap(draftPlayers => {
        const updatedDraftPlayers = [...draftPlayers, player];
        this.draftPlayersSubject.next(updatedDraftPlayers);
      })
    ).subscribe();
  }

  removePlayerFromDraft(playerId: string) {
    this.draftPlayers$.pipe(
      take(1), 
      tap(draftPlayers => {
        const updatedDraftPlayers = draftPlayers.filter(player =>player._id!== playerId);
        this.draftPlayersSubject.next(updatedDraftPlayers);
      })
    ).subscribe();
  } 
  
}
