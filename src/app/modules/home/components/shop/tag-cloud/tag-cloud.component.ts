import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-tag-cloud',
  templateUrl: './tag-cloud.component.html',
  styleUrls: ['./tag-cloud.component.css'],
})
export class TagCloudComponent {
  @Input('products') products: any | undefined;
  productsList: any;

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.productsList = this.products.filter(
      (product: any) => product.popular === true
    );
  }
}
