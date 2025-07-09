import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { finalize, first } from 'rxjs';
import { AppComponent } from '../app.component';
import { LoadingComponent } from '../loading/loading.component';
import { CertificateService } from '../services/certificate.service';
import { UserService } from '../services/user.service';
import { TorrentService } from '../services/torrent.service';
import { FormControl } from '@angular/forms';
import { ImdbTorrentSearch, Torrent, TorrentSearch } from '../models/torrent.interface';
import { Link } from '../models/link.interface';
import { PersistentEntity } from '../classes/persistent-entity';

export const PING_INT = 5000;

@Component({
  selector: 'app-torrents',
  templateUrl: './torrents.component.html',
  styleUrls: ['./torrents.component.css']
})
export class TorrentsComponent extends AppComponent {
  search = new FormControl();
  isSearching: boolean = false;

  linkTableData: Link[] = [];
  torrentTableData: Torrent[] = [];
  hiddenTorrentData: PersistentEntity<string[]> = new PersistentEntity("hiddenTorrents", []);

  searchTableData: TorrentSearch[] = [];
  imdbSearchTableData?: ImdbTorrentSearch;
  noResults: boolean = false;

  isLoggedIn: boolean = false;
  timeout?: NodeJS.Timeout;

  constructor(
    userService: UserService,
    private torrentService: TorrentService,
    private certificateService: CertificateService,
    private dialog: MatDialog) {
    super();

    userService.isLoggedIn().pipe(first()).subscribe(result => {
      this.isLoggedIn = result;
      if (this.isLoggedIn) {
        this.getTorrentData();
      }
    });
  }

  isMobile() {
    return this.certificateService.isMobile();
  }

  getSearchTableKeys() {
    return Object.keys(this.searchTableData?.[0] || {})
  }

  getTorrentTableData() {
    return this.torrentTableData.filter(x => !this.hiddenTorrentData.value?.some(y => x.id === y))
  }

  getTorrentData(): void {
    this.torrentService.getTorrents().pipe(first()).subscribe(result => {
      if (result != undefined) {
        this.torrentTableData = result as Torrent[];
      }
      if (this.timeout != undefined) {
        clearTimeout(this.timeout);
      }
      this.timeout = setTimeout(() => this.getTorrentData(), PING_INT);
    });
  }

  clearResults(): void {
    this.searchTableData = [];
    this.noResults = false;
  }

  searchTorrents(term?: string): void {
    if ((term != undefined || this.search.valid) && !this.isSearching) {
      this.imdbSearchTableData = undefined;
      this.noResults = false;
      this.isSearching = true;
      const dialogRef = this.dialog.open(LoadingComponent);
      this.torrentService.searchTorrents(term ?? this.search.value.trim()).pipe(first(), finalize(() => {
        this.isSearching = false;
        dialogRef.close();
      })).subscribe(result=> {
        result = result as TorrentSearch[];
        if (result != undefined) {
          this.searchTableData = result.filter(x => x.seeders !== "0");
        }
        if (this.searchTableData.length == 0) {
          this.noResults = true;
        }
      });
    }
  }

  searchImdb(): void {
    if (this.search.valid && !this.isSearching) {
      this.searchTableData = [];
      this.noResults = false;
      this.isSearching = true;
      const dialogRef = this.dialog.open(LoadingComponent);
      this.torrentService.searchTorrents(this.search.value.trim(), true).pipe(first(), finalize(() => {
        this.isSearching = false;
        dialogRef.close();
      })).subscribe(result => {
        this.imdbSearchTableData = result as ImdbTorrentSearch;
        this.imdbSearchTableData.d = this.imdbSearchTableData.d.filter(x => x.qid && !["videoGame", "musicVideo"].includes(x.qid))
      });
    }
  }

  resolveImage(url: string | undefined) {
    return url ?? "assets/missing_image.png";
  }

  getPercentage(torrent: Torrent) {
    return /^[0-9]{1,3}/.exec(torrent.done)?.[0] ?? 0;
  }

  addTorrent(torrent: TorrentSearch): void {
    const dialogRef = this.dialog.open(LoadingComponent);
    this.torrentService.addTorrent(torrent.magnet).pipe(first(), finalize(() => dialogRef.close()))
      .subscribe(() => {
        this.searchTableData.splice(this.searchTableData.findIndex(x => x === torrent), 1);
        this.getTorrentData();
      });
  }

  deleteTorrent(torrent: Torrent) {
    const dialogRef = this.dialog.open(LoadingComponent);
    this.torrentService.removeTorrent(torrent.id).pipe(first(), finalize(() => dialogRef.close()))
      .subscribe(() => this.getTorrentData());
  }

  hideTorrent(torrent: Torrent) {
    this.hiddenTorrentData.value = this.hiddenTorrentData.value?.filter(x => x !== torrent.id).concat(torrent.id) ?? [];
  }

  showTorrents() {
    this.hiddenTorrentData.value = [];
  }
}
