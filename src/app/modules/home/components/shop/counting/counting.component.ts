import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-counting',
  templateUrl: './counting.component.html',
  styleUrls: ['./counting.component.css'],
})
export class CountingComponent {
  @Input('nbr') nbr: any | undefined;
  @Input('total') total: any | undefined;
}
