import { Component, Input, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.css'],
})
export class ProductItemComponent {
  @Input('product') product: any | undefined;
  @Input('size') size: String | undefined;

  @Output() productEvent = new EventEmitter<any>();

  openModal(product: any) {
    this.productEvent.emit(product);
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
  }
}
