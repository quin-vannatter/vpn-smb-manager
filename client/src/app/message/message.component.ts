import { Component, ElementRef, Inject, signal, WritableSignal } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { User } from '../models/user.interface';
import { AppComponent } from '../app.component';

@Component({
  selector: 'app-message',
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.css']
})
export class MessageComponent extends AppComponent {

  message: WritableSignal<string | undefined> = signal(undefined);

  constructor(private dialogRef: MatDialogRef<MessageComponent>, @Inject(MAT_DIALOG_DATA) data: string) {
    super();
    this.message.set(data);
  }

  close(): void {
    this.dialogRef.close();
  }
}
