import { Component } from '@angular/core';
import { AppComponent } from '../app.component';
import { Link } from '../models/link.interface';
import { LinkService } from '../services/link.service';
import { UserService } from '../services/user.service';
import { first } from 'rxjs';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { TorrentService } from '../services/torrent.service';

export const PING_INT = 5000;

@Component({
  selector: 'app-links',
  templateUrl: './links.component.html',
  styleUrls: ['./links.component.css']
})
export class LinksComponent extends AppComponent {
  linkTableData: Link[] = [];

  isLoggedIn: boolean = false;

  constructor(
    userService: UserService,
    private linkService: LinkService,
    private torrentService: TorrentService) {
    super();
    userService.isLoggedIn().pipe(first()).subscribe(result => {
      this.isLoggedIn = result;
      if (this.isLoggedIn) {
        this.getLinks();
      }
    });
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
}
