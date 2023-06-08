import { Component, OnInit } from '@angular/core';
import { products } from '../../../../shared/fackeData/products';

@Component({
  selector: 'app-welcom',
  templateUrl: './welcom.component.html',
  styleUrls: ['./welcom.component.css'],
})
export class WelcomComponent implements OnInit {
  constructor() {}
  productsList = products;
  lastProducts = products.filter((product) => product.last === true);
  trendProducts = products.filter((product) => product.trend === true);
  popularProducts = products.filter((product) => product.popular === true);
  preferedProducts = products.filter((product) => product.prefered === true);

  item: any;

  displayProduct(product: any) {
    this.item = product;
  }

  ngOnInit(): void {
    this.item = this.preferedProducts[0];
  }
}
