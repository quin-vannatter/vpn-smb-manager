import { Component, ElementRef, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AppComponent } from '../app.component';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-confirmation-prompt',
  templateUrl: './confirmation-prompt.component.html',
  styleUrls: ['./confirmation-prompt.component.css'],
  imports: [
    MatButtonModule
  ]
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
