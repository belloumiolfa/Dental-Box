import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-service-infos',
  templateUrl: './service-infos.component.html',
  styleUrls: ['./service-infos.component.css'],
})
export class ServiceInfosComponent {
  @Input('service') service: any | undefined;
}
