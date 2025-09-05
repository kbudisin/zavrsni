import { Component, OnInit } from '@angular/core';
import { catchError, forkJoin, Observable, of, switchMap } from 'rxjs';
import { Igrac } from '../igrac.model';
import { IgracService } from '../igrac.service';
import { DataService } from '../data.service';
import { AuthService } from '../auth.service';
import { Draft } from '../draft.model';
import { DraftService } from '../draft.service';
import { Klub } from '../klub.model';
import { User } from '../user.model';

@Component({
  selector: 'app-draft',
  templateUrl: './draft.component.html',
  styleUrl: './draft.component.css'
})
export class DraftComponent implements OnInit {
  players : Observable<Igrac[]>;
  draftPlayers: Observable<Igrac[]>;
  filteredPlayers: Igrac[] = [];
  uniquePositions: string[] = [];
  uniqueClubs: Klub[] = [];
  selectedPosition: string = '';
  selectedClub: string = '';

  goalkeeper: Igrac | null = null;
  defenders: Igrac[] = [];
  midfielders: Igrac[] = [];
  forwards: Igrac[] = [];

  userId!: string;
  userDraft: Draft | null = null; 

  budget: number = 80; 
  totalCost: number = 0; 

  users: User[] = [];
  user: User | null = null;

  draftCompleteMessage: string | null = null;
  tooManyPlayersFromSameClubMessage: string | null = null;

  constructor(private playerService : IgracService, private dataService : DataService, private authService : AuthService, private draftService : DraftService){
    this.players = playerService.igraci$;
    this.draftPlayers = playerService.draftPlayers$;
    this.user = this.authService.getUser();

  }
  
  ngOnInit(): void {

    
    const user = this.authService.getUser();
    if(user && user._id){
    this.userId = user._id;
    this.loadDraft();
    }

    this.playerService.loadPlayers();


    this.players.subscribe(players => {
      this.filteredPlayers = players;
      this.extractUniqueFilters(players);
      this.filterPlayers();
    });

    this.calculateTotalCost();
  }
  loadDraft(): void {
    this.dataService.getDraftByUserId(this.userId).subscribe(
      (draft: Draft) => {
        if (draft) {
          this.userDraft = draft;
          this.populateDraftPositions();
        }
      },
      (error) => {
        console.error('Error fetching draft', error);
      }
    );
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


  addToDraft(player: Igrac): void {
    if (this.isPlayerInDraft(player._id) || this.totalCost + player.price > this.budget) {
      return;
    }

    switch (player.position) {
      case 'GK':
        if (!this.goalkeeper) {
          this.goalkeeper = player;
          this.calculateTotalCost();
        }
        break;
      case 'LB':
      case 'RB':
      case 'CB':
        if (this.defenders.length < 4) {
          this.defenders.push(player);
          this.calculateTotalCost();
        }
        break;
      case 'CM':
      case 'CDM':
      case 'CAM':
      case 'LW':
      case 'RW':
        if (this.midfielders.length < 4) {
          this.midfielders.push(player);
          this.calculateTotalCost();
        }
        break;
      case 'ST':
        if (this.forwards.length < 2) {
          this.forwards.push(player);
          this.calculateTotalCost();
        }
        break;
    }
  }

  removeFromDraft(playerId: string): void {
    let removedPlayer: Igrac | null = null;

    if (this.goalkeeper && this.goalkeeper._id === playerId) {
      removedPlayer = this.goalkeeper;
      this.goalkeeper = null;
    } else if (this.defenders.some(defender => defender._id === playerId)) {
      removedPlayer = this.defenders.find(defender => defender._id === playerId) || null;
      this.defenders = this.defenders.filter(defender => defender._id !== playerId);
    } else if (this.midfielders.some(midfielder => midfielder._id === playerId)) {
      removedPlayer = this.midfielders.find(midfielder => midfielder._id === playerId) || null;
      this.midfielders = this.midfielders.filter(midfielder => midfielder._id !== playerId);
    } else if (this.forwards.some(forward => forward._id === playerId)) {
      removedPlayer = this.forwards.find(forward => forward._id === playerId) || null;
      this.forwards = this.forwards.filter(forward => forward._id !== playerId);
    }

    if (removedPlayer) {
      this.calculateTotalCost();
    }
  }

  isPlayerInDraft(playerId: string): boolean {
    return this.goalkeeper && this.goalkeeper._id === playerId ||
           this.defenders.some(defender => defender._id === playerId) ||
           this.midfielders.some(midfielder => midfielder._id === playerId) ||
           this.forwards.some(forward => forward._id === playerId);
  }

  
  saveDraft(): void {
    if (!this.isDraftComplete() || this.totalCost > this.budget || this.hasMoreThanThreePlayersFromSameClub() ) {
      this.checkDraftStatus();
      return;
    }

    const updatedDraft: Draft = {
      _id: this.userDraft?._id || '',
      gk1: this.goalkeeper ? this.goalkeeper._id : 'null',
      cb1: this.defenders[0] ? this.defenders[0]._id :'null',
      cb2: this.defenders[1] ? this.defenders[1]._id : 'null',
      cb3: this.defenders[2] ? this.defenders[2]._id : 'null',
      cb4: this.defenders[3] ? this.defenders[3]._id :'null',
      cm1: this.midfielders[0] ? this.midfielders[0]._id :'null',
      cm2: this.midfielders[1] ? this.midfielders[1]._id : 'null',
      cm3: this.midfielders[2] ? this.midfielders[2]._id : 'null',
      cm4: this.midfielders[3] ? this.midfielders[3]._id : 'null',
      st1: this.forwards[0] ? this.forwards[0]._id : 'null',
      st2: this.forwards[1] ? this.forwards[1]._id : 'null',
      name: this.userDraft?.name || 'New Draft',
      gameweekPoints: this.userDraft?.gameweekPoints || 0,
      totalPoints: this.userDraft?.totalPoints || 0,
      userId: this.userId
    };

    this.draftService.saveDraft(updatedDraft).subscribe(
      (draft) => {
        console.log('Draft saved successfully', draft);
      },
      (error) => {
        console.error('Error saving draft', error);
      }
    );
  }
  checkDraftStatus(): void {
    this.draftCompleteMessage = null;
    this.tooManyPlayersFromSameClubMessage = null;

    if (!this.isDraftComplete()) {
      this.draftCompleteMessage = 'Draft is not complete.';
    }

    if (this.hasMoreThanThreePlayersFromSameClub()) {
      this.tooManyPlayersFromSameClubMessage = 'More than 3 players from the same club.';
    }
  }

  isDraftComplete(): boolean {
    return this.goalkeeper !== null &&
           this.defenders.length === 4 &&
           this.midfielders.length === 4 &&
           this.forwards.length === 2;
  }

  private extractUniqueFilters(players: Igrac[]): void {
    
    const clubIds = new Set<string>();
    players.forEach(player => clubIds.add(player.clubId));
    
    
    const clubObservables = Array.from(clubIds).map(clubId => this.dataService.getKlubID(clubId));
    forkJoin(clubObservables).subscribe(clubs => {
      this.uniqueClubs = clubs;
      this.uniquePositions = [...new Set(players.map(player => player.position))];
    });
  }

  private filterPlayers(): void {
    this.players.subscribe(players => {
      this.filteredPlayers = players.filter(player => 
        (this.selectedPosition === '' || player.position === this.selectedPosition) &&
        (this.selectedClub === '' || player.clubId === this.selectedClub)
      );
    });
  }

  onPositionChange(position: string): void {
    this.selectedPosition = position;
    this.filterPlayers();
  }

  onClubChange(clubId: string): void {
    this.selectedClub = clubId;
    this.filterPlayers();
  }


  hasMoreThanThreePlayersFromSameClub(): boolean {
    const allPlayers = [
      this.goalkeeper,
      ...this.defenders,
      ...this.midfielders,
      ...this.forwards
    ].filter(player => player !== null) as Igrac[];
  
    const clubCounts: { [clubId: string]: number } = {};
  
    allPlayers.forEach(player => {
      if (clubCounts[player.clubId]) {
        clubCounts[player.clubId]++;
      } else {
        clubCounts[player.clubId] = 1;
      }
    });
  
    return Object.values(clubCounts).some(count => count > 3);
  }
  calculateTotalCost(): void {
    const allPlayers = [
      this.goalkeeper,
      ...this.defenders,
      ...this.midfielders,
      ...this.forwards
    ].filter(player => player !== null) as Igrac[];
  
    this.totalCost = allPlayers.reduce((sum, player) => sum + (player.price || 0), 0);
  }
}
