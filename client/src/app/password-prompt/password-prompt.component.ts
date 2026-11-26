import { Component, signal, WritableSignal } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-password-prompt',
  templateUrl: './password-prompt.component.html',
  styleUrls: ['./password-prompt.component.css'],
  imports: [
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    FormsModule,
    MatButtonModule
  ]
})
export class PasswordPromptComponent {

  passwordInput: WritableSignal<string | undefined> = signal(undefined);

  constructor(private dialogRef: MatDialogRef<PasswordPromptComponent>) { }

  close(): void {
    this.dialogRef.close();
  }

  submitPassword() {
    if (this.passwordInput) {
      this.dialogRef.close(this.passwordInput);
    }
  }
}
