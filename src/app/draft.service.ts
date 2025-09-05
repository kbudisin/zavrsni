import { Injectable } from '@angular/core';
import { DataService } from './data.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { Igrac } from './igrac.model';
import { Draft } from './draft.model';

@Injectable({
  providedIn: 'root'
})
export class DraftService {

  private draftPlayersSubject: BehaviorSubject<Igrac[]> = new BehaviorSubject<Igrac[]>([]);
  draftPlayers$ = this.draftPlayersSubject.asObservable();
  
  constructor(private dataService:DataService) { }

  getAllDrafts(): Observable<Draft[]> {
    return this.dataService.getAllDrafts();
  }
  /*getAllDrafts() {
    return this.http.get<Draft[]>(this.draftUrl);
  }*/

  getDraftByUserId(userId: string) : Observable<Draft>{
    return this.dataService.getDraftByUserId(userId);
  }

  
  saveDraft(draft: Draft): Observable<Draft> {
    return this.dataService.saveDraft(draft);
  }

   
   updateDraft(draftId: string, draft: Draft): Observable<Draft> {
    return this.dataService.updateDraft(draftId, draft);
  }

  
  deleteDraft(draftId: string): Observable<void> {
    return this.dataService.deleteDraft(draftId);
  }
}
