import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { HomeComponent } from './home/home.component';
import { TablicaComponent } from './tablica/tablica.component';
import { StrijelciComponent } from './strijelci/strijelci.component';
import { RezultatiComponent } from './rezultati/rezultati.component';
import { RasporedComponent } from './raspored/raspored.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UtakmiceComponent } from './utakmice/utakmice.component';
import { KlubImePipe } from './klub-ime.pipe';
import { ScheduleComponent } from './schedule/schedule.component';
import { LogoPipe } from './logo.pipe';
import { KluboviComponent } from './klubovi/klubovi.component';
import { TablicaRedakComponent } from './tablica-redak/tablica-redak.component';
import { MyTeamComponent } from './my-team/my-team.component';
import { DraftComponent } from './draft/draft.component';
import { FantasyComponent } from './fantasy/fantasy.component';
import { FantasyLookComponent } from './fantasy-look/fantasy-look.component';
import { StatsComponent } from './stats/stats.component';


@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    HomeComponent,
    TablicaComponent,
    StrijelciComponent,
    RezultatiComponent,
    RasporedComponent,
    UtakmiceComponent,
    KlubImePipe,
    ScheduleComponent,
    LogoPipe,
    KluboviComponent,
    TablicaRedakComponent,
    MyTeamComponent,
    DraftComponent,
    FantasyComponent,
    FantasyLookComponent,
    StatsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
