import { Injectable } from '@angular/core';
import { DataService } from './data.service';
import { Stat } from './stat.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StatService {

  constructor(private dataService: DataService) { }
  


   getAllStats(): Observable<Stat[]> {
    return this.dataService.getAllStats();
  }


  getStatById(statId: string): Observable<Stat> {
    return this.dataService.getStatById(statId);
  }


  addStat(stat: Stat): Observable<Stat> {
    return this.dataService.addStat(stat);
  }


  updateStat(statId: string, stat: Stat): Observable<Stat> {
    return this.dataService.updateStat(statId, stat);
  }


  deleteStat(statId: string): Observable<void> {
    return this.dataService.deleteStat(statId);
  }

   getStatByPlayerId(playerId: string): Observable<Stat> {
    return this.dataService.getStatByPlayerId(playerId);
  }
}
