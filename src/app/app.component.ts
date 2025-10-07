import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  formGroup = new FormGroup({
    label: new FormControl<string | undefined>(undefined, {
      nonNullable: true,
    }),
  });

  onSubmit() {
    alert("I expect '' or undefined, but got: " + this.formGroup.controls.label.value);
  }
}
