import { Pipe, PipeTransform } from '@angular/core';
import { DataService } from './data.service';
import { Klub } from './klub.model';

@Pipe({
  name: 'klubLogo'
})
export class LogoPipe implements PipeTransform {

  constructor(private dataService: DataService) {}

   transform(clubId: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      this.dataService.getKlubID(clubId)
        .subscribe((club: Klub | null) => {
          if (club) {
            resolve(club.logo);
          } else {
            resolve('Unknown Club');
          }
        }, (error) => {
          console.error('Error getting club:', error);
          reject('Error getting club');
        });
    });
  }
}
