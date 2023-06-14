import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.css'],
})
export class FilterComponent {
  constructor(public formBuilder: FormBuilder) {}

  filtersForm = this.formBuilder.group({
    filter: ['', [Validators.required]],
  });

  changeFilter(e: any) {
    this.filtersForm.get('filter')?.setValue(e.target.value, {
      onlySelf: true,
    });

    console.log(this.filtersForm);
  }
}
