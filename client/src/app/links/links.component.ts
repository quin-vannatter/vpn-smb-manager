import { Component } from '@angular/core';
import { AppComponent } from '../app.component';
import { Link } from '../models/link.interface';
import { LinkService } from '../services/link.service';
import { UserService } from '../services/user.service';
import { first } from 'rxjs';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { TorrentService } from '../services/torrent.service';
import { PersistentEntity } from '../classes/persistent-entity';
import { CertificateService } from '../services/certificate.service';

export const PING_INT = 5000;

@Component({
  selector: 'app-links',
  templateUrl: './links.component.html',
  styleUrls: ['./links.component.css']
})
export class LinksComponent extends AppComponent {
  private linkTableData: Link[] = [];
  private columnLinkTableData: Link[][] = [];
  hiddenLinkData: PersistentEntity<string[]> = new PersistentEntity("hiddenLinks", []);

  isLoggedIn: boolean = false;
  private columnCount = 3;

  constructor(
    userService: UserService,
    private linkService: LinkService,
    private torrentService: TorrentService,
    certificateService: CertificateService) {
    super();

    if (certificateService.isMobile()) {
      this.columnCount = 1;
    }
    
    userService.isLoggedIn().pipe(first()).subscribe(result => {
      this.isLoggedIn = result;
      if (this.isLoggedIn) {
        this.getLinks();
      }
    });
  }

  getLinkTableData() {
    var content = this.linkTableData.filter(x => !this.hiddenLinkData.value?.some(y => x.id === y)).sort((a, b) => a.name < b.name ? -1 : 1);
    this.columnLinkTableData = new Array(Math.ceil(content.length / this.columnCount)).fill(0)
      .map((_, i) => content.slice(i * this.columnCount, (i + 1) * this.columnCount));
    return this.columnLinkTableData;
  }

  trackByInnerId(index: number, items: Link[]) {
    return items.map(x => x.id).join(";");
  }

  getLinks(): void {
    this.linkService.getLinks().pipe(first()).subscribe(result => {
      if (result != undefined) {
        this.linkTableData = result as Link[];
        this.linkTableData.forEach(x => x.locked = true);
        this.torrentService.getTorrents().pipe(first()).subscribe(result => {
          result = result ?? [];
          this.linkTableData.forEach(link => {
            link.locked = result?.some(x => x.name === link.name) ?? false;
          })
        });
      }
    });
  }

  updateLink(link: Link): void {
    this.linkService.updateLink(link).pipe(first()).subscribe();
  }

  deleteLink(link: Link): void {
    this.linkService.deleteLink(link).pipe(first()).subscribe(() => this.getLinks());
  }

  commitLink(link: Link): void {
    this.linkService.commitLink(link).pipe(first()).subscribe(() => this.getLinks());
  }

  subCategoryCleared(link: Link) {
    return (link.subCategory?.trim() ?? '') === '';
  }

  updateSubCategory(event: MatCheckboxChange, link: Link) {
    if (event.checked) {
      link.subCategory = null;
    }
  }

  hideLink(link: Link) {
    this.hiddenLinkData.value = this.hiddenLinkData.value?.filter(x => x !== link.id).concat(link.id) ?? [];
  }

  showLinks() {
    this.hiddenLinkData.value = [];
  }
}
