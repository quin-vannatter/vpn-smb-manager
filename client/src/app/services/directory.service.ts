import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BaseService } from './base.service';
import { map, Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';

@Injectable({
  providedIn: 'root'
})
export class DirectoryService extends BaseService {

  protected getEndpoint(): string {
      return "directories";
  }

  constructor(http: HttpClient, router: Router, dialog: MatDialog) {
    super(http, router, dialog);
  }

  getDirectories(): Observable<any[] | undefined> {
    return this.get<any[] | undefined>();
  }

  getDirectoryActions(): Observable<string[] | undefined> {
    return this.get<string[] | undefined>("actions");
  }

  executeAction(path: string, action: string): Observable<string> {
    return this.post({
        path,
        action
    }, "execute").pipe(map((x: any) => x.response));
  }
}
