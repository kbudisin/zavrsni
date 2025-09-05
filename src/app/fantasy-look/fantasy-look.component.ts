import { Component, OnInit } from '@angular/core';
import { IgracService } from '../igrac.service';
import { DataService } from '../data.service';
import { AuthService } from '../auth.service';
import { DraftService } from '../draft.service';
import { Igrac } from '../igrac.model';
import { Observable } from 'rxjs';
import { Draft } from '../draft.model';
import { StatService } from '../stat.service';

@Component({
  selector: 'app-fantasy-look',
  templateUrl: './fantasy-look.component.html',
  styleUrl: './fantasy-look.component.css'
})
export class FantasyLookComponent implements OnInit  {

  draftName: string = 'New Draft';
  isEditingName: boolean = false;
  

  players : Observable<Igrac[]>;
  
  goalkeeper: Igrac | null = null;
  defenders: Igrac[] = [];
  midfielders: Igrac[] = [];
  forwards: Igrac[] = [];
  
  userId!: string;
  userDraft: Draft | null = null;


  allDrafts: Draft[] = [];
  currentDraft: Draft | null = null;


  
  constructor(private playerService : IgracService, private dataService : DataService, private authService : AuthService, private draftService : DraftService, private statService : StatService){
    this.players = playerService.igraci$;

  }

  ngOnInit(): void {

    
    const user = this.authService.getUser();
    if(user && user._id){
    this.userId = user._id;
    this.playerService.loadPlayers();
    this.loadDraft();
    this.loadAllDrafts();
    }

  }


  loadAllDrafts(): void {
    this.draftService.getAllDrafts().subscribe(
      (drafts: Draft[]) => {
        this.allDrafts = drafts.sort((a, b) => b.totalPoints - a.totalPoints);
        if (this.allDrafts.length > 0) {
          this.loadDraft(); 
        }
      },
      (error) => {
        console.error('Error fetching drafts', error);
      }
    );
  }

  loadDraft(draft?: Draft): void {
    if (draft) {
      this.userDraft = draft;
      this.draftName = draft.name;
      this.populateDraftPositions();
    } else {
      this.dataService.getDraftByUserId(this.userId).subscribe(
        (draft: Draft) => {
          if (draft) {
            this.userDraft = draft;
            this.draftName = draft.name;
            this.populateDraftPositions();
            
          }
        },
        (error) => {
          console.error('Error fetching draft', error);
        }
      );
    }
  }
  
  populateDraftPositions(): void {
    if (this.userDraft) {
      this.playerService.getPlayerById(this.userDraft.gk1).subscribe(
        (player) => this.goalkeeper = player,
        (error) => console.error('Error fetching goalkeeper', error)
      );
      
      this.playerService.getPlayerById(this.userDraft.gk1).subscribe(player => this.goalkeeper = player);

      const defenderIds = [this.userDraft.cb1, this.userDraft.cb2, this.userDraft.cb3, this.userDraft.cb4];
      this.defenders = [];
      defenderIds.forEach(id => {
        this.playerService.getPlayerById(id).subscribe(
          (player) => this.defenders.push(player),
          (error) => console.error('Error fetching defender', error)
        );
      });
  
      const midfielderIds = [this.userDraft.cm1, this.userDraft.cm2, this.userDraft.cm3, this.userDraft.cm4];
      this.midfielders = [];
      midfielderIds.forEach(id => {
        this.playerService.getPlayerById(id).subscribe(
          (player) => this.midfielders.push(player),
          (error) => console.error('Error fetching midfielder', error)
        );
      });
  
      const forwardIds = [this.userDraft.st1, this.userDraft.st2];
      this.forwards = [];
      forwardIds.forEach(id => {
        this.playerService.getPlayerById(id).subscribe(
          (player) => this.forwards.push(player),
          (error) => console.error('Error fetching forward', error)
        );
      });
    }
  }
  toggleEditName(): void {
    this.isEditingName = !this.isEditingName;
  }

  saveDraftName(): void {
    if (this.userDraft) {
      this.userDraft.name = this.draftName;
      this.draftService.saveDraft(this.userDraft).subscribe(
        (draft) => {
          console.log('Draft name updated successfully', draft);
          this.isEditingName = false;
        },
        (error) => {
          console.error('Error saving draft name', error);
        }
      );
    }
  }

  formatPlayerName(fullName: string): string {
    const parts = fullName.split(' ');
    if (parts.length < 2) {
      return fullName; 
    }
    const initial = parts[0].charAt(0).toUpperCase();
    const lastName = parts.slice(1).join(' ');
    return `${initial}. ${lastName}`;
  }
}
