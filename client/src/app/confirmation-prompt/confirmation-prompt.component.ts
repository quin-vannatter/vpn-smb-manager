import { Component, ElementRef, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AppComponent } from '../app.component';

@Component({
  selector: 'app-confirmation-prompt',
  templateUrl: './confirmation-prompt.component.html',
  styleUrls: ['./confirmation-prompt.component.css']
})
export class ConfirmationPromptComponent extends AppComponent {

  message?: string;

  constructor(private dialogRef: MatDialogRef<ConfirmationPromptComponent>, @Inject(MAT_DIALOG_DATA) data: string) {
    super();
    this.message = data;
  }

  close(result: boolean): void {
    this.dialogRef.close(result);
  }
}
