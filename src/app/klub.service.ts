import { Injectable } from '@angular/core';
import { DataService } from './data.service';
import { Klub } from './klub.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class KlubService {

  private clubSubject : BehaviorSubject<Klub[]> = new BehaviorSubject<Klub[]>([]);
  clubs$ = this.clubSubject.asObservable();

  constructor(private dataService:DataService) {}

  loadClubs(){
    this.dataService.getKlubs()
    .subscribe((clubs) => {
      const sortedClubs = clubs.sort((a, b) => b.points - a.points); 
        this.clubSubject.next(sortedClubs);
    })
  }
  editKlub(club : Klub) {
    const {_id : id, ...rest} = club;
    this.dataService.editClub(id!,rest)
         .subscribe(() => {
           const updatedClubs = this.clubSubject.value.map(c => c._id === c._id ? club : c);
           this.clubSubject.next(updatedClubs)
    });
  }
}
