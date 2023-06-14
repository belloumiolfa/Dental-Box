import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-tab-content',
  templateUrl: './tab-content.component.html',
  styleUrls: ['./tab-content.component.css'],
})
export class TabContentComponent {
  @Input('products') products: any | undefined;
  @Input('displayView') displayView: any | undefined;
  @Input('displayItem') displayItem: any | undefined;
  /*   @Input('id') id: any | undefined;
   */
  constructor(private scroller: ViewportScroller) {}

  //display products 12 and scroll to the top
  count = 1;
  onClick(i: number) {
    this.count = i;
    this.scroller.scrollToAnchor('navigateHere');
    this.counting(this.count);
  }

  //generate pages number tab
  pagination(l: number) {
    let tab: any[] = [];
    l = l / 12;
    for (let i = 0; i < l; i++) {
      tab.push(i + 1);
    }
    return tab;
  }

  // return count to parent to display counting
  @Output() countEvent = new EventEmitter<number>();
  counting(count: number) {
    this.countEvent.emit(count);
  }

  //return product to parent to display modal
  @Output() productEvent = new EventEmitter<any>();
  openModal(product: any) {
    this.productEvent.emit(product);
  }
}
