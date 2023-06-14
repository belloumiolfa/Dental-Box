import { Component } from '@angular/core';
import { products } from '../../../../shared/fackeData/products';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css'],
})
export class ShopComponent {
  //get the url
  public href: string = '';

  products = products;
  imgSize = 'item_img';

  //display product in modal
  displayedProduct: any;
  openModal(product: any) {
    this.displayedProduct = product;
  }

  //get category from menu child component
  category: String = '';
  getCategory(category: String) {
    this.filterByCategory(category);
  }

  // display list product by category and sort it by filter
  productsByCategory = products;
  filterByCategory(category: String) {
    this.productsByCategory = this.products
      .filter((product) => product.category === category)
      .sort((a, b) => (a.name > b.name ? 1 : b.name > a.name ? -1 : 0));
  }

  //display counting
  count: number = 1;
  counting(count: number) {
    this.count = count;
  }

  displayView: String = 'liton_product_grid';
  displaying(id: String) {
    this.displayView = id;
  }

  search: String = '';
  exist = true;
  searchObject(value: String) {
    this.productsByCategory = products.filter(
      (product) => product.name === value
    );

    if (this.productsByCategory.length === 0) {
      this.exist = false;
    }
  }
  ngOnInit(): void {}
}
