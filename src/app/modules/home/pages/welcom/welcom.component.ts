import { Component, OnInit } from '@angular/core';
import { products } from '../../../../shared/fackeData/products';

@Component({
  selector: 'app-welcom',
  templateUrl: './welcom.component.html',
  styleUrls: ['./welcom.component.css'],
})
export class WelcomComponent {
  //sort table products by name
  productsList = products.sort((a, b) =>
    a.name > b.name ? 1 : b.name > a.name ? -1 : 0
  );
  // get last products (dernier produits)
  lastProducts = this.productsList.filter((product) => product.last === true);

  //get trendy products (produits tendances)
  trendProducts = this.productsList.filter((product) => product.trend === true);

  //get popular products (produits polulaires )
  popularProducts = this.productsList.filter(
    (product) => product.popular === true
  );

  //get prefered products (produits préférés )
  preferedProducts = this.productsList.filter(
    (product) => product.prefered === true
  );
  displayedProduct: any;
  openModal(product: any) {
    this.displayedProduct = product;
  }

  category: String = '';
  getCategory(category: String) {
    console.log('welcom category componenrts', category);

    //this.category = category;
  }
}
