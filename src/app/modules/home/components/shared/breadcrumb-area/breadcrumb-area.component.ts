import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-breadcrumb-area',
  templateUrl: './breadcrumb-area.component.html',
  styleUrls: ['./breadcrumb-area.component.css'],
})
export class BreadcrumbAreaComponent {
  @Input('title') title: String | undefined;
  @Input('subtitle') subtitle: String | undefined;
}
