import { Component, OnDestroy, signal, WritableSignal } from '@angular/core';
import { AppComponent } from '../app.component';
import { UserService } from '../services/user.service';
import { finalize, first } from 'rxjs';
import { CertificateService } from '../services/certificate.service';
import { DirectoryService } from '../services/directory.service';
import { User } from '../models/user.interface';
import { MatDialog } from '@angular/material/dialog';
import { MessageComponent } from '../message/message.component';
import { ConfirmationPromptComponent } from '../confirmation-prompt/confirmation-prompt.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

export const PING_INT = 5000;

@Component({
  selector: 'app-directories',
  templateUrl: './directories.component.html',
  styleUrls: ['./directories.component.css'],
  imports: [
    MatMenuModule,
    MatIconModule,
    MatCardModule,
    CommonModule,
    MatButtonModule,
    RouterModule
  ]
})
export class DirectoriesComponent extends AppComponent {
  currentUser: WritableSignal<User | undefined> = signal(undefined);
  private directories: WritableSignal<any> = signal(undefined);
  actions: WritableSignal<string[]> = signal([]);
  nav: WritableSignal<string[]> = signal([]);

  private columnCount = 5;
  executing: WritableSignal<boolean> = signal(false);

  isLoggedIn: WritableSignal<boolean> = signal(false);

  constructor(
    userService: UserService,
    private directoryService: DirectoryService,
    certificateService: CertificateService, 
    private dialog: MatDialog) {
    super();

    if (certificateService.isMobile()) {
      this.columnCount = 1;
    }
    
    userService.isLoggedIn().pipe(first()).subscribe(result => {
      this.isLoggedIn.set(result);
      if (this.isLoggedIn()) {
        this.refreshData();
        userService.getCurrentUser().pipe(first(user => user != undefined)).subscribe(user => this.currentUser.set(user));
      }
    });
  }

  refreshData() {
    this.getDirectories();
    this.getDirectoryActions();
    this.nav.set([]);
  }

  getDirectories(): void {
    this.directoryService.getDirectories().pipe(first())
      .subscribe(directories => this.directories.set(directories));
  }

  getDirectoryActions(): void {
    this.directoryService.getDirectoryActions().pipe(first())
      .subscribe(actions => this.actions.set(actions ?? []));
  }

  executeAction(action: string, directory: string) {
    if (this.currentUser()?.isAdmin && !this.executing()) {
      this.executing.set(true);
      this.dialog.open(ConfirmationPromptComponent, {
        data: `Are you sure you wish to execute '${action}'?`
      }).afterClosed().pipe(first()).subscribe(continueExecute => {
        if (continueExecute) {
          let path = this.getNavPath(directory);
          this.directoryService.executeAction(path, action)
            .pipe(first(), finalize(() => this.executing.set(false))).subscribe(result => 
            this.dialog.open(MessageComponent, {
              data: result
            }));
        } else {
          this.executing.set(false);
        }
      });
    }
  }

  getCurrentDirectory(): string[] {
    let ptr = this.directories() ?? {};
    this.nav().forEach(x => ptr = ptr[x]);
    return Object.keys(ptr).sort((a, b) => a < b ? -1 : 1);
  }

  isDirectoryEmpty(directory: string) {
    let ptr = this.directories();
    this.nav().forEach(x => ptr = ptr[x]);
    return Object.keys(ptr[directory]).length == 0;
  }

  getCurrentDirectoryGroups(): string[][] {
    let content = this.getCurrentDirectory();
    return new Array(Math.ceil(content.length / this.columnCount)).fill(0)
      .map((_, i) => content.slice(i * this.columnCount, (i + 1) * this.columnCount));
  }

  trackByInnerId(_: number, items: string[]) {
    return items.join(";");
  }

  navigate(directory?: string): void {
    let currentNav = this.nav();
    if (directory == undefined) {
      currentNav.pop();
    } else if(this.getCurrentDirectory().includes(directory) && !this.isDirectoryEmpty(directory)) {
      currentNav.push(directory);
    }
    this.nav.set(currentNav);
  }

  getNavPath(directory: string): string {
    return `./${[...this.nav(), directory].join("/")}`;
  }
}
