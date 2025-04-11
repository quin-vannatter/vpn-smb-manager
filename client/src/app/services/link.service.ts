import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BaseService } from './base.service';
import { Observable } from 'rxjs';
import { Link } from '../models/link.interface';
import { MatDialog } from '@angular/material/dialog';

@Injectable({
  providedIn: 'root'
})
export class LinkService extends BaseService {

  protected getEndpoint(): string {
      return "links";
  }

  constructor(http: HttpClient, router: Router, dialog: MatDialog) {
    super(http, router, dialog);
  }

  getLinks(): Observable<Link[] | undefined> {
    return this.get<Link[] | undefined>();
  }

  updateLink(link: Link): Observable<any> {
    return this.put({ link })
  }

  deleteLink(link: Link): Observable<any> {
    return this.delete(link.id);
  }

  commitLink(link: Link): Observable<any> {
    return this.delete(`commit/${link.id}`);
  }
}
