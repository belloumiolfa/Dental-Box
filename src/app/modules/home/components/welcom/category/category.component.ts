import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css'],
})
export class CategoryComponent {
  @Output() categoryEvent = new EventEmitter<any>();

  onClick(category: String) {
    console.log('onClick category componenrts', category);

    this.getCategory(category);
  }

  getCategory(category: String) {
    console.log('getCategory category componenrts', category);
    this.categoryEvent.emit(category);
  }
}
