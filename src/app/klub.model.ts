export interface Klub {
  _id? :string;
  name: string;
  date: string;
  stadium: string;
  capacity: number;
  logo: string;
  points: number;
  gamesPlayed: number;
  wins: number;
  draws: number;
  lost: number;
  coach: {
    name: string;
    date: string;
    country: string;
  };
}