import { Component, inject, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Subject, timer } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [
    RouterModule
  ]
})
export class AppComponent implements OnDestroy {

  private destroy = new Subject<void>();
  private cdr = inject(ChangeDetectorRef);

  constructor() {
    this.startDetectionChangesSinceAngularIsMoreEfficientNowAndEverythingIsBroken();
  }

  startDetectionChangesSinceAngularIsMoreEfficientNowAndEverythingIsBroken() {
    timer(1000).subscribe(() => {
      this.cdr.markForCheck();
      this.startDetectionChangesSinceAngularIsMoreEfficientNowAndEverythingIsBroken();
    })
  }

  ngOnDestroy(): void {
    this.destroy.next();
    this.destroy.complete();
    this.destroy.closed = true;
  }

  finished() {
    return this.destroy;
  }

  selectValue(elementRef: EventTarget | null, value?: string): void {
    if (elementRef) {
      let element = (<HTMLInputElement><unknown>elementRef);
      if (value) {
        element.value = value;
      }
      element.focus();
      element.select();
    }
  }
  
  getOpenVpnLink(): string {
    if (/Android/.test(navigator.userAgent)) {
      return "https://play.google.com/store/apps/details?id=net.openvpn.openvpn";
    } else if(/iPhone|iPad/.test(navigator.userAgent)) {
      return "https://apps.apple.com/us/app/openvpn-connect/id590379981";
    } else {
      return "https://swupdate.openvpn.org/community/releases/OpenVPN-2.5.5-I602-amd64.msi";
    }
  }
}