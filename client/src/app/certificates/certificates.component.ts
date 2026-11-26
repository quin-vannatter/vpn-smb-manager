import { Component, signal, WritableSignal } from '@angular/core';
import { AppComponent } from '../app.component';
import { DeviceService } from '../services/device.service';
import { MatDialog } from '@angular/material/dialog';
import { Certificate } from '../models/certificate.interface';
import { BehaviorSubject, debounceTime, filter, first, Subscription, takeUntil, timer } from 'rxjs';
import { Device } from '../models/device.interface';
import { LoadingComponent } from '../loading/loading.component';
import { CertificateService } from '../services/certificate.service';
import { PasswordPromptComponent } from '../password-prompt/password-prompt.component';
import { PING_INT } from '../main/main.component';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-certificates',
  templateUrl: './certificates.component.html',
  styleUrls: ['./certificates.component.css'],
  imports: [
    MatIconModule,
    MatMenuModule,
    MatFormFieldModule,
    CommonModule,
    MatButtonModule,
    MatInputModule
  ]
})
export class CertificatesComponent extends AppComponent {

  devices: WritableSignal<Device[]> = signal([]);
  certificates: WritableSignal<Certificate[]> = signal([]);
  timeout?: Subscription;
  private deviceMap: { [s:string]: BehaviorSubject<string | undefined> } = {};

  constructor(private deviceService: DeviceService, 
    private certificateService: CertificateService, private dialog: MatDialog) {
    super();
    this.getCertificateDate();
    deviceService.getDevices().pipe(first()).subscribe(devices => {
      this.devices.set(devices ?? []);
      this.deviceMap = this.devices().map(device => {
        const subject = new BehaviorSubject<string | undefined>(undefined);
        this.watchForUpdates(device.mac, subject);
        return { 
          [device.mac]: subject
        }
      }).reduce((a, b) => ({ ...a, ...b}), {});
    })
  }

  getCertificateDate() {
      this.certificateService.getCertificates().pipe(first()).subscribe(result => {
        this.certificates.set((this.certificates().map(x => result?.find(y => y.id === x.id))?.filter(x => x) ?? [])
          .concat(result?.filter(x => !this.certificates().some(y => x.id === y.id) && x)) as Certificate[]);
        if (this.timeout != undefined) {
          this.timeout.unsubscribe();
          this.timeout = undefined;
        }
        if (!this.finished().closed) {
          this.timeout = timer(PING_INT).subscribe(() => this.getCertificateDate());
        }
      });
  }

  removeCertificate(id: string) {
    const currentCertificates = this.certificates();
    currentCertificates.splice(currentCertificates.findIndex(x => x.id === id), 1);
    this.certificates.set(currentCertificates);
  }

  identify(_: any, item: Certificate) {
    return item.id;
  }
  
  downloadCertificate(certificate: Certificate, type: "tun" | "tap" | undefined = undefined) {
    this.certificateService.getCertificateById(certificate.id, type);
  }

  deleteCertificates() {
    if (this.certificates.length > 0) {
      let dialogRef = this.dialog.open(LoadingComponent);
      this.certificateService.deleteCertificates().pipe(first()).subscribe(() => {
        this.certificates.set([]);
        dialogRef.close();
      })
    }
  }

  deleteCertificate(certificate: Certificate) {
    let dialogRef = this.dialog.open(LoadingComponent);
    this.certificateService.deleteCertificate(certificate.id).subscribe(() => {
      this.removeCertificate(certificate.id);
      dialogRef.close();
    });
  }

  createCertificate() {
    this.dialog.open(PasswordPromptComponent).afterClosed().pipe(first()).subscribe((password: string) => {
      if (password) {
        let dialogRef = this.dialog.open(LoadingComponent);
        this.certificateService.createCertificate(password).pipe(first()).subscribe(certificate => {
          dialogRef.close();
          const currentCertificates = this.certificates();
          currentCertificates.push(certificate);
          this.certificates.set(currentCertificates);
        });
      }
    });
  }

  getDeviceName(mac?: string) {
    return this.devices().find(x => x.mac === mac)?.name || '';
  }

  triggerDeviceUpdate(mac: string, event: KeyboardEvent) {
    const name = (event.target as HTMLInputElement)?.value;
    if (name !== undefined && name !== null) {
      if (this.deviceMap[mac] == undefined) {
        this.deviceMap[mac] = new BehaviorSubject<string | undefined>(undefined);
        this.watchForUpdates(mac, this.deviceMap[mac]);
      }
  
      this.deviceMap[mac].next(name);
      const device = this.devices().find(x => x.mac === mac);
      if(device !== undefined) {
        device.name = name;
      } else {
        const currentDevices = this.devices();
        currentDevices.push({
          mac,
          name
        });
        this.devices.set(currentDevices);
      }
    }
  }

  watchForUpdates(mac: string, subject: BehaviorSubject<string | undefined>) {
    subject.pipe(filter(x => x !== undefined && x !== null), debounceTime(600), takeUntil(this.finished()))
      .subscribe(name => this.deviceService.createOrUpdateDevice(name || '', mac).pipe(first()).subscribe());
  }
}
