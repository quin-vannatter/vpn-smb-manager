import { Component, signal, WritableSignal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { finalize, first, Subscription, timer } from 'rxjs';
import { AppComponent } from '../app.component';
import { LoadingComponent } from '../loading/loading.component';
import { CertificateService } from '../services/certificate.service';
import { UserService } from '../services/user.service';
import { TorrentService } from '../services/torrent.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ImdbTorrentSearch, Torrent, TorrentSearch } from '../models/torrent.interface';
import { Link } from '../models/link.interface';
import { PersistentEntity } from '../classes/persistent-entity';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { MatInputModule } from '@angular/material/input';

export const PING_INT = 5000;

@Component({
  selector: 'app-torrents',
  templateUrl: './torrents.component.html',
  styleUrls: ['./torrents.component.css'],
  imports: [
    MatCardModule,
    MatIconModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatInputModule
  ]
})
export class TorrentsComponent extends AppComponent {
  search = new FormControl();
  youtubeLink = new FormControl();

  isSearching: WritableSignal<boolean> = signal(false);

  isLoggedIn: WritableSignal<boolean> = signal(false);

  searchTableData: WritableSignal<TorrentSearch[]> = signal([]);
  imdbSearchTableData: WritableSignal<ImdbTorrentSearch | undefined> = signal(undefined);
  noResults: WritableSignal<boolean> = signal(false);

  private torrentTableData: WritableSignal<Torrent[]> = signal([]);
  private hiddenTorrentData: PersistentEntity<string[]> = new PersistentEntity("hiddenTorrents", []);

  private youtubeLinkSubscription?: Subscription = undefined;
  timeout?: Subscription;

  constructor(
    userService: UserService,
    private torrentService: TorrentService,
    private certificateService: CertificateService,
    private dialog: MatDialog) {
    super();

    userService.isLoggedIn().pipe(first()).subscribe(result => {
      this.isLoggedIn.set(result);
      if (this.isLoggedIn()) {
        this.getTorrentData();
      }
    });

    if (!this.youtubeLinkSubscription) {
      this.youtubeLinkSubscription = this.youtubeLink.valueChanges.subscribe(() => this.downloadYoutube());
    }
  }

  isMobile() {
    return this.certificateService.isMobile();
  }

  getSearchTableKeys() {
    return Object.keys(this.searchTableData()?.[0] || {})
  }

  getTorrentTableData() {
    return this.torrentTableData().filter(x => !this.hiddenTorrentData.value?.some(y => x.id === y))
  }

  getTorrentData(): void {
    this.torrentService.getTorrents().pipe(first()).subscribe(result => {
      if (result != undefined) {
        this.torrentTableData.set(result as Torrent[]);
      }
      if (this.timeout != undefined) {
        this.timeout.unsubscribe();
        this.timeout = undefined;
      }
      this.timeout = timer(PING_INT).subscribe(() => this.getTorrentData());
    });
  }

  clearResults(): void {
    this.searchTableData.set([]);
    this.noResults.set(false);
  }

  downloadYoutube(): void {
    if (this.youtubeLink.valid && !this.isSearching()) {
      this.isSearching.set(true);
      const dialogRef = this.dialog.open(LoadingComponent);
      this.torrentService.downloadYoutube(this.youtubeLink.value.trim()).pipe(first(), finalize(() => {
        this.isSearching.set(false);
        dialogRef.close();
      })).subscribe(() => {
        this.youtubeLink.reset();
      });
    }
  }

  searchTorrents(term?: string): void {
    if ((term != undefined || this.search.valid) && !this.isSearching()) {
      this.imdbSearchTableData.set(undefined);
      this.noResults.set(false);
      this.isSearching.set(true);
      const dialogRef = this.dialog.open(LoadingComponent);
      this.torrentService.searchTorrents(term ?? this.search.value.trim()).pipe(first(), finalize(() => {
        this.isSearching.set(false);
        dialogRef.close();
      })).subscribe(result=> {
        result = result as TorrentSearch[];
        if (result != undefined) {
          this.searchTableData.set(result.filter(x => x.seeders !== "0"));
        }
        if (this.searchTableData.length == 0) {
          this.noResults.set(true);
        }
      });
    }
  }

  searchImdb(): void {
    if (this.search.valid && !this.isSearching()) {
      this.searchTableData.set([]);
      this.noResults.set(false);
      this.isSearching.set(true);
      const dialogRef = this.dialog.open(LoadingComponent);
      this.torrentService.searchTorrents(this.search.value.trim(), true).pipe(first(), finalize(() => {
        this.isSearching.set(false);
        dialogRef.close();
      })).subscribe(result => {
        let torrentSearchResult = result as ImdbTorrentSearch;
        torrentSearchResult.d = torrentSearchResult.d.filter(x => x.qid && !["videoGame", "musicVideo"].includes(x.qid))
        this.imdbSearchTableData?.set(torrentSearchResult);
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
        this.searchTableData.set(this.searchTableData().splice(this.searchTableData().findIndex(x => x === torrent), 1));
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
