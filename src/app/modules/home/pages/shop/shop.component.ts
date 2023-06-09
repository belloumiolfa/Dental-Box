import { Component, OnInit } from '@angular/core';
import { products } from '../../../../shared/fackeData/products';
import { ViewportScroller } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css'],
})
export class ShopComponent implements OnInit {
  constructor(
    private scroller: ViewportScroller,
    private router: Router,
    public fb: FormBuilder
  ) {}

  public href: string = '';
  productsList = products;

  sort = 'default';
  // display list product by category and sort it by filter
  findCategory(products: any[]): any[] {
    let list: any[];
    if (this.href == '/boutique') {
      list = products;
    } else {
      list = products.filter(
        (product) => product.category === this.href.slice(1, this.href.length)
      );
    }
    if (this.sort == 'default') {
      list = list.sort((a, b) =>
        a.name > b.name ? 1 : b.name > a.name ? -1 : 0
      );
    }
    return list;
  }

  // filter by type
  findType(products: any[], type: string): any[] {
    return products.filter((product) => product.type == type);
  }

  //generate pages number tab
  pageNumber(l: number) {
    let tab: any[] = [];
    l = l / 12;
    for (let i = 0; i < l; i++) {
      tab.push(i + 1);
    }
    return tab;
  }
  //display product modal
  displayedProduct: any;
  openModal(product: any) {
    this.displayedProduct = product;
  }

  //display products 12 and scroll to the top
  count = 1;
  onClick(i: number) {
    this.count = i;
    this.scroller.scrollToAnchor('navigateHere');
  }

  //filter liste
  filters = [
    'Tri par défaut',
    'Trier par popularité',
    'Trier par nouveautés',
    'Trier par prix : du plus bas au plus élevé',
    'Trier par prix : décroissant',
  ];
  filtersForm = this.fb.group({
    selectFilter: [''],
  });

  onChange($event: any) {
    this.filtersForm.controls['selectFilter'].setValue($event.target.value, {
      onlySelf: true,
    });

    console.log('event', $event);
  }

  //get price range value
  getPriceRance($event: any) {
    console.log($event);
  }

  ngOnInit(): void {
    this.href = this.router.url;
    console.log(this.filtersForm);
  }
}
