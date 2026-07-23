import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  imports: [
    MatProgressSpinnerModule
  ]
})
export class LoadingComponent {

  constructor(dialogRef: MatDialogRef<LoadingComponent>) {
    dialogRef.disableClose = true;
  }
}
