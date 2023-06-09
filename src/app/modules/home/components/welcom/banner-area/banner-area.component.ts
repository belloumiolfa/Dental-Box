import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-banner-area',
  templateUrl: './banner-area.component.html',
  styleUrls: ['./banner-area.component.css'],
})
export class BannerAreaComponent {
  @Input('products') products: any | undefined;
  @Input('sliderType') sliderType: String | undefined;
  @Input('title') title: String | undefined;
  @Input('imgSize') imgSize: String | undefined;

  @Output() productEvent = new EventEmitter<any>();

  openModal(product: any) {
    this.productEvent.emit(product);
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
  }
}
