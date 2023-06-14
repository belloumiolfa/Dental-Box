import { Component, OnInit } from '@angular/core';
import { products } from '../../../../shared/fackeData/products';

@Component({
  selector: 'app-galery',
  templateUrl: './galery.component.html',
  styleUrls: ['./galery.component.css'],
})
export class GaleryComponent implements OnInit {
  //check if we have more then 6 products
  products = products.sort((a, b) =>
    a.name > b.name ? 1 : b.name > a.name ? -1 : 0
  );

  image: any;
  count: number = 1;

  seeImage(i: any) {
    this.image = i;
  }
  onClick(i: number) {
    console.log('click');

    this.count = this.count + 1;
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    console.log(this.products);
  }
}
