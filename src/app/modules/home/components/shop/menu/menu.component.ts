import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
})
export class MenuComponent {
  @Output() categoryEvent = new EventEmitter<any>();

  getCategory(category: String) {
    this.categoryEvent.emit(category);
  }
}
