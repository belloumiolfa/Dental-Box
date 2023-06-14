import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { services } from '../../../../../shared/fackeData/services';
@Component({
  selector: 'app-service-deatails',
  templateUrl: './service-deatails.component.html',
  styleUrls: ['./service-deatails.component.css'],
})
export class ServiceDeatailsComponent {
  href: string = '';

  constructor(private router: Router) {}

  service: any;

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.href = this.router.url;
    console.log(this.href);
    this.service = services.find((obj) => {
      if (obj.id === this.href) {
        return obj;
      }
    });
  }
}
