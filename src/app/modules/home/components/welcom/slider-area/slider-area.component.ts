import { Component } from '@angular/core';
import { items } from '../../../../../shared/fackeData/slider';

@Component({
  selector: 'app-slider-area',
  templateUrl: './slider-area.component.html',
  styleUrls: ['./slider-area.component.css'],
})
export class SliderAreaComponent {
  constructor() {}
  items = items;
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
  }
}
