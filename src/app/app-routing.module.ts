import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { RezultatiComponent } from './rezultati/rezultati.component';
import { RasporedComponent } from './raspored/raspored.component';

import { KluboviComponent } from './klubovi/klubovi.component';
import { MyTeamComponent } from './my-team/my-team.component';
import { FantasyLookComponent } from './fantasy-look/fantasy-look.component';
import { FantasyComponent } from './fantasy/fantasy.component';
import { StatsComponent } from './stats/stats.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component : LoginComponent},
  { path: 'register', component: RegisterComponent },
  { path: 'rezultati', component: RezultatiComponent },
  { path: 'raspored', component: RasporedComponent},
  { path: 'klubovi', component: KluboviComponent},
  {path:'myteam', component: MyTeamComponent},
  {path: 'fantasy', component: FantasyComponent},
  {path: 'stats', component: StatsComponent}
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
