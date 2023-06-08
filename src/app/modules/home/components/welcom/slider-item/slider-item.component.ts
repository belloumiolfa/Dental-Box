import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-slider-item',
  templateUrl: './slider-item.component.html',
  styleUrls: ['./slider-item.component.css'],
})
export class SliderItemComponent {
  @Input('title') title: String | undefined;
  @Input('subtitle') subtitle: String | undefined;
  @Input('description') description: String | undefined;
  @Input('img') img: String | undefined;
  @Input('position') position: String | undefined;

  constructor() {}

  ngOnInit() {}
}
