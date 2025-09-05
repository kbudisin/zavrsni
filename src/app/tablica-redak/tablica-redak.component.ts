import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Klub } from '../klub.model';
import { User } from '../user.model';
import { DataService } from '../data.service';

@Component({
  selector: 'app-tablica-redak',
  templateUrl: './tablica-redak.component.html',
  styleUrl: './tablica-redak.component.css'
})
export class TablicaRedakComponent {
  @Input() c : Klub  | null = null;
  @Input() i : number = 0;
  @Input() user : User | null = null;
  edit = false;
  newPobjede : number = 0;
  newNerijeseno : number = 0;
  newPorazi : number = 0;

  constructor(private dataService : DataService){}
  onConfirmEdit() {
    this.edit = !this.edit;
    if(this.c && this.c._id){
    if(this.newPobjede > 0 ){
     this.c.points += 3;
     this.c.wins =this.c.wins + this.newPobjede;
     this.c.gamesPlayed += 1;
    }
    if(this.newPobjede < 0 ){
      this.c.points -= 3;
      this.c.wins =this.c.wins + this.newPobjede;
      this.c.gamesPlayed -= 1;
     }
    if(this.newNerijeseno > 0 ){

     this.c.points += 1;
     this.c.draws = this.c.draws + this.newNerijeseno;
     this.c.gamesPlayed += 1;
    }
    if(this.newNerijeseno < 0 ){

      this.c.points -= 1;
      this.c.draws = this.c.draws + this.newNerijeseno;
      this.c.gamesPlayed -= 1;
     }
    if(this.newPorazi> 0){

     this.c.lost = this.c.lost + this.newPorazi;
     this.c.gamesPlayed += 1;
    }
    if(this.newPorazi <  0){

      this.c.lost = this.c.lost - this.newPorazi;
      this.c.gamesPlayed -= 1;
     }

    this.dataService.editClub(this.c._id, this.c).subscribe();
  }
  }

  onEnterEdit() {
    this.edit = !this.edit;
  }
}
