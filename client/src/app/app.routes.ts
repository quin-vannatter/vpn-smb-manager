import { Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { LoginComponent } from './login/login.component';
import { TorrentsComponent } from './torrents/torrents.component';
import { LinksComponent } from './links/links.component';
import { DirectoriesComponent } from './directories/directories.component';

export const routes: Routes = [
  { path: "login/:inviteCode/:inviteType", component: LoginComponent },
  { path: "login", component: LoginComponent },
  { path: "home", component: MainComponent },
  { path: "torrents", component: TorrentsComponent },
  { path: "links", component: LinksComponent },
  { path: "directories", component: DirectoriesComponent },
  { path: "**", redirectTo: "home" }
];