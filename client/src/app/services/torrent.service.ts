import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BaseService } from './base.service';
import { map, Observable } from 'rxjs';
import { ImdbTorrentSearch, Torrent, TorrentSearch } from '../models/torrent.interface';
import { MatDialog } from '@angular/material/dialog';

@Injectable({
  providedIn: 'root'
})
export class TorrentService extends BaseService {

  protected getEndpoint(): string {
      return "torrents";
  }

  constructor(http: HttpClient, router: Router, dialog: MatDialog) {
    super(http, router, dialog);
  }

  getTorrents(): Observable<Torrent[] | undefined> {
    return this.get<Torrent[] | undefined>();
  }

  searchTorrents(search: string, useImdb: boolean = false): Observable<TorrentSearch[] | ImdbTorrentSearch> {
    return this.get<TorrentSearch[] | ImdbTorrentSearch>(`search/${useImdb}/${encodeURIComponent(search)}`);
  }
  
  addTorrent(magnet: string): Observable<any> {
    return this.post({ magnet });
  }

  removeTorrent(id: string): Observable<any> {
    return this.delete(id);
  }

  downloadYoutube(link: string): Observable<any> {
    return this.post({ link }, "download-youtube");
  }
}
