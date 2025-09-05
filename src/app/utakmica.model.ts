export interface Utakmica {
    _id?: string;
    gameWeek: number;
    homeId: string;
    awayId: string;
    gameTime: string;
    gameDate: string;
    homeGoals: number;
    awayGoals: number;
  }