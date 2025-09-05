import { Component, OnInit } from '@angular/core';
import { User } from '../user.model';
import { AuthService } from '../auth.service';
import { Stat } from '../stat.model';
import { Igrac } from '../igrac.model';
import { IgracService } from '../igrac.service';
import { StatService } from '../stat.service';
import { BehaviorSubject, map, Observable, switchMap } from 'rxjs';
import { DraftService } from '../draft.service';
import { Draft } from '../draft.model';

@Component({
  selector: 'app-stats',
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.css'
})
export class StatsComponent implements OnInit {
  users: User[] = [];
  user: User | null = null;
  
  stats: Stat[] = [];
  editingStat: string | null = null; 
  playerNames: { [key: string]: string } = {}; 

  stats$: Observable<Stat[]> = new Observable();  

  editingGameWeek: boolean = false;
  currentGameWeek: number = 4; 
  newGameWeek: number = 0; 

  constructor(  private authService : AuthService, private igracService: IgracService, private statService: StatService, private draftService: DraftService)
  {
   
  }

  ngOnInit(): void {
    this.user = this.authService.getUser();
    this.stats$ = this.statService.getAllStats();
    this.loadPlayerNames();
  }

  logout(){
    this.authService.logout();
  }

  /*loadStats(): void {
    this.statService.getAllStats().subscribe((stats: Stat[]) => {
      this.stats = stats;
      this.loadPlayerNames(); 
    });
  }*/
  
    loadPlayerNames(): void {
      this.stats$.subscribe(stats => {
        stats.forEach(stat => {
          this.igracService.getPlayerById(stat.playerId).subscribe(player => {
            this.playerNames[stat.playerId] = player.name;
          });
        });
      });
    }

    getPlayerName(playerId: string): string {
      return this.playerNames[playerId] || 'Unknown Player';
    }
  
  editStat(statId: string): void {
    this.editingStat = statId;
  }

  saveStat(stat: Stat): void {
    this.statService.updateStat(stat._id!, stat).subscribe(() => {
      this.calculateAndUpdatePlayerPoints(stat);
      this.editingStat = null;
      this.loadStats(); 
    });
  }

  calculateAndUpdatePlayerPoints(stat: Stat): void {
    this.igracService.getPlayerById(stat.playerId).subscribe(player => {
      let points = 0;

      if (stat.minutes >= 60) {
        points += 2;
      } else if (stat.minutes > 0 && stat.minutes < 60) {
        points += 1;
      }
      if(stat.minutes > 0){
        player.gamesPlayed +=1;
      }

      if (stat.asist > 0) {
       points += stat.asist * 3;
     }
      if (stat.goal > 0) {
        let pointsPerGoal = 0;
        switch (player.position) {
          case 'GK':
            points += 10;
            break;
          case 'LB':
          case 'CB':
          case 'RB':
            points += 6;
            break;
            case 'CDM':
            case 'CM':
            case 'CAM':
            case 'LW':
            case 'RW':
            points += 5;
            break;
          case 'ST':
            points += 4;
            break;
        }
        points += stat.goal * pointsPerGoal;
      }
      if (stat.rc > 0) {
        points -= 3;
      }
      if (stat.yc > 0) points -= stat.yc*1;

      player.gameWeekPoints = points;
      player.totalPoints += points;
      player.goals += stat.goal;
      player.asists += stat.asist;
      player.yc += stat.yc;
      player.rc += stat.rc;

      this.igracService.updatePlayer(player._id, player).subscribe(() => {
        this.updateDraftPointsForPlayer(player, points);
        this.editingStat = null;
        this.stats$ = this.statService.getAllStats(); 
      });


    });
  }
  

  updateDraftPointsForPlayer(player: Igrac, points: number): void {
    this.draftService.getAllDrafts().subscribe((drafts: Draft[]) => {
      drafts.forEach(draft => {
        const playerIdsInDraft = [
          draft.gk1,
          draft.cb1, draft.cb2, draft.cb3, draft.cb4, 
          draft.cm1, draft.cm2, draft.cm3, draft.cm4,
          draft.st1, draft.st2
        ];
  
        if (playerIdsInDraft.includes(player._id)) {
          draft.gameweekPoints += points;
          draft.totalPoints += points;
          this.draftService.saveDraft(draft).subscribe();
        }
      });
    });
  }



  editGameWeek(): void {
    this.editingGameWeek = true;
    this.currentGameWeek = this.newGameWeek; 
  }

  saveGameWeek(): void {
    this.stats$.subscribe(stats => {
      const updatePromises = stats.map(stat => {
        stat.gameWeek = this.newGameWeek;
        stat.goal = 0;
        stat.asist = 0;
        stat.yc = 0;
        stat.rc = 0;
        stat.minutes = 0;

        return this.statService.updateStat(stat._id!, stat).toPromise();
      });

      Promise.all(updatePromises)
      .then(() => {
       
        return this.igracService.updateAllPlayersGameWeekPoints(0).toPromise();
      })
      .then(() => {
        return this.resetAllDraftsWeekPoints().then(() => {
          this.currentGameWeek = this.newGameWeek;
          this.editingGameWeek = false;
          this.loadStats();
        });
      })
      .catch(error => {
        console.error('Error updating stats:', error);
        this.editingGameWeek = false;
      });
    });
  }

  resetAllDraftsWeekPoints(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.draftService.getAllDrafts().subscribe((drafts: Draft[]) => {
        const resetPromises = drafts.map(draft => {
          draft.gameweekPoints = 0;
          return this.draftService.saveDraft(draft).toPromise();
        });
  
        Promise.all(resetPromises)
          .then(() => resolve())
          .catch(error => {
            console.error('Error resetting draft week points:', error);
            reject(error);
          });
      }, reject);
    });
  }
  
  cancelEdit(): void {
    this.editingGameWeek = false;
  }
  loadStats(): void {
    this.stats$ = this.statService.getAllStats(); 
    this.stats$.subscribe(stats => {
      this.loadPlayerNames(); 
    });
  }
}
