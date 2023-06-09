import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-prefered-section',
  templateUrl: './prefered-section.component.html',
  styleUrls: ['./prefered-section.component.css'],
})
export class PreferedSectionComponent implements OnInit {
  @Input('products') products: any | undefined;

  //first product to display on prefered product section
  item: any;
  displayProduct(product: any) {
    this.item = product;
  }

  ngOnInit(): void {
    this.item = this.products[3];
  }
}
