import { Injectable } from '@angular/core';
import { environment } from '../environments/enviroment';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { User } from './user.model';
import { Klub } from './klub.model';
import { Utakmica } from './utakmica.model';
import { Igrac,  } from './igrac.model';
import { Draft  } from './draft.model';
import { Stat  } from './stat.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private userUrl = environment.apiUrl + "users/";
  private klubUrl = environment.apiUrl + "clubs/";
  private utakmicaUrl = environment.apiUrl + "games/";
  private igracUrl = environment.apiUrl + "players/";
  private draftUrl = environment.apiUrl + "drafts/";
  private statUrl = environment.apiUrl + "stats/";

  constructor(private http:HttpClient) { }

  getUsers(){
    return this.http.get<User[]>(this.userUrl)
    .pipe(map((res:any) => {
      const users=[];
      for (let key in res){
       users.push({...res[key], id:key});
      }
      return users;
    }));
  }
  addUser(user: User) {
    return this.http.post(this.userUrl, user);
  }

  
  getKlubs(){
    return this.http.get<Klub[]>(this.klubUrl);
  }
  getKlubID(id : string){
    return this.http.get<Klub>(this.klubUrl + id);
  }
  editClub(id: string, club:Klub){
    return this.http.patch(this.klubUrl + id, club);
  }

  getGames(){
    return this.http.get<Utakmica[]>(this.utakmicaUrl);
  }
  getGameID(id : string){
    return this.http.get<Utakmica>(this.utakmicaUrl + id);
  }
  getClubName(clubId: string): Observable<string> {
    return this.getKlubID(clubId).pipe(
      map((club: Klub) => club.name),
      catchError((error: any) => {
        console.error('Error getting club name:', error);
        return of('Unknown Club');
      })
    );
  }
  getPlayers(){
    return this.http.get<Igrac[]>(this.igracUrl);
  }
  getPlayerID(id : string): Observable<Igrac>{
    return this.http.get<Igrac>(this.igracUrl + id);
  }
  getPlayersKlubId(idKlub : string){
    const igraciKlubUrl =  environment.apiUrl + "players/${idKlub}"
    return this.http.get<Igrac[]>(igraciKlubUrl + idKlub);
  }

  updatePlayer(playerId: string, player: Igrac): Observable<Igrac> {
    return this.http.put<Igrac>(`${this.igracUrl}/${playerId}`, player);
  }
 
  getAllDrafts(): Observable<Draft[]> {
    return this.http.get<Draft[]>(this.draftUrl);
  }
  /*getAllDrafts() {
    return this.http.get<Draft[]>(this.draftUrl);
  }*/

  getDraftByUserId(userId: string) : Observable<Draft>{
    return this.http.get<Draft>(this.draftUrl + userId);
  }


  saveDraft(draft: Draft): Observable<Draft> {
    return this.http.post<Draft>(this.draftUrl, draft);
  }

  updateDraft(draftId: string, draft: Draft): Observable<Draft> {
    return this.http.put<Draft>(`${this.draftUrl}${draftId}`, draft);
  }

  
  deleteDraft(draftId: string): Observable<void> {
    return this.http.delete<void>(`${this.draftUrl}${draftId}`);
  }

  getAllStats(): Observable<Stat[]> {
    return this.http.get<Stat[]>(this.statUrl);
  }

  
  getStatById(statId: string): Observable<Stat> {
    return this.http.get<Stat>(`${this.statUrl}${statId}`);
  }

 
  addStat(stat: Stat): Observable<Stat> {
    return this.http.post<Stat>(this.statUrl, stat);
  }

 
  updateStat(statId: string, stat: Stat): Observable<Stat> {
    return this.http.put<Stat>(`${this.statUrl}${statId}`, stat);
  }

  deleteStat(statId: string): Observable<void> {
    return this.http.delete<void>(`${this.statUrl}${statId}`);
  }

  getStatByPlayerId(playerId: string): Observable<Stat> {
    return this.http.get<Stat>(`${this.statUrl}/player/${playerId}`);
  }

  updateAllPlayersGameWeekPoints(newPoints: number): Observable<void> {
    return this.http.patch<void>(`${this.igracUrl}/gameWeekPoints`, { newPoints });
  }
}
