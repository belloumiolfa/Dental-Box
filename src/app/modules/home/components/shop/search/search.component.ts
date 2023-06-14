import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
})
export class SearchComponent {
  constructor(private formBuilder: FormBuilder) {}

  searchForm = this.formBuilder.group({
    search: ['', [Validators.required]],
  });

  @Output() searchEvent = new EventEmitter<any>();

  searchObject() {
    this.searchEvent.emit(this.searchForm.value.search);
  }
  @Input('exist') exist: boolean = true;
}
